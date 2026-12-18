# Agent Skill Plugin Example

插件通过 `plugin.json#agent.skillPaths` 贡献 Agent Skill，目录结构 `agent/skills/<skill-id>/SKILL.md`，frontmatter `name` 必须与目录名一致。

真实实现见主仓库 `packages/plugins/externals/global-slot-demo`（同时演示 UI slot、工具注册与 continuation，需构建 dist 制品）；纯 Skill 库见 centfox-skills 仓库。
