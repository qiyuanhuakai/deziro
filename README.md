# Deziro

[系列产品与下载中心](https://qiyuanhuakai.github.io/deziro/) · [作者作品集](https://portfolio.qiyuaner.moe/)

独立的静态产品站，使用 GitHub Pages 从 `main` 根目录发布。页面本身无需构建、后端或第三方脚本。下载链接直接指向应用的 GitHub Releases。

## 更新产品

- `products.js` 保存介绍、功能、版本、截图、平台和安装包文件名。`id` 对应 GitHub 仓库名和分享链接的片段，已有链接请保持稳定。
- 应用的 `version` 不含开头的 v。某个平台有不同版本时用 `packages[平台].version` 单独指定。`files` 依次为 x64、ARM64，只有 x64 的产品只填第一项。发布新版后手动核对公开 Release 下的文件名并更新。预览版在 `note` 中注明。
- `index.html` 提供导航、下载区和常见问题。`app.js` 管理筛选、详情、下载和主题。`style.css` 提供响应式布局及深浅色样式。
- 本地预览可在仓库根目录运行 `python -m http.server 4180 --bind 127.0.0.1`，再打开 http://127.0.0.1:4180/ 。

## 图标与示例来源

| 产品 | 仓库中的素材 |
| --- | --- |
| [DezirClip](https://github.com/qiyuanhuakai/dezirclip) | `docs/images/icon-512x512.png`、`docs/images/readme-mygo-native.png` |
| [DeziroTransito](https://github.com/qiyuanhuakai/dezirotransito) | `assets/icon.png`、`docs/screenshots/flatwhite-light-shelf.png` |
| [DeziroMenu](https://github.com/qiyuanhuakai/deziromenu) | `packaging/icons/hicolor/512x512.png` |
| [Dezirobroso](https://github.com/qiyuanhuakai/dezirobroso) | `assets/dezirobroso.png`、`docs/examples/peach-fairy-short.webp` |
| [DeziroJoy](https://github.com/qiyuanhuakai/dezirojoy) | `src/DeziroJoy.App/Assets/dezirojoy-256.png` |
| [Deziro UI](https://github.com/qiyuanhuakai/deziro-ui) | `docs/starters/native-light.png` |

产品素材沿用各项目的许可和署名。站点标志与 Deziro UI 的展示图标为本站绘制，主视觉为本次生成的玻璃字母 D 插图。
