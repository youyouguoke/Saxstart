# 上线就绪报告（按仓库原样上线）

- 基准提交：365e1e4fc7d589c22f59a31d1faf75778590492b（默认分支 HEAD）
- 结论：仓库当前代码可按原样以静态导出方式部署，本任务未修改任何源文件。
- 构建、预览与检查由运行时执行；本报告仅记录配置核对结果。

## 配置核对

### next.config.ts
- `output: "export"`：启用 Next.js 静态导出，`next build` 后生成纯静态站点。
- `trailingSlash: true`：所有页面 URL 以 `/` 结尾，导出为 `<path>/index.html` 目录结构。
- `images.unoptimized: true`：静态导出所需的图片优化关闭配置，无需图片优化服务。
- `@next/mdx` 仅影响构建期编译，不引入运行时服务端依赖。

### package.json
- `prebuild`: `node scripts/generate-search-index.mjs` — 构建前生成 `public/search-index.json`（遍历 content 下的 MDX，纯 Node 脚本，无需网络）。
- `build`: `next build` — 结合 `output: "export"` 产出静态文件。

### 其他
- `src/app/robots.ts`、`src/app/sitemap.ts` 均为 `force-static`，在静态导出时生成静态 `robots.txt` / `sitemap.xml`。
- 站点域名为 https://saxstart.com。

## 部署产物目录

- 静态导出产物目录为 `out/`（Next.js `output: "export"` 的默认输出目录），托管时以 `out/` 为站点根目录。

## 所需托管配置

- 静态文件服务：直接以静态文件方式托管 `out/` 内容，无需 Node 运行时。
- trailingSlash 兼容：由于 `trailingSlash: true`，页面以 `目录/index.html` 形式导出，URL 均以 `/` 结尾。托管平台需满足其一：
  - 能将请求映射到 `目录/index.html`（大多数静态托管默认支持）；
  - 若平台启用 cleanUrls 一类去 `.html` 后缀功能，需保持其与带尾斜杠 URL 结构兼容（不要将 `/foo/` 重写为无法命中 `foo/index.html` 的形式）。
- 搜索索引 `search-index.json`、`sitemap.xml`、`robots.txt` 均为静态文件，随 `out/` 一并发布即可。
