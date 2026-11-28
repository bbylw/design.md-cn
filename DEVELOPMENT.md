# 开发说明

DESIGN.md 中文站的开发、构建与部署说明。规范译文见 [README.md](README.md)，站点内容见 `/` 与 `/docs/`。

## 站点

- 落地页：`/` — 格式介绍、令牌类型、章节结构与扩展行为
- 文档：`/docs/` 起，按 Stitch 目录分为 6 页（内容译自 [Google Stitch 的 DESIGN.md 文档](https://stitch.google.com/docs/design-md/)）：
  - `/docs/` 什么是 DESIGN.md
  - `/docs/import/` 从代码库导入
  - `/docs/specification/` 规范
  - `/docs/usage/` 查看、编辑与导出
  - `/docs/cli/` 使用 CLI 校验
  - `/docs/linting-rules/` Lint 规则

## 技术栈

- **[Vite+](https://viteplus.dev/)** — 统一的构建、检查与预览工具链（Vite、Rolldown、Oxlint、Oxfmt、Vitest）
- **[Bun](https://bun.sh/)** — 运行时与包管理器
- **React 19 + TypeScript** — 页面与组件
- 手写 CSS 设计系统，无 UI 框架依赖

## 开发

需要 Node.js `>=22.18.0`，并安装 [Bun](https://bun.sh/docs/installation)。

```bash
bun install      # 安装依赖
bun run dev      # 启动开发服务器（http://localhost:3000）
bun run build    # 生产构建，输出到 dist/
bun run preview  # 预览构建产物
bun run check    # 格式化、lint 与类型检查
```

`vp dev` 由 `vite-plus` 提供，等价于直接运行 `bunx vp dev`。

## 目录结构

```
index.html            落地页入口
docs/*/index.html     每个文档页一个入口（data-doc-page 指定页面）
src/main.tsx          落地页挂载
src/docs-main.tsx     文档页挂载
src/pages/            Landing
src/docs/             文档页面、目录与示例
src/components/       Header、Footer、CodeBlock、DocsLayout
src/styles/           base.css、landing.css、docs.css
public/favicon.svg
vite.config.ts        多入口 + Vite+ 配置
```

构建为两个静态 HTML 入口，可直接部署到任意静态托管（GitHub Pages、Cloudflare Pages 等）。

## 部署

仓库通过 GitHub Actions 发布：

- `.github/workflows/ci.yml` — 在 pull request 上安装依赖、运行 `vp check` 与构建，并上传 `dist` 产物
- `.github/workflows/deploy.yml` — 推送到 `main` 后构建并部署到 GitHub Pages

首次启用时，在仓库 **Settings → Pages** 中把 Source 设为 **GitHub Actions**。自定义域名 `design-md.ndjp.net` 由 `public/CNAME` 带入构建产物，DNS 解析需保持在托管侧配置。

## 许可

站点代码以 [MIT License](LICENSE) 发布；规范内容来自 Google Stitch，格式版本为 `alpha`。
