# Motion design

The [master brief](MASTER_BRIEF.md#5-motion-system) defines effects M-01–M-07. Start from fully styled static content and the original hero SVG. Attach animations only after the static build checks pass. The offline iteration used Canvas 2D and native Web Animations. The restored candidate adds a homepage-only Three.js WebGL2 scene and selected GSAP/ScrollTrigger reveals. The static path remains the baseline for accessibility, testing and rendering failure.

| Effect | Element and target behavior | Fallback and verification |
| --- | --- | --- |
| M-01 entrance | One short title reveal and a 12px entry for intro copy. Target 0.9s with small stagger and a gentle deceleration. | Base text is fully visible. Check normal, disabled JS and reduced motion. |
| M-02 neural scene | Seed one sparse cloud of points and line segments with subtle rotation and a fine-pointer response. Start at 150–300 nodes on desktop and fewer on mobile. | Static SVG remains usable during load, unavailable graphics support, context loss, reduced motion or script failure. Check the localized manual pause and resume controls when the scene is running. |
| M-03 education | Draw the thin timeline into view as the two entries approach the viewport. Reveal entries once, with 12–20px travel and ordinary page scrolling. | The complete timeline remains readable with scripts disabled. |
| M-04 section reveals | Run 0.5–0.7s reveals for selected headings or illustrations. Leave most body content static. | Verify that skipped and deep-linked sections remain immediately available. |
| M-05 project navigation | Native cross-document transition of about 0.45–0.65s when supported for a matching project hero. Use unique identifiers when navigation can pair the image and title. | Ordinary links and browser history work on unsupported browsers, reload and direct URL entry. Respect reduced motion. |
| M-06 hover and focus | Underline, arrow shift or restrained image scale in 0.15–0.25s with fine pointers. Give keyboard focus a persistent visible outline. | Links stay labeled and usable on touch, and focus indication works independently of animation. |
| M-07 menu and locale | Keep menu feedback short, around 0.2–0.3s when it can animate without hiding controls. Escape closes and restores focus. The locale changes through its own route. | Check exposed state and no-JS navigation. Focus follows ordinary document navigation between pages. |

## Scene lifecycle

The browser enhancement starts from a homepage scene wrapper and a motion preference allowing animation. It waits for visibility and a usable WebGL2 context before loading the Three.js renderer. The local SVG remains visible until the first successful draw. The renderer uses a seeded graph with about 180 desktop nodes or 85 compact nodes and sparse links. A pixel ratio cap of 1.5 and a lower draw rate on compact devices limit cost. The canvas is decorative, hidden from the accessibility tree, and does not intercept touch scrolling.

Frames are scheduled only while the scene is visible and motion is allowed. Offscreen suspension, a hidden document and manual pause cancel drawing. A change to reduced motion, context loss or teardown releases listeners, observers and graphics resources and restores the SVG. Same-document pause remains in memory. The browser's back/forward cache may remount an eligible scene while retaining the pause preference.

GSAP/ScrollTrigger mounts only after the homepage's motion entry loads. Its scoped teardown restores editorial content styles. No script is required for text, illustrations or ordinary links. Candidate verification should cover visible drawing, frame suspension, pause, reduced motion and forced context loss, together with layout and console checks. Keep browser-specific results in the [test plan](TEST_PLAN.md) and [traceability](TRACEABILITY.md). [Three.js renderer](https://threejs.org/docs/#WebGLRenderer) · [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)

The [storyboard](../references/storyboard.md) describes the intended visual rhythm.

## Native project transitions

The release includes an optional 0.55-second view transition for same-locale navigation between the project overview and a detail. It pairs title and art, clears transient attributes and skips the effect for reduced motion. Normal links handle direct access and unsupported browsers. The production event logic passed a synthetic check. A live Chromium probe measured a 0.55-second transition for both the project image and title. The browser matrix exercised reduced-motion navigation. [Chrome view transition guide](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document)
