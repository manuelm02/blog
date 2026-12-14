# Manuelm's Blog

个人静态技术博客，基于 Astro 7 构建，托管在 Cloudflare Pages（`https://blog.manuelm.top`）。

## 本地预览

```bash
pnpm install
pnpm dev
```

构建生产静态产物：

```bash
pnpm build
```

## 发文方式

在 `src/content/posts/` 下新建 `.md` 文件（例如 `2026-12-15-my-post.md`），头部写 frontmatter：

```markdown
---
title: 文章标题
description: 一句话摘要（可选）
pubDate: 2026-12-15
tags:
  - 架构
  - 工程实践
draft: false
---

正文内容……
```

提交并 `git push` 到 GitHub `main` 分支后，Cloudflare Pages 自动触发构建上线。

## Cloudflare Pages 构建配置

- **Framework preset**: `Astro`
- **Build command**: `pnpm build`
- **Build output directory**: `dist`
- **Node version**: 仓库已内置 `.node-version`（`24`）
