# Motion design

The opening network activates and gathers into one neuron. The neuron travels into the Education timeline and continues along the shared signal path to Contact. The primary canvas and project covers carry the largest changes. English, Russian and Kazakh share the same section structure, controls and system type. [Overhaul brief](../CODEX_MOTION_OVERHAUL.md) · [Reference study](MOTION_REFERENCES.md)

| Opening progress | Artwork and reading order |
| --- | --- |
| 0–15% | The original cloud gently rotates beside the full name and introduction and responds to the pointer. |
| 15–35% | The cloud moves through the oblique lattice and sheets as light sweeps along selected edges. |
| 35–55% | Particles and connections gather toward one selected neuron in staggered groups. |
| 55–75% | The Three.js point and SVG head briefly overlap at the same projected coordinates. The single head leaves a short trace toward Education. |
| 75–100% | The head lights both Education markers. The temporary connection fades as the existing path takes over. Reverse scrolling runs through the same states. |

## Motion across sections

| Effect | Implementation | Fallback |
| --- | --- | --- |
| M-01 introduction | Keep the opening copy visible at rest. Move the copy slightly upward during activation. | Render all text in full from HTML. |
| M-02 network | Interpolate the three original forms and one shared output in the vertex shader. A native sticky desktop scene and a GSAP ScrollTrigger scrub stage the opening without consuming input. Fine-pointer input damps independently of scroll. | Show the matching local SVG for unavailable graphics, reduced motion and disabled scripts. Compact devices reveal a procedural SVG field after scrolling and never request WebGL. |
| M-03 education | Measure the Hero outlet and actual Education markers on refresh. Use one SVG head for the temporary connection and the existing page-wide route. | Show the complete static rail and both entries. |
| M-04 sections and projects | Sweep the Subjects grid with a common leading rule. Use opposed diagonal masks and artwork crop changes for the two featured project panels in ordinary vertical flow. Keep focusable targets in the source order. | Show all content and images. Focus releases the active project mask. |
| M-05 project navigation | Share the visible artwork snapshot between overview and detail on supporting engines. Keep the masthead anchored while the selected artwork expands and the incoming title resolves. | Use the lighter directional entry mask when the browser cannot run cross-document transitions. Direct URLs, reloads and modified clicks remain browser-native. |
| M-06 controls | Use short arrow motion, underlines and color feedback on fine pointers. | Expose visible focus and usable targets without animation. |
| M-07 menu and locale | Unfold the disclosure diagonally and stage its link rows. Keep equivalent detail routes and carry the current home section to the selected locale. Use a short locale crossfade. | Preserve HTML disclosure and language links, with Escape, focus restoration and reduced-motion behavior. |

## Lifecycle and performance

The homepage enhancement waits for a visible graphics field and a usable WebGL2 context. It uses one renderer and three fixed position buffers with 168 corresponding nodes. Rendering uses a points draw and a sparse line draw. The stylesheet keeps the animated field sticky only after the renderer succeeds. Observe the field for visibility and resize, cap the device-pixel ratio, and stop frame requests after extraction, while paused, when offscreen or when the document is hidden. Context loss and teardown restore the SVG and release both renderer and timeline resources. BFCache restoration remounts conditionally.

Compact and touch layouts fetch local static artwork before any animation script. The first scroll enables a short SVG convergence and feeds the same signal path without WebGL or a sticky scene. On the homepage, native CSS smooths anchor navigation when reduced motion is off. Motion is scoped and reverts when the environment stops qualifying. No scripts, fonts or art are requested from remote hosts. [Architecture](ARCHITECTURE.md) · [Verification](TEST_PLAN.md)
