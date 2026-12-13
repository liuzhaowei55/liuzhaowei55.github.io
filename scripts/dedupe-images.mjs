// 清理 public 里的重复图片：同一张图的不同尺寸只保留原图（像素最大的那张）
// 用法:
//   node scripts/dedupe-images.mjs            # 只打印报告
//   node scripts/dedupe-images.mjs --apply    # 执行删除，并把正文里指向缩略图的引用改到原图
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const ROOT = path.resolve(import.meta.dirname, '..')
const DIRS = ['public/uploads', 'public/images']
const POSTS = path.join(ROOT, 'src/content/posts')
const APPLY = process.argv.includes('--apply')
const EXTS = new Set(['.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif'])

function walk(dir, out = []) {
  if (!fs.existsSync(dir)) return out
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) walk(p, out)
    else if (EXTS.has(path.extname(e.name).toLowerCase())) out.push(p)
  }
  return out
}

// 8x8 灰度差值哈希：只看结构，不看尺寸
async function dhash(file) {
  const { data } = await sharp(file)
    .greyscale()
    .resize(9, 8, { fit: 'fill' })
    .raw()
    .toBuffer({ resolveWithObject: true })

  let bits = ''
  for (let y = 0; y < 8; y++) {
    for (let x = 0; x < 8; x++) {
      const i = y * 9 + x
      bits += data[i] < data[i + 1] ? '1' : '0'
    }
  }
  return BigInt('0b' + bits)
}

const hamming = (a, b) => {
  let v = a ^ b
  let n = 0
  while (v) {
    n += Number(v & 1n)
    v >>= 1n
  }
  return n
}

const files = DIRS.flatMap((d) => walk(path.join(ROOT, d)))
console.log(`扫描 ${files.length} 张图片…`)

const info = []
for (const f of files) {
  try {
    const meta = await sharp(f).metadata()
    info.push({
      file: f,
      rel: '/' + path.relative(path.join(ROOT, 'public'), f).split(path.sep).join('/'),
      w: meta.width ?? 0,
      h: meta.height ?? 0,
      size: fs.statSync(f).size,
      hash: await dhash(f),
    })
  } catch (e) {
    console.warn('跳过无法解析:', f, e.message)
  }
}

// 两两比较，结构相同 + 宽高比接近就并到同一组（并查集，避免一条链被拆成两组）
const parent = info.map((_, i) => i)
const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])))
const union = (a, b) => {
  const ra = find(a)
  const rb = find(b)
  if (ra !== rb) parent[rb] = ra
}

const similar = (a, b) =>
  Math.abs(a.w / a.h - b.w / b.h) < 0.02 && hamming(a.hash, b.hash) <= 4

for (let i = 0; i < info.length; i++) {
  for (let j = i + 1; j < info.length; j++) {
    const a = info[i]
    const b = info[j]
    // 宽高比差太多就不可能是同一张图，先粗筛省时间
    if (Math.abs(a.w / a.h - b.w / b.h) >= 0.02) continue
    if (similar(a, b)) union(i, j)
  }
}

const buckets = new Map()
for (let i = 0; i < info.length; i++) {
  const root = find(i)
  if (!buckets.has(root)) buckets.set(root, [])
  buckets.get(root).push(info[i])
}

// 原图优先：文件名不带 -WxH 后缀 > -scaled > 像素面积最大
const hasSizeSuffix = (rel) => /-\d+x\d+\.[a-z]+$/i.test(rel)
const score = (it) => {
  const bare = hasSizeSuffix(it.rel) ? 0 : 2
  const scaled = /-scaled\.[a-z]+$/i.test(it.rel) ? 1 : 0
  return bare + scaled
}

const groups = []
for (const items of buckets.values()) {
  items.sort((a, b) => score(b) - score(a) || b.w * b.h - a.w * a.h || b.size - a.size)
  const [keep, ...rest] = items
  groups.push({ ...keep, items: [keep, ...rest] })
}

// 正文引用
const postFiles = fs.readdirSync(POSTS).filter((f) => f.endsWith('.md'))
const postText = new Map(postFiles.map((f) => [f, fs.readFileSync(path.join(POSTS, f), 'utf8')]))

const keeperOf = new Map() // rel -> rel（要保留的原图）
const toDelete = []
const deleted = new Set()
let savedBytes = 0

const addDelete = (victim, keeper) => {
  if (victim.rel === keeper) return false
  if (deleted.has(victim.rel)) return false
  keeperOf.set(victim.rel, keeper)
  toDelete.push(victim)
  deleted.add(victim.rel)
  savedBytes += victim.size
  return true
}

// 第一步：靠命名约定（WordPress 的 xxx-300x200.jpg / xxx-scaled.jpg）认出缩略图
const byRel = new Map(info.map((i) => [i.rel, i]))
const nameGroups = []
for (const item of info) {
  const dir = path.posix.dirname(item.rel)
  const ext = path.posix.extname(item.rel)
  const stem = path.posix.basename(item.rel, ext)
  const m = stem.match(/^(.*?)-(\d+)x(\d+)$/)
  const scaled = /^(.*?)-scaled$/.exec(stem)
  const baseRel = m ? `${dir}/${m[1]}${ext}` : scaled ? `${dir}/${scaled[1]}${ext}` : null
  if (baseRel && byRel.has(baseRel)) nameGroups.push([byRel.get(baseRel), item])
}
for (const [base, variant] of nameGroups) addDelete(variant, base.rel)

// 第二步：剩下的按图片内容聚类（同一张图换了名字，或原图本身就是缩略图）
for (const g of groups) {
  if (g.items.length < 2) continue
  const alive = g.items.filter((i) => !deleted.has(i.rel))
  if (alive.length < 2) continue
  const [keep, ...rest] = alive // items 已按“原图优先 + 面积”排序
  for (const r of rest) addDelete(r, keep.rel)
}

if (!toDelete.length) {
  console.log('没有发现尺寸重复的图片。')
  process.exit(0)
}

console.log(`\n发现 ${new Set(keeperOf.values()).size} 组重复，可删除 ${toDelete.length} 个文件，省 ${(savedBytes / 1024 / 1024).toFixed(1)} MB\n`)

// 可能 A 指向 B、B 又指向 C（缩略图的原图本身也是别人的缩略图），统一取最终保留者
const resolve = (rel) => {
  let cur = rel
  const seen = new Set()
  while (keeperOf.has(cur) && !seen.has(cur)) {
    seen.add(cur)
    cur = keeperOf.get(cur)
  }
  return cur
}

const printGroups = new Map()
for (const d of toDelete) {
  const keeperRel = resolve(d.rel)
  if (!printGroups.has(keeperRel)) printGroups.set(keeperRel, [])
  printGroups.get(keeperRel).push(d.rel)
}
for (const [keeperRel, victims] of printGroups) {
  const k = byRel.get(keeperRel)
  console.log(`[保留] ${keeperRel}  ${k.w}x${k.h}  ${(k.size / 1024).toFixed(0)}KB`)
  for (const vr of victims) {
    const v = byRel.get(vr)
    const used = [...postText.entries()]
      .filter(([, t]) => t.includes(vr))
      .map(([f]) => f)
    console.log(
      `  [删除] ${vr}  ${v.w}x${v.h}  ${(v.size / 1024).toFixed(0)}KB` +
        (used.length ? `  ← 被引用：${used.join('、')}` : '')
    )
  }
}

// 引用改写 + 删除
if (APPLY) {
  let rewritten = 0
  for (const [file, text] of postText) {
    let next = text
    for (const d of toDelete) next = next.split(d.rel).join(resolve(d.rel))
    if (next !== text) {
      fs.writeFileSync(path.join(POSTS, file), next, 'utf8')
      rewritten++
    }
  }
  for (const d of toDelete) fs.rmSync(d.file)
  console.log(`\n已删除 ${toDelete.length} 个缩略图，改写 ${rewritten} 篇文章的图片引用。`)
} else {
  console.log('\n（未执行删除，加 --apply 才真正生效）')
}
