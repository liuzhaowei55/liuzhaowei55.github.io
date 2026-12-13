// 把文章图片从 public/ 迁到 src/assets/，并把 Markdown 里的绝对路径改为相对引用，
// 交给 Astro 的图片管线（sharp）处理：生成带 hash 的产物、补齐 width/height、按需转格式。
// 用法：node scripts/localize-assets.mjs          # 预演
//       node scripts/localize-assets.mjs --apply  # 执行
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const apply = process.argv.includes("--apply");
const assets = path.join(root, "src/assets");
const postsDir = path.join(root, "src/content/posts");

// 1. 先把带空格的目录改名：Markdown 的 ![](a b.jpg) 会解析失败
const renames = [
  [
    "public/images/2018-03-29-入手官翻 MacBook Pro",
    "public/images/2018-03-29-入手官翻-MacBook-Pro",
  ],
];

// 2. 目录整体搬迁
const moves = [
  ["public/uploads", "src/assets/uploads"],
  ["public/images", "src/assets/images"],
];

for (const [from, to] of renames) {
  const abs = path.join(root, from);
  if (fs.existsSync(abs)) {
    console.log(`[改名] ${from} → ${path.dirname(from)}/${path.basename(to)}`);
    if (apply) fs.renameSync(abs, path.join(root, to));
  }
}

for (const [from, to] of moves) {
  const abs = path.join(root, from);
  if (!fs.existsSync(abs)) continue;
  console.log(`[搬迁] ${from} → ${to}`);
  if (apply) {
    const dest = path.join(root, to);
    fs.mkdirSync(dest, { recursive: true });
    // 目标目录可能已存在（主题自带 src/assets/images），逐个搬子项合并
    for (const child of fs.readdirSync(abs)) {
      fs.renameSync(path.join(abs, child), path.join(dest, child));
    }
    fs.rmdirSync(abs);
  }
}

// 3. 改写 Markdown 引用
const mdFiles = fs.readdirSync(postsDir).filter(f => f.endsWith(".md"));
let changed = 0;
for (const f of mdFiles) {
  const p = path.join(postsDir, f);
  const src = fs.readFileSync(p, "utf8");
  const next = src
    .replace(/\]\(\/uploads\//g, "](../../assets/uploads/")
    .replace(/\]\(\/images\//g, "](../../assets/images/");
  if (next !== src) {
    const n =
      (src.match(/\]\(\/uploads\//g) || []).length +
      (src.match(/\]\(\/images\//g) || []).length;
    console.log(`[改写] ${f}  ${n} 处`);
    changed++;
    if (apply) fs.writeFileSync(p, next);
  }
}
console.log(`\n共改写 ${changed} 篇文章的图片引用`);
if (!apply) console.log("（预演模式，未做任何修改；加 --apply 执行）");
