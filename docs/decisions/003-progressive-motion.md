# ADR 003 · Progressive motion

Status: accepted for local implementation after the static MVP is verified.

Use original static SVG as the baseline for the decorative hero and project imagery. Enhance the hero with a single Canvas 2D scene, projecting a sparse 3D point set. Use Web Animations and IntersectionObserver for selected editorial transitions. Registry DNS prevents installation of the proposed Three.js and GSAP stack in this session, so those alternatives remain unverified. Respect the visitor's motion preference and support manual pause where ongoing motion runs.

A full WebGL experience could coordinate more visuals, but would increase device load and broaden lifecycle risk to otherwise static content. Progressive motion adds client code and requires both enhanced and fallback verification. Keep it isolated to its intended elements and preserve ordinary navigation. If an effect prevents the main content or controls from working, keep the static path and fix or omit that effect before local release.
