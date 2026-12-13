// 把 GitHub Pages（Jekyll）博客的文章并进本站内容集合
// 素材: .import/gh-pages-posts/**  图片: .import/gh-pages-images/
// 用法: node scripts/import-gh-pages.mjs [--dry]
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC = path.join(ROOT, '.import/gh-pages-posts')
const OUT = path.join(ROOT, 'src/content/posts')
const IMAGES = path.join(ROOT, '.import/gh-pages-images')
const DRY = process.argv.includes('--dry')

const ILLEGAL = /[/\\:*?"<>|]/g
const toFileName = (title) =>
  title
    .replace(ILLEGAL, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[. ]+$/, '')

const toSlug = (name) =>
  name
    .replace(ILLEGAL, '-')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')

const norm = (s) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s\-_.,，。、:：;；!！?？"“”'’()（）[\]【】]+/g, '')

// ---------- frontmatter 解析（Jekyll 常用子集）----------
function parseFrontmatter(text) {
  if (!text.startsWith('---')) return { data: {}, body: text }
  const end = text.indexOf('\n---', 3)
  if (end === -1) return { data: {}, body: text }
  const raw = text.slice(4, end)
  const body = text.slice(text.indexOf('\n', end + 1) + 1)
  const data = {}
  let listKey = null
  for (const line of raw.split('\n')) {
    if (!line.trim()) continue
    const item = line.match(/^\s*-\s+(.*)$/)
    if (item && listKey) {
      data[listKey].push(unquote(item[1].trim()))
      continue
    }
    const kv = line.match(/^([A-Za-z_][\w-]*):\s*(.*)$/)
    if (!kv) continue
    const [, key, value] = kv
    if (value.trim() === '') {
      data[key] = []
      listKey = key
    } else {
      data[key] = unquote(value.trim())
      listKey = null
    }
  }
  return { data, body }
}

const unquote = (s) => s.replace(/^["']|["']$/g, '').trim()

// ---------- 正文摘要 ----------
function makeExcerpt(body) {
  const plain = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/^#{1,6}\s+.*$/gm, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*_`>|]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  return plain.slice(0, 90)
}

// ---------- 收集已存在的标题，用于去重 ----------
const existingTitles = new Set()
const usedFiles = new Set()
for (const f of fs.readdirSync(OUT).filter((f) => f.endsWith('.md'))) {
  usedFiles.add(f)
  const md = fs.readFileSync(path.join(OUT, f), 'utf8')
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  const t = m?.[1].match(/^title:\s*(.+)$/m)
  if (t) {
    try {
      existingTitles.add(norm(JSON.parse(t[1].trim())))
    } catch {
      existingTitles.add(norm(unquote(t[1])))
    }
  }
}

// ---------- 遍历 Jekyll 文章 ----------
const posts = []
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(p)
    else if (entry.name.endsWith('.md') && !entry.name.startsWith('_')) posts.push(p)
  }
}
walk(SRC)

const stats = { total: posts.length, added: 0, skipped: [], renamed: [] }
const usedSlugs = new Set()

for (const file of posts) {
  const text = fs.readFileSync(file, 'utf8')
  const { data, body } = parseFrontmatter(text)

  const base = path.basename(file, '.md')
  // 文件名: 2019-11-01-field-injection... 或 2017-09-13分开旅行
  const fnMatch = base.match(/^(\d{4}-\d{2}-\d{2})[-_\s]*(.*)$/)
  const dateFromName = fnMatch?.[1]
  const restFromName = (fnMatch?.[2] ?? base).trim()

  const title = unquote(String(data.title || restFromName || base))
  if (existingTitles.has(norm(title))) {
    stats.skipped.push({ file: path.basename(file), title })
    continue
  }

  // 日期：frontmatter > 文件名
  let iso
  const rawDate = String(data.date || dateFromName || '')
  const dm = rawDate.match(/(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/)
  if (dm) {
    iso = `${dm[1]}-${dm[2]}-${dm[3]}T${dm[4] ?? '00'}:${dm[5] ?? '00'}:00+08:00`
  } else {
    stats.skipped.push({ file: path.basename(file), title, reason: '没有日期' })
    continue
  }

  // 标签：tags 优先，空则用 categories
  const tags = []
  for (const v of [data.tags, data.categories]) {
    const arr = Array.isArray(v) ? v : v ? [v] : []
    for (const t of arr) {
      const s = unquote(String(t)).trim()
      if (s && !tags.includes(s)) tags.push(s)
    }
  }

  const description = makeExcerpt(body) || title

  // 文件名用标题；slug 用原文件名去掉日期，保持可读
  let fileName = `${toFileName(title)}.md`
  if (usedFiles.has(fileName)) {
    let i = 2
    while (usedFiles.has(`${toFileName(title)}-${i}.md`)) i++
    fileName = `${toFileName(title)}-${i}.md`
  }
  usedFiles.add(fileName)

  let slug = toSlug(restFromName) || toSlug(`${dateFromName}-post`)
  if (usedSlugs.has(slug)) slug = `${slug}-${stats.added + 2}`
  usedSlugs.add(slug)

  const front = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `pubDatetime: ${iso}`,
    `tags: [${(tags.length ? tags : ['未分类']).map((t) => JSON.stringify(t)).join(', ')}]`,
    `draft: false`,
    `slug: ${JSON.stringify(slug)}`,
    '---',
    '',
  ].join('\n')

  // Jekyll 里相对图片（![](IMG_3134.jpg)）实际放在 images/<文件名>/ 下，改写成绝对路径
  const imgDir = path.join(IMAGES, base)
  const withImages = fs.existsSync(imgDir)
    ? body.replace(/\]\((?!https?:|\/|#)([^)\s]+)\)/g, (m, src) =>
        fs.existsSync(path.join(imgDir, decodeURIComponent(src)))
          ? `](../../assets/images/${base}/${src})`
          : m
      )
    : body

  const cleanBody = withImages.replace(/^\s*\n+/, '').replace(/\n{3,}/g, '\n\n').trimEnd()
  if (!DRY) fs.writeFileSync(path.join(OUT, fileName), front + cleanBody + '\n', 'utf8')
  stats.added++
}

console.log(`Jekyll 文章 ${stats.total} 篇，写入 ${stats.added} 篇，跳过 ${stats.skipped.length} 篇`)
for (const s of stats.skipped) console.log(`  跳过 ${s.file}（${s.reason ?? '标题已存在'}）`)
