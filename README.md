# moorper.com

个人博客，从 WordPress 迁移来的纯静态站。基于 [AstroPaper](https://github.com/satnaing/astro-paper) 主题。

## 技术栈

- Astro 7 + Tailwind CSS 4，纯静态输出，无数据库、无服务端进程
- Pagefind 全文搜索（构建时生成索引）
- 深浅色模式、TOC、标签、归档、RSS、sitemap

## 目录

```
src/content/posts/     40 篇 Markdown，文件名就是文章标题；URL 由 frontmatter 的 slug 决定
src/content/pages/     about 页
src/pages/archives/    /archives（按年份归档）+ /archives/{id}（文章详情）
src/pages/posts/       /posts（分页的全部文章列表）
public/uploads/        文章图片，保持 WordPress 的 YYYY/MM 目录结构
scripts/import-posts.mjs  从 .import/posts.json 重新生成全部文章
```

## 本地开发

```bash
fnm use            # .node-version 指定 v26.15.0，Astro 7 需要 Node >= 22.23.4
pnpm install
pnpm dev           # http://localhost:4321
```

注意：`pnpm dev` 下搜索页不可用（Pagefind 索引来自构建产物），需 `pnpm build` 后看 `pnpm preview`。

## 构建与部署

```bash
pnpm build         # astro check + astro build + pagefind + 复制索引到 public
```

产物在 `dist/`，直接静态托管。Nginx 关键配置：

```nginx
root /www/wwwroot/moorper.com/dist;
index index.html;

location / {
    try_files $uri $uri/ $uri.html =404;
}

location /uploads/ {
    expires 30d;
    add_header Cache-Control "public, immutable";
}

location /_astro/ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

location = /rss.xml {
    expires 1h;
}
```

URL 约定：文章为 `/archives/{slug}/`。迁移来的 40 篇在 frontmatter 里带 `slug: "<原 WordPress ID>"`，
所以文件名是中文标题、URL 仍是 `/archives/448/` 这种旧地址，老链接不会断。
新写的文章不填 `slug` 就默认用文件名。

## 内容迁移

`scripts/import-posts.mjs` 把 WordPress 导出的 `.import/posts.json` 转成 AstroPaper 的内容集合格式（frontmatter：`title` / `description` / `pubDatetime` / `tags` / `draft`）。

它会**先清空 `src/content/posts/` 再重建**，手写的新文章请放在别的目录（例如 `src/content/notes/`）或先提交 Git。
