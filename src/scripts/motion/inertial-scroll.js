import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const desktopMotion = matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)');
let lenis;

function tick(time) {
  lenis?.raf(time * 1000);
}

function interrupt() {
  if (lenis?.isScrolling === 'smooth') lenis.reset();
}

function reconcile() {
  if (lenis || !desktopMotion.matches) return;
  lenis = new Lenis({
    lerp: .085,
    smoothWheel: true,
    syncTouch: false,
    wheelMultiplier: 1,
    autoRaf: false,
    allowNestedScroll: true,
    virtualScroll({ deltaX, deltaY, event }) {
      if (event.type !== 'wheel') return;
      if (event.defaultPrevented || event.ctrlKey || event.metaKey ||
          event.altKey || event.shiftKey || Math.abs(deltaX) > Math.abs(deltaY)) return false;
      if (deltaY * (lenis.targetScroll - lenis.actualScroll) < 0) interrupt();
    },
  });
  lenis.on('scroll', () => ScrollTrigger.update());
  gsap.ticker.lagSmoothing(0);
  gsap.ticker.add(tick);
}

function dispose() {
  if (!lenis) return;
  gsap.ticker.remove(tick);
  gsap.ticker.lagSmoothing(500, 33);
  lenis.destroy();
  lenis = undefined;
}

export function initInertialScroll() {
  desktopMotion.addEventListener('change', () => {
    if (desktopMotion.matches) reconcile();
    else dispose();
  });
  window.addEventListener('pagehide', dispose);
  window.addEventListener('pageshow', reconcile);
  // Let native anchors, keyboard navigation and scrollbar dragging take over.
  for (const event of ['keydown', 'pointerdown', 'click', 'popstate']) {
    window.addEventListener(event, interrupt, { capture: true, passive: true });
  }
  reconcile();
}
