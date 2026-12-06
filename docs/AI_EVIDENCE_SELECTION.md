# AI evidence selection for owner review

These files are the authentic records available in the workspace. “Exact task/final response” means the preserved dispatch and final response explicitly labeled in the record, not a claim that every intermediate message or hidden reasoning is captured. Tool/model identifiers are reported only when actually visible. All listed exchanges were delegated Codex agent work; ask the instructor whether that form qualifies and whether owner-to-assistant exports are additionally required.

| Workflow | Record | Completeness and supporting evidence |
|---|---|---|
| Planning | `evidence/ai-exchanges/01-planning.md` | Exact delegated task and steering, explicitly labeled full final response and evaluation. Native Codex collaboration, date 2026-12-04; exact model unavailable. |
| Design / context | `evidence/ai-exchanges/02-design.md` | Exact task and steering plus full final response; 2026-12-04, native Codex, model unavailable. Shows requirements, constraints and file boundaries. |
| Implementation | `evidence/ai-exchanges/04-motion.md` | Exact implementation task, recovery instruction, actual checks and exact final response. Native motion agent; no inferred model ID. |
| Testing / debugging | `evidence/ai-exchanges/05-qa.md` | Actual lead task, follow-up and QA final response, test-output references. Date 2026-12-04, native QA agent; model unavailable. |
| Refactoring / optimization | `evidence/ai-exchanges/11-restore-motion.md` | Exact task and follow-up for adapting the previous motion architecture and mobile performance, actual check output and exact final response. This documents an implementation/optimization exchange; confirm with the instructor whether it satisfies the specific refactoring category. |
| Independent review | `evidence/ai-exchanges/08-review.md` | Actual delegated review task and reviewer final response; complete findings and reproduction in `evidence/code-review/01-independent.md`. Date 2026-12-04, native Codex, exact model unavailable. |
| Release | `evidence/ai-exchanges/06-release-prep.md` | Verbatim task and final response, tool/evaluation notes; 2026-12-04, native release agent, model unavailable. |

`07-implementation.md` is an artifact pointer and `09-refactoring.md` is a retrospective record rather than a complete prompt/response. `10-live-qa.md` has lead tasks and observed artifacts but lacks a labeled complete final agent response. `15-motion-overhaul.md` expressly contains excerpts. They must not be presented as complete exchanges. Review each selected file in full before publishing or assembling evidence, and record actual evaluations. Do not invent missing model details or transcript messages.
