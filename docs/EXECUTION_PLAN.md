# Execution plan

| Phase | Dependency | Responsible | Deliverable and gate |
|---|---|---|---|
| P1 Planning | Brief | Lead and requirements agent | Inventory, risks, stable IDs, backlog and acceptance matrix. |
| P2 Design | P1 scope | Visual and content agents | Architecture, editable diagrams, wireframes and typed locale data. |
| P3 Prototype | P1 and P2 | Lead | Semantic static routes, local art and verified build. Preserve first usable snapshot. |
| P4 Motion | P3 | Lead and motion agent | Neural scene and controls independent of static content, then verify responsive layouts. |
| P5 QA | P4 | QA agent and lead | Browser tests, screenshots, defect evidence, regression. |
| P6 Refactoring | P5 | Lead | Dependency and maintenance pass, verify after source changes. |
| P7 Review | P6 | Independent reviewer | Fresh inspection of candidate and owner review worksheet. |
| P8 Package | P7 | Lead | Build archive, source history, truthful submission drafts and hosting runbook. |

`npm run build`, `npm run check`, `npm test` and `npm run test:browser` are the local gates. Evidence belongs in the matching private subdirectory. See [progress](PROGRESS.md) for actual results and [human actions](HUMAN_ACTIONS.md) for publication gates.
