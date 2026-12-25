# Deziro

[系列产品与下载中心](https://deziro.qiyuaner.moe/) · [作者作品集](https://portfolio.qiyuaner.moe/)

独立的静态产品站，由 GitHub Actions 发布到 GitHub Pages。下载链接直接指向各产品的 GitHub Releases。

## 更新产品

- `products.js` 保存介绍、截图、状态、平台和首选安装包格式。`id` 对应仓库名和分享链接。
- `scripts/sync-releases.mjs` 读取公开发布和实际附件，生成 `releases.js`。优先采用 GitHub 标记的最新正式版，只有注明 `preview: true` 的平台才会在找不到对应正式包时选用公开预览版。
- Pages 工作流每天同步，也可在 Actions 中手动运行。同步错误会中止本次部署，保留上一版页面。本地可运行 `node scripts/sync-releases.mjs` 刷新仓库中的下载快照。遇到 API 限流时，可在本地为命令提供 `GITHUB_TOKEN`。
- `index.html` 提供导航、下载区和常见问题。`app.js` 管理筛选、详情、下载和主题。`style.css` 提供响应式布局及深浅色样式。
- 本地预览可在仓库根目录运行 `python -m http.server 4180 --bind 127.0.0.1`，再打开 http://127.0.0.1:4180/ 。

## 图标与示例来源

| 产品 | 仓库中的素材 |
| --- | --- |
| [DezirClip](https://github.com/qiyuanhuakai/dezirclip) | `docs/images/icon-512x512.png`、`docs/images/readme-mygo-native.png` |
| [DeziroTransito](https://github.com/qiyuanhuakai/dezirotransito) | `assets/icon.png`、`docs/screenshots/flatwhite-light-shelf.png` |
| [DeziroMenu](https://github.com/qiyuanhuakai/deziromenu) | `packaging/icons/hicolor/512x512.png` |
| [Dezirobroso](https://github.com/qiyuanhuakai/dezirobroso) | `assets/dezirobroso.png`、`docs/examples/peach-fairy-short.webp` |
| [DeziroSlides](https://github.com/qiyuanhuakai/deziroslides) | `docs/icon.png`、`docs/report.png` |
| [DeziroJoy](https://github.com/qiyuanhuakai/dezirojoy) | `src/DeziroJoy.App/Assets/dezirojoy-256.png` |
| [Deziro UI](https://github.com/qiyuanhuakai/deziro-ui) | `docs/starters/native-light.png` |

产品素材沿用各项目的许可和署名。站点标志、Deziro UI 和 DeziroCanvas 的展示图标为本站绘制，主视觉为生成的玻璃字母 D 插图。
