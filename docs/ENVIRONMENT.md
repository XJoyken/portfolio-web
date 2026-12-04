# Environment and capability checks

Recorded on 2026-12-04 in the managed TSIS workspace. macOS on arm64, Node 26.8.2, npm 11.19.1, Apple Git 2.54.0, Codex CLI 0.172.0. The workspace project and system temp directories are writable. The protected root paths `.git`, `.codex` and `.agents` returned “Operation not permitted.”

| Capability | Observed result and local choice |
|---|---|
| Git | Existing configured author identity was used for genuine phase commits. Git metadata is inside `.portfolio-git/`. The deliverable Git bundle can be cloned normally. |
| npm and package install | `npm view astro version` and the registry DNS probe returned ENOTFOUND. `npm ci --offline --ignore-scripts --no-audit --no-fund` succeeded with the checked-in, zero-dependency lock. No third-party code was fetched. |
| Offline build | `npm run build` generated 21 pages. Native TypeScript stripping runs build code. The installed VS Code TypeScript 6.0.3 compiler executed the separate strict check on twelve source files. Browser scripts are JavaScript. The verified release uses native Canvas 2D and Web Animations. Astro, GSAP, Three.js and Tailwind require a connected environment for package verification. |
| Local preview | A loopback bind probe returned EPERM. Handler-level tests exercise the production files with in-memory request/response objects. A relative-link static file preview can be opened outside the sandbox. |
| Browser and linting | An existing Playwright install and cached Chromium, Firefox and WebKit were identified. All three launches failed under the execution environment. The built-in browser host reported unavailable and the native Firefox control timed out. axe, Lighthouse, full keyboard, visual responsive and screenshot checks remain open. |
| App and MCP | The CLI listed existing browser and Node REPL entries. Native collaboration agents did run with scoped briefs. Package-dependent MCPs would duplicate available test interfaces and could not be installed with the blocked registry. |
| Skills and configuration | Eight role drafts, five local skills and project settings are staged under [codex-setup](codex-setup/README.md). Nine TOML files parsed successfully. Discovery in the trusted active project is pending the standard directory placement. |
| Asset provenance | All site SVGs were authored locally. System font stack uses fonts already on the visitor device. The release has zero remote subresources. |

Documentation checked for project scope, keys, static output, and motion APIs. [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) · [Codex skills](https://learn.chatgpt.com/docs/build-skills) · [AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) · [MCP](https://learn.chatgpt.com/docs/extend/mcp?surface=cli) · [Astro configuration](https://docs.astro.build/en/reference/configuration-reference/) · [Astro releases](https://github.com/withastro/astro/releases) · [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [Three.js docs](https://threejs.org/docs/)
