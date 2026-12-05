// Smooth physical mouse-wheel steps while leaving trackpad momentum to the browser.
export function initSmoothWheel() {
  if (typeof window === 'undefined' || typeof matchMedia !== 'function') return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;
  let lastTime = 0;
  let target = 0;
  let lastPosition = 0;

  function stop() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
  }

  function tick(time) {
    if (Math.abs(window.scrollY - lastPosition) > 3) {
      stop();
      return;
    }
    const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
    lastTime = time;
    const maximum = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    target = Math.max(0, Math.min(maximum, target));
    const remaining = target - window.scrollY;
    const next = Math.abs(remaining) <= 12
      ? target
      : window.scrollY + remaining * (1 - Math.exp(-elapsed / 145));
    window.scrollTo({ top: next, behavior: 'instant' });
    lastPosition = window.scrollY;
    if (Math.abs(target - lastPosition) < 1) stop();
    else frame = requestAnimationFrame(tick);
  }

  window.addEventListener('wheel', (event) => {
    if (event.defaultPrevented || !event.cancelable || reduced.matches || event.ctrlKey ||
        event.metaKey || event.shiftKey || event.altKey || Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

    // Small and fractional pixel deltas are usually emitted by a trackpad.
    if (event.deltaMode === 0 && (Math.abs(event.deltaY) < 40 || !Number.isInteger(event.deltaY))) {
      stop();
      return;
    }
    for (let element = event.target; element instanceof Element && element !== document.body; element = element.parentElement) {
      const overflow = getComputedStyle(element).overflowY;
      if (/(auto|scroll)/.test(overflow) && element.scrollHeight > element.clientHeight + 1) {
        stop();
        return;
      }
    }

    event.preventDefault();
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? innerHeight : 1);
    if (!frame) {
      target = window.scrollY;
      lastPosition = window.scrollY;
    } else if (Math.sign(delta) !== Math.sign(target - window.scrollY)) {
      target = window.scrollY;
    }
    target += delta;
    if (!frame) frame = requestAnimationFrame(tick);
  }, { passive: false });

  for (const event of ['keydown', 'pointerdown', 'touchstart', 'pagehide']) {
    window.addEventListener(event, stop, { passive: true });
  }
  reduced.addEventListener('change', stop);
}
