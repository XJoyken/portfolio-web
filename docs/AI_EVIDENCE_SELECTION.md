# AI evidence selection for owner review

These files are the authentic records available in the workspace. “Exact task/final response” means the preserved dispatch and final response explicitly labeled in the record, not a claim that every intermediate message or hidden reasoning is captured. Tool/model identifiers are reported only when actually visible. The first table lists delegated Codex agent records; eight recovered direct owner-to-Codex prompt/final-response pairs are listed separately below. Whether particular delegated records meet the instructor’s interpretation remains an open assessment.

| Workflow | Record | Completeness and supporting evidence |
|---|---|---|
| Planning | `evidence/ai-exchanges/01-planning.md` | Exact delegated task and steering, explicitly labeled full final response and evaluation. Native Codex collaboration, date 2026-12-04; exact model unavailable. |
| Design / context | `evidence/ai-exchanges/02-design.md` | Exact task and steering plus full final response; 2026-12-04, native Codex, model unavailable. Shows requirements, constraints and file boundaries. |
| Implementation | `evidence/ai-exchanges/04-motion.md` | Exact implementation task, recovery instruction, actual checks and exact final response. Native motion agent; no inferred model ID. |
| Testing / debugging | `evidence/ai-exchanges/05-qa.md` | Actual lead task, follow-up and QA final response, test-output references. Date 2026-12-04, native QA agent; model unavailable. |
| Refactoring / optimization | `evidence/ai-exchanges/11-restore-motion.md` | Exact task and follow-up for adapting the previous motion architecture and mobile performance, actual check output and exact final response. This documents an implementation/optimization exchange; whether it satisfies the specific refactoring category remains an instructor interpretation. |
| Independent review | `evidence/ai-exchanges/08-review.md` | Actual delegated review task and reviewer final response; complete findings and reproduction in `evidence/code-review/01-independent.md`. Date 2026-12-04, native Codex, exact model unavailable. |
| Release | `evidence/ai-exchanges/06-release-prep.md` | Verbatim task and final response, tool/evaluation notes; 2026-12-04, native release agent, model unavailable. |

`07-implementation.md` is an artifact pointer and `09-refactoring.md` is a retrospective record rather than a complete prompt/response. `10-live-qa.md` has lead tasks and observed artifacts but lacks a labeled complete final agent response. `15-motion-overhaul.md` expressly contains excerpts. They must not be presented as complete exchanges. Review each selected file in full before publishing or assembling evidence, and record actual evaluations. Do not invent missing model details or transcript messages.

## Recovered direct owner-to-Codex records

The project's original Codex rollout was accessible locally. Eight records were recovered into private `evidence/ai-exchanges/16-direct-owner-exchanges.json`. Each contains the exact selected owner message(s), timestamps and first subsequent recorded assistant final response. Intervening commentary, tool calls and tool results are omitted, so these are exact prompt/final-response pairs, not complete turn transcripts. Model identifiers are not inferred. Review these records for private information before external sharing.

| ID | Purpose and recorded outcome | Verification / actual owner evaluation |
|---|---|---|
| initial_planning | Owner provided the Master Brief path and asked to organize TSIS; the subsequent final response reported the initial local candidate. | `docs/MASTER_BRIEF.md`, `evidence/iterations/01-prototype.zip`; the response records then-existing limitations. |
| implementation_and_regression | Owner asked to check access and continue; the first subsequent final response reports the restored Astro site. The intervening “продолжи” is preserved too. | Historical build and browser evidence in `evidence/test-results/`. This spans a continuation, not one uninterrupted turn. |
| project_repositories | Owner specified four repository URLs; the final response reports links added. | Git `4f98a77`. The owner explicitly confirmed the links, including chess, in the current instruction. |
| neural_signal | Owner gave the full neural signal storyboard; the final response reports implementation. | Git `a7a7038`, `evidence/motion-overhaul/neural-signal/`. Later owner instructions approved the site. |
| scroll_debug | Owner reported smoother scrolling in the earlier version; the final response describes an approximation and says the reference was not recovered. | Git `957145e`. The next owner instruction requested global inertial scrolling. |
| scroll_restore | Owner specified wheel and trackpad inertia and a Lenis fallback; the final response reports integration. | Git `ae2bad6`, `evidence/motion-overhaul/inertial-scroll/after.json`. Later owner instructions approved scrolling. |
| header_control | Owner specified the localized neural motion control; the final response reports implementation. | Git `5dc72cf`, `evidence/motion-overhaul/header-motion-control/browser.log`. A later owner instruction approved the button. |
| production_qa | Owner reported the InfinityFree upload and requested verification; the final response records checks and then-observed hosting defects. | `evidence/launch/production-2026-12-06/`, later `evidence/launch/hosting-retest/`. The next owner instruction accepted the verification report. |

Planning and independent review are represented by the preserved delegated task/final-response records above alongside these direct pairs. `11-restore-motion.md` contains an exact agent task/final response covering architectural adaptation and performance optimization. Whether it satisfies the assignment's refactoring category remains a teacher/owner interpretation. A retrospective implementation log is not itself an AI exchange.
