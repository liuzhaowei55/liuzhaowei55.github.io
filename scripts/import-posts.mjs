// 把 WordPress 导出的 posts.json 转成 Astro 内容集合的 Markdown 文件
// 用法: node scripts/import-posts.mjs
import fs from 'node:fs'
import path from 'node:path'
import TurndownService from 'turndown'
import { gfm } from 'turndown-plugin-gfm'

const ROOT = path.resolve(import.meta.dirname, '..')
const SRC = path.join(ROOT, '.import/posts.json')
const OUT = path.join(ROOT, 'src/content/posts')

const td = new TurndownService({
  headingStyle: 'atx',
  codeBlockStyle: 'fenced',
  bulletListMarker: '-',
  emDelimiter: '*',
})
td.use(gfm)

// WordPress 遗留的 figure / figcaption 转成常规图片 + 斜体说明
td.addRule('figure', {
  filter: 'figure',
  replacement: (content, node) => {
    const img = node.querySelector('img')
    const cap = node.querySelector('figcaption')
    const src = img?.getAttribute('src') ?? ''
    const alt = img?.getAttribute('alt') ?? ''
    const title = cap?.textContent?.trim() ?? ''
    if (!src) return content
    return `\n\n![${alt}](${rewriteSrc(src)}${title ? ` "${title}"` : ''})\n\n`
  },
})

// iframe 等嵌入内容原样保留
td.keep(['iframe'])

function rewriteSrc(src) {
  return src
    .replace(/^https?:\/\/(www\.)?moorper\.com\/wp-content\/uploads\//, '../../assets/uploads/')
    .replace(/^https?:\/\/(www\.)?moorper\.com\//, '/')
}

function cleanHtml(html) {
  return html
    // 去掉 Gutenberg 的块注释
    .replace(/<!--\s*wp:[\s\S]*?-->/g, '')
    // 去掉自闭合的 wp 块占位
    .replace(/<div class="wp-block-[^"]*"\s*>/g, '<div>')
    // 代码块里的 highlighter 残留
    .replace(/\s*data-enlighter-[a-z-]+="[^"]*"/g, '')
    .replace(/<span class="EnlighterJSRAW"[^>]*>/g, '<span>')
}

function decodeEntities(s) {
  return s
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&hellip;/g, '…')
    .replace(/&mdash;/g, '—')
    .replace(/&[a-z]+;/gi, ' ')
}

function plainText(html) {
  const stripped = html
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' ')
  // 先剥标签再解实体，解完可能又露出被转义的标签，所以再剥一次
  return decodeEntities(stripped)
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function makeExcerpt(p, body) {
  const tidy = (s) =>
    s
      .replace(/https?:\/\/\S+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()

  // 优先用 WordPress 手写的摘要，其次从正文纯文本里取
  for (const candidate of [tidy(plainText(p.excerpt || '')), tidy(plainText(p.content))]) {
    if (candidate.length >= 8) return candidate.slice(0, 90)
  }

  // 兜底：从已转换的 Markdown 里取，去掉图片和链接目标
  const fromMarkdown = tidy(
    plainText(
      body
        .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
        .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
        .replace(/^#{1,6}\s+/gm, '')
    )
  )
  return fromMarkdown.slice(0, 90)
}

function fmValue(v) {
  return JSON.stringify(v)
}

// 文件名与 scripts/rename-posts.mjs 保持一致：用文章标题
const ILLEGAL = /[/\\:*?"<>|]/g
function toFileName(title) {
  return title.replace(ILLEGAL, '-').replace(/\s+/g, ' ').trim().replace(/[. ]+$/, '')
}

function build(posts) {
  fs.rmSync(OUT, { recursive: true, force: true })
  fs.mkdirSync(OUT, { recursive: true })

  for (const p of posts) {
    let body = td.turndown(cleanHtml(p.content)).trim()
    body = body
      .replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]+$/gm, '')

    const date = p.date.slice(0, 10)
    const time = p.date.slice(11, 16)
    const excerpt = makeExcerpt(p, body)

    const tags = (p.categories || []).map((c) => fmValue(c))
    const front = [
      '---',
      `title: ${fmValue(p.title)}`,
      `description: ${fmValue(excerpt)}`,
      `pubDatetime: ${date}T${time}:00+08:00`,
      `slug: ${fmValue(String(p.id))}`,
      `tags: [${(tags.length ? tags : [fmValue('未分类')]).join(', ')}]`,
      `draft: false`,
      '---',
      '',
    ].join('\n')

    fs.writeFileSync(path.join(OUT, `${toFileName(p.title)}.md`), front + body + '\n', 'utf8')
  }

  console.log(`已生成 ${posts.length} 篇到 ${path.relative(ROOT, OUT)}`)
}

build(JSON.parse(fs.readFileSync(SRC, 'utf8')))
