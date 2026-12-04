import { createGraph, createRenderer } from './graph.js';

const getContext = (canvas) => {
  try {
    return canvas.getContext('2d');
  } catch {
    return null;
  }
};

export function mountNeural(root, preference) {
  const field = root?.querySelector('.visual-field');
  const canvas = field?.querySelector('canvas');
  const toggle = root?.querySelector('[data-motion-toggle]');
  if (!field || !canvas || !toggle || preference.reduced
    || typeof IntersectionObserver !== 'function' || typeof ResizeObserver !== 'function') return null;

  const context = getContext(canvas);
  if (!context) return null;

  const controller = new AbortController();
  const { signal } = controller;
  const listeners = { signal };
  const responsive = matchMedia('(max-width: 640px), (pointer: coarse)');
  let nodeCount = 0;
  let render;
  let frame = null;
  let onscreen = false;
  let painted = false;
  let lastTime = 0;
  let pitch = -0.12;
  let yaw = 0.2;
  let yawOffset = 0;
  let targetX = 0;
  let targetY = 0;

  function redraw() {
    if (signal.aborted || !onscreen || document.hidden) return;
    const { width, height } = field.getBoundingClientRect();
    if (width < 1 || height < 1) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const nextWidth = Math.max(1, Math.round(width * dpr));
    const nextHeight = Math.max(1, Math.round(height * dpr));
    const nextCount = responsive.matches ? 85 : 180;
    if (canvas.width !== nextWidth) canvas.width = nextWidth;
    if (canvas.height !== nextHeight) canvas.height = nextHeight;
    if (nodeCount !== nextCount) {
      render = createRenderer(context, createGraph(nextCount));
      nodeCount = nextCount;
    }
    try {
      render(yaw + yawOffset, pitch);
    } catch {
      dispose();
      return;
    }
    if (!painted) {
      painted = true;
      canvas.hidden = false;
      toggle.hidden = false;
    }
  }

  function animate(time) {
    frame = null;
    if (signal.aborted || !onscreen || preference.paused || document.hidden) return;
    const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
    lastTime = time;
    const easing = Math.min(1, elapsed / 450);
    pitch += (targetY - 0.12 - pitch) * easing;
    yawOffset += (targetX - yawOffset) * easing;
    yaw = (yaw + elapsed * 0.00013) % (2 * Math.PI);
    try {
      render(yaw + yawOffset, pitch);
    } catch {
      dispose();
      return;
    }
    frame = requestAnimationFrame(animate);
  }

  function sync() {
    if (signal.aborted) return;
    if (!painted) redraw();
    if (!painted || signal.aborted) return;
    const running = onscreen && !preference.paused && !document.hidden;
    root.dataset.scene = preference.paused ? 'paused' : running ? 'running' : 'suspended';
    toggle.textContent = preference.paused ? toggle.dataset.play : toggle.dataset.pause;
    if (running && frame === null) {
      lastTime = 0;
      frame = requestAnimationFrame(animate);
    } else if (!running && frame !== null) {
      cancelAnimationFrame(frame);
      frame = null;
    }
  }

  const intersection = new IntersectionObserver(([entry]) => {
    onscreen = entry.isIntersecting;
    if (painted) redraw();
    sync();
  });
  const resize = new ResizeObserver(() => {
    redraw();
    sync();
  });

  function dispose() {
    if (signal.aborted) return;
    controller.abort();
    intersection.disconnect();
    resize.disconnect();
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    canvas.hidden = true;
    toggle.hidden = true;
    canvas.width = 0;
    canvas.height = 0;
    render = undefined;
    root.dataset.scene = 'static';
  }

  toggle.addEventListener('click', () => {
    preference.paused = !preference.paused;
    sync();
  }, listeners);
  field.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    const rect = field.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.48;
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.32;
  }, { signal, passive: true });
  field.addEventListener('pointerleave', () => { targetX = 0; targetY = 0; }, listeners);
  responsive.addEventListener('change', redraw, listeners);
  document.addEventListener('visibilitychange', sync, listeners);
  canvas.addEventListener('contextlost', (event) => {
    event.preventDefault();
    dispose();
  }, listeners);
  intersection.observe(field);
  resize.observe(field);
  return dispose;
}
