# Motion design

The [master brief](MASTER_BRIEF.md#5-motion-system) defines effects M-01–M-07. Start from fully styled static content and the original hero SVG. Attach animations only after the static build checks pass. Use native Canvas 2D with 3D projection, Web Animations and IntersectionObserver for the offline implementation. The original Three.js and GSAP stack remains an unverified option for an environment that can install and test it.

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

The browser enhancement should initialize only in the presence of a homepage scene wrapper, a usable Canvas 2D context and a motion preference allowing animation. Defer the graphics module behind enhancement checks where feasible. Resolve fallback and first paint before replacing its visual presence. Project a seeded point set and sparse connection indices into the canvas. Cap device pixel ratio at approximately 1.5 as a starting budget. Keep graphics decorative, with a canvas hidden from the accessibility tree and no pointer interception over links or text.

Schedule the animation frame only while the scene is onscreen, the document is visible and the visitor has allowed motion. Touch interaction preserves scrolling. A preference change or context loss returns to a usable static state. On teardown, remove observers and listeners, cancel pending animation frames, release the drawing context and scene references where appropriate, and restore the fallback. Verify browser back/forward cache behavior separately from full reloads. In-memory pause applies to the current page.

Run the production build and use browser tests or a performance trace to exercise offscreen, hidden document, reduced motion, graphics initialization failure and user pause. Canvas 2D works independently of WebGL, so test unsupported WebGL separately from an unavailable Canvas 2D context. Capture results and report any part of the lifecycle that could not be measured. The [storyboard](../references/storyboard.md) describes the intended visual rhythm.

## Native project transitions

The release includes an optional 0.55-second view transition for same-locale navigation between the project overview and a detail. It pairs title and art, clears transient attributes and skips the effect for reduced motion. Normal links handle direct access and unsupported browsers. The production event logic passed a synthetic check. Visual transition playback remains pending browser access. [Chrome view transition guide](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document)
