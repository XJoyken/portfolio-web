# Codex project settings

The project-scoped configuration is in [.codex/config.toml](../../.codex/config.toml). The eight role definitions live in [.codex/agents](../../.codex/agents) and the five workflow skills in [.agents/skills](../../.agents/skills). These paths follow the client discovery convention. Native subagents also ran in the project session using their scoped task instructions. The checked-in settings apply on opening a trusted project in a client that supports custom role discovery.

Local Playwright and its test suite handle browser QA. The project configuration does not require an extra MCP server. [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) · [Build skills](https://learn.chatgpt.com/docs/build-skills)
