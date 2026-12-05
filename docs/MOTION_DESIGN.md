# Motion design

The portfolio moves from a scattered network into an ordered structure, then into visible connections with the Education timeline. The primary canvas and project covers carry the largest changes. English, Russian and Kazakh share the same section structure, controls and system type. [Overhaul brief](../CODEX_MOTION_OVERHAUL.md) · [Reference study](MOTION_REFERENCES.md)

| Opening progress | Artwork and reading order |
| --- | --- |
| 0% | A diagonal network cloud balances the large name and complete introduction. |
| 25% | The field flattens into an oblique lattice. The introduction remains in document flow. |
| 50% | The lattice begins separating into sheets. A small light signal crosses selected edges. |
| 75% | The separated planes converge into a narrow column as the Education text enters. |
| 100% | The two brightest nodes align with the two Education markers. The sticky visual leaves with the wrapper. Native backward scrolling reverses the sequence. |

## Motion across sections

| Effect | Implementation | Fallback |
| --- | --- | --- |
| M-01 entrance | Temporarily split the name into visual lines and use a short staggered mask. Unmask the introduction as a second beat. Revert the generated lines on completion. | Render all text in full from HTML. Skip entrance for compact, reduced motion and deep links. |
| M-02 network | Interpolate four original point targets and their sparse edge roles in the vertex shader. The desktop wrapper uses native CSS sticky and a GSAP ScrollTrigger scrub. Fine-pointer input damps independently of scroll. | Show the matching local SVG for unavailable graphics, reduced motion and disabled scripts. Compact devices reveal a procedural SVG field after scrolling and never request WebGL. |
| M-03 education | Draw a normalized SVG path between the actual entry markers and bring the two entries into alignment. | Show the complete static rail and both entries. |
| M-04 sections and projects | Sweep the Subjects grid with a common leading rule. Use opposed diagonal masks and artwork crop changes for the two featured project panels in ordinary vertical flow. Keep focusable targets in the source order. | Show all content and images. Focus releases the active project mask. |
| M-05 project navigation | Share the visible artwork snapshot between overview and detail on supporting engines. Keep the masthead anchored while the selected artwork expands and the incoming title resolves. | Use the lighter directional entry mask when the browser cannot run cross-document transitions. Direct URLs, reloads and modified clicks remain browser-native. |
| M-06 controls | Use short arrow motion, underlines and color feedback on fine pointers. | Expose visible focus and usable targets without animation. |
| M-07 menu and locale | Unfold the disclosure diagonally and stage its link rows. Keep equivalent detail routes and carry the current home section to the selected locale. Use a short locale crossfade. | Preserve HTML disclosure and language links, with Escape, focus restoration and reduced-motion behavior. |

## Lifecycle and performance

The homepage enhancement waits for a visible graphics field and a usable WebGL2 context. It uses one renderer and four fixed position buffers with 168 corresponding nodes. Rendering uses a points draw and a sparse line draw. The stylesheet keeps the animated field sticky only after the renderer succeeds. Observe the field for visibility and resize, cap the device-pixel ratio, and stop frame requests when the scene pauses, is offscreen, or the document is hidden. Context loss and teardown restore the SVG and release both renderer and timeline resources. BFCache restoration remounts conditionally.

Compact and touch layouts fetch local static artwork before any animation script. The first scroll enables an SVG mask and a drawn signal without WebGL. Motion is scoped and reverts when the environment stops qualifying. No scripts, fonts or art are requested from remote hosts. [Architecture](ARCHITECTURE.md) · [Verification](TEST_PLAN.md)
