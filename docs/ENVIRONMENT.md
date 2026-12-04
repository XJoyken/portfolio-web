# Environment and capability checks

Recorded on 2026-12-04 in TSIS. The release candidate was built on macOS arm64 with Node 26.8.2, npm 11.19.1, Apple Git 2.54.0 and Codex CLI 0.172.0.

| Capability | Observed result |
|---|---|
| Dependency installation | Registry access returned after the offline prototype. The lockfile pins Astro 7.4.14, GSAP 3.15.1, Three.js 0.187.0, esbuild 0.28.2, TypeScript 6.0.3, Playwright 1.65.2, axe-core 4.14.1 and Lighthouse 13.7.0. The install-time audit reported zero advisories. Use `npm ci` to reproduce the locked dependency tree. |
| Build and types | The restored Astro run generated 21 static HTML documents in `dist/`. `npm run check:types` used the pinned TypeScript compiler. The Astro build hook assembles same-origin CSS and browser JavaScript. |
| Git | Genuine phase commits were recorded with the configured author identity. The repository now uses standard `.git/` metadata. The private source bundle can be cloned into another working tree. |
| Browser QA | Managed-shell Chromium, Firefox and WebKit launches initially failed. After access changed, Playwright could run browser assertions and exposed baseline failures. Keep baseline and final candidate evidence separate. [Test plan](TEST_PLAN.md) · [Traceability](TRACEABILITY.md) |
| Local preview and measurement | `npm run dev` builds and starts a loopback server. `npm run preview` serves the current `dist/`. `npm run test:performance` runs Lighthouse mobile lab measurements with a local Chrome installation and writes JSON under private `evidence/test-results/lighthouse/`. |
| Codex configuration | Standard `.codex/agents/` and `.agents/skills/` locations contain the eight role definitions and five repository skills. Native agents ran scoped tasks. [Project settings](codex-setup/README.md) |
| App and MCP | The CLI listed browser and Node REPL services. Local Playwright covers the test workflow. The project adds no browser MCP dependency. |
| Asset provenance | The portfolio serves original local SVGs, system typography and bundled scripts. The build hook records third-party JavaScript licenses in `dist/assets/third-party-licenses.txt`. |

## Historical constraints

The first environment rejected writes to standard Git and Codex metadata locations, registry lookups and loopback binds. The team preserved actual commits using a separate Git directory and built the first usable static prototype with the installed Node runtime. Native Canvas 2D and Web Animations covered the initial motion iteration. The retained prototype and initial browser logs describe that environment. Standard Git metadata and project settings were restored when access changed, and the active build now runs Astro with the pinned project dependencies.

Configuration and implementation references. [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents) · [Codex skills](https://learn.chatgpt.com/docs/build-skills) · [Astro build hooks](https://docs.astro.build/en/reference/integrations-reference/#astrobuilddone) · [esbuild code splitting](https://esbuild.github.io/api/#splitting) · [GSAP ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [Three.js documentation](https://threejs.org/docs/) · [Playwright browsers](https://playwright.dev/docs/browsers) · [Lighthouse CLI](https://github.com/GoogleChrome/lighthouse#using-the-node-cli)
