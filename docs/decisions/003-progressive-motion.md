# ADR 003 · Progressive motion

Status: accepted after the static MVP. Candidate browser results belong in the test evidence.

Original static SVG provides the decorative hero and project imagery. The offline iteration used Canvas 2D and native Web Animations while the package registry was unavailable. After access returned, the candidate adopted a single homepage-only Three.js WebGL2 scene and selected GSAP/ScrollTrigger reveals. Browser scripts remain enhancements. Reduced-motion preferences and a failed graphics context retain the SVG, and users can pause a running scene.

A broader WebGL experience could coordinate more visuals and would increase device load and the lifecycle burden for static content. The selected scope keeps graphics out of detail and privacy pages, loads the renderer when needed, suspends drawing offscreen and keeps navigation on standard links. Enhanced motion and fallback behavior were subsequently checked on the candidate within the recorded local and production scopes; the InfinityFree no-JavaScript challenge remains a hosted limitation. References: `docs/MOTION_DESIGN.md`, [Three.js documentation](https://threejs.org/docs/), and [GSAP ScrollTrigger documentation](https://gsap.com/docs/v3/Plugins/ScrollTrigger/).
