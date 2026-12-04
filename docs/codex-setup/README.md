# Codex project settings

The managed workspace rejects writes to `.codex` and `.agents`. These syntax-checked project definitions are staged here. Native agents dispatched by the session ran with their actual task instructions. Discovery of these names by the client requires copying the drafts into their standard repository locations in a workspace session with write access, then opening a trusted project.

```sh
mkdir -p .codex/agents .agents/skills
cp docs/codex-setup/config.toml .codex/config.toml
cp docs/codex-setup/agents/*.toml .codex/agents/
cp -R docs/codex-setup/skills/. .agents/skills/
```

The installed browser toolkit provides local Playwright. Additional MCP servers would duplicate that path or require a package download. [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) · [Build skills](https://learn.chatgpt.com/docs/build-skills) · [MCP](https://learn.chatgpt.com/docs/extend/mcp?surface=cli)
