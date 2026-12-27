# Deziro

[系列产品与下载中心](https://deziro.qiyuaner.moe/) · [作者作品集](https://portfolio.qiyuaner.moe/)

独立的静态产品站，由 GitHub Actions 发布到 GitHub Pages。下载链接直接指向各产品的 GitHub Releases。

## 更新产品

- `products.js` 保存介绍、截图、状态、平台和首选安装包格式。`id` 对应仓库名和分享链接。
- `manual-downloads.json` 保存人工下载的匹配规则。`scripts/sync-releases.mjs` 只读取这份静态数据和 GitHub 发布信息，生成 `releases.js`。只有注明 `preview: true` 的平台才会在找不到对应正式包时选用公开预览版。
- DezirClip 从 [v0.3.3](https://github.com/qiyuanhuakai/dezirclip/releases/tag/v0.3.3) 过渡到 MyGo Native。缺少所选架构时保留选择并提示无包。迁移说明固定指向最后一版 Tauri 的发布页。新增文件名格式前核对 Native 稳定通道。
- 应用内更新仅启用 DeziroCanvas。`update-products.json`、`update-keys.json` 和 `update-roots/` 保存公开策略及信任根。其他产品的下载入口保持独立，现有客户端更新通道不变。
- Pages 工作流每天同步，也可在 Actions 中手动运行。同步错误会中止本次部署，保留上一版页面。本地可运行 `node scripts/sync-releases.mjs` 刷新仓库中的下载快照。遇到 API 限流时，可在本地为命令提供 `GITHUB_TOKEN`。
- `index.html` 提供导航、下载区和常见问题。`app.js` 管理筛选、详情、下载和主题。`style.css` 提供响应式布局及深浅色样式。
- 本地预览可在仓库根目录运行 `python -m http.server 4180 --bind 127.0.0.1`，再打开 http://127.0.0.1:4180/ 。

## Canvas 更新目录

Pages 根据 `DZ_RELEASE_TAG` 和 `DZ_LINUX_AMD64_SHA256` 下载并核对 [Deziro SDK](https://github.com/qiyuanhuakai/dezirosdk/releases/tag/v0.2.0-dev.2) 中的 `dz`。生产签名与[晋级步骤](https://github.com/qiyuanhuakai/dezirosdk/blob/v0.2.0-dev.2/docs/RELEASE.md)在站外完成。网站作业只有读取权限，不能写入[发布历史](https://github.com/qiyuanhuakai/deziro-release)或续签。

构建时，`dz verify --workspace . --profile release` 从发布历史重新验证签名、有效期、来源和每份公开归档，然后生成 `updates/v1/` 与 `updates/v2/`。站点还会确认六个 Canvas 下载按钮与同一份目录对应。GitHub 已有新版本但目录尚未批准时，先前的 Pages 部署保持在线。签名失效后客户端会暂停更新，需由签发人续签并晋级。

用 Node.js 24 和已核实的 `dz` 在干净目录运行。需登录 GitHub CLI，网络请求会下载完整归档。归档不会被启动。

~~~sh
node --test scripts/canvas-downloads.test.mjs
mkdir _site
node scripts/sync-releases.mjs _site/releases.js
node scripts/prepare-updates.mjs _site --check-releases --report updates-report.json
~~~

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
