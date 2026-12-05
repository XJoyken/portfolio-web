---
name: portfolio-motion
description: Implement or maintain portfolio motion, deterministic network morphing, scroll choreography, fallbacks and graphics lifecycle.
---

Use `docs/MASTER_BRIEF.md`, `CODEX_MOTION_OVERHAUL.md` and `docs/MOTION_DESIGN.md`.

Start with visible server-rendered content and the procedural SVG. Check reduced motion before importing animation modules. Keep desktop morph states deterministic, use stable particle identifiers and upload fixed coordinate buffers once. Use sparse reusable line geometry and a shared reversible ScrollTrigger timeline. Keep interpolation and pointer damping independent. Reserve layout reads for initialization, refresh, resize and pointer events.

Mount one renderer only when the graphic intersects the viewport. Stop draw requests on manual pause, page hide and offscreen. Release observers, tweens, geometry, materials and context when disposals occur. An unavailable or lost WebGL context must restore the local SVG and remove the desktop sticky treatment. Confirm a restored document mounts at most one scene and keeps the intended pause state. Keep the compact scroll effect free of WebGL imports.

Test forward and reverse geometry, pointer leave, pause and resume, resize, visibility, navigation and reduced motion on the production preview. Use the visual-review skill for critique and evidence.
