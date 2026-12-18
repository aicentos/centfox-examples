# Theme Plugin Example

纯声明式外观插件：`plugin.json` 声明 `themes` + `backgrounds`，省略 `entry` / `moduleFederation`，不需要任何权限，宿主直接从清单读取。需要 Plugin API ^2.20.0。

- 主题文件每侧写满 26 个颜色 token，颜色只用十六进制或 `rgb()`/`rgba()`。
- 完整真实实现见主仓库 `packages/plugins/externals/classic-color-themes`（含 ornaments）与 centfox-themes 仓库。
- 字段说明：主仓库 `docs/plugin/themes.md`。
