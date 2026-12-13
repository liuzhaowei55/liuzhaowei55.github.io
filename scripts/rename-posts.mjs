// 把 src/content/posts/{原WP文章ID}.md 重命名为「文章 title.md」
// 用法: node scripts/rename-posts.mjs [--dry]
import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')
const DIR = path.join(ROOT, 'src/content/posts')
const DRY = process.argv.includes('--dry')

// 文件名里不允许 / \ : * ? " < > |，一律换成短横线
const ILLEGAL = /[/\\:*?"<>|]/g

function toFileName(title) {
  return title
    .replace(ILLEGAL, '-')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/[. ]+$/, '')
}

function readTitle(md) {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return null
  const line = m[1].match(/^title:\s*(.+)$/m)
  if (!line) return null
  // frontmatter 里的 title 是 JSON 字符串，直接解析可以正确处理转义
  try {
    return JSON.parse(line[1].trim())
  } catch {
    return line[1].trim().replace(/^["']|["']$/g, '')
  }
}

const files = fs.readdirSync(DIR).filter(f => f.endsWith('.md'))
const used = new Set()
const plan = []

for (const file of files) {
  const src = path.join(DIR, file)
  const title = readTitle(fs.readFileSync(src, 'utf8'))
  if (!title) {
    console.warn(`跳过（没有 title）: ${file}`)
    continue
  }
  const legacyId = path.basename(file, '.md')
  let name = toFileName(title)
  if (used.has(name)) {
    let i = 2
    while (used.has(`${name}-${i}`)) i++
    name = `${name}-${i}`
  }
  used.add(name)
  plan.push({ from: file, to: `${name}.md`, title, legacyId })
}

for (const p of plan) {
  if (p.from === p.to) continue
  console.log(`${p.from}  →  ${p.to}`)
  if (!DRY) fs.renameSync(path.join(DIR, p.from), path.join(DIR, p.to))
}

if (!DRY) {
  const mapPath = path.join(ROOT, 'docs/legacy-url-map.csv')
  const rows = ['原ID,原URL,新文件名']
  for (const p of plan) {
    const newSlug = p.to.replace(/\.md$/, '')
    rows.push([p.legacyId, `/archives/${p.legacyId}/`, `/archives/${newSlug}/`].join(','))
  }
  fs.mkdirSync(path.dirname(mapPath), { recursive: true })
  fs.writeFileSync(mapPath, rows.join('\n') + '\n', 'utf8')
  console.log(`\n${plan.length} 篇已重命名，新旧路径对照写入 docs/legacy-url-map.csv`)
}
