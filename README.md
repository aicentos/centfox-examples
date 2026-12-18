# Centfox Examples

Centfox 插件开发示例。每个示例独立目录，含 `plugin.json` 与 README；本仓库只放可直接校验的声明式示例，需要构建制品的代码插件指向主仓库真实实现，不放空壳。

文档：https://centfox.aicentos.com/docs/ecosystem/centfox-examples/ ｜ 插件开发：https://centfox.aicentos.com/docs/plugins/getting-started/

## 示例

| 示例 | 类型 | 说明 |
| --- | --- | --- |
| `hello-plugin/` | 最小清单 | 只有必填字段的插件清单 |
| `theme-plugin/` | 声明式外观 | themes + backgrounds，无代码、无权限（Plugin API ^2.20.0） |
| `agent-skill-plugin/` | Agent 贡献 | `agent.skillPaths` 打包 Skill |

## 主仓库真实实现（externals）

| 实现 | 演示什么 |
| --- | --- |
| `packages/plugins/externals/classic-color-themes` | themes + backgrounds + ornaments 全套 |
| `packages/plugins/externals/global-slot-demo` | UI slot、Agent prompt/skill/tool 注册（Module Federation 代码插件） |
| `packages/plugins/externals/security-probe` | 权限、网络 host 与命令声明 |
| `packages/plugins/externals/kanban`、`chinese-chess` | 完整功能型外置插件 |

校验：`node scripts/validate.mjs`（清单字段、semver、主题 token、skillPaths 指向的 SKILL.md）。
