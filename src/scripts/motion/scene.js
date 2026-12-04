const usedCanvases = new WeakSet();

const contextOptions = {
  alpha: true,
  antialias: true,
  depth: false,
  powerPreference: 'low-power',
};

export function mountScene(root, preference) {
  const field = root.querySelector('.visual-field');
  const initialCanvas = field?.querySelector('canvas');
  const toggle = root.querySelector('[data-motion-toggle]');
  if (!initialCanvas || !toggle || typeof IntersectionObserver !== 'function'
    || typeof ResizeObserver !== 'function') return;

  const controller = new AbortController();
  const { signal } = controller;
  const listener = { signal };
  let canvas = initialCanvas;
  let context;
  let scene;
  let visible = false;
  let loading = false;
  let painted = false;
  let frame = null;
  let lastTime = null;
  let angle = 0.2;
  let sway = 0;
  let pitch = -0.12;
  let targetX = 0;
  let targetY = 0;
  let size;

  async function start() {
    loading = true;
    try {
      if (usedCanvases.has(canvas)) {
        // A deliberately released WebGL context cannot be reacquired reliably on the same element.
        const replacement = canvas.cloneNode();
        canvas.replaceWith(replacement);
        canvas = replacement;
      }
      usedCanvases.add(canvas);
      context = canvas.getContext('webgl2', contextOptions);
      if (!context || context.isContextLost()) {
        dispose();
        return;
      }
      canvas.addEventListener('webglcontextlost', dispose, listener);
      const { createWebGL } = await import('./webgl.js');
      if (signal.aborted) return;
      scene = createWebGL(canvas, context);
      sync();
    } catch {
      dispose();
    }
  }

  function resize() {
    const { width, height } = field.getBoundingClientRect();
    if (width < 1 || height < 1) return false;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    if (size?.width === width && size.height === height && size.ratio === ratio) return false;
    scene.resize(width, height, ratio);
    size = { width, height, ratio };
    return true;
  }

  function draw() {
    scene.draw(angle + sway, pitch);
    if (!painted) {
      painted = true;
      canvas.hidden = false;
      toggle.hidden = false;
    }
  }

  function tick(time) {
    frame = null;
    if (signal.aborted || !visible || document.hidden || preference.paused) return;
    const elapsed = lastTime === null ? 16 : time - lastTime;
    if (lastTime === null || elapsed >= 14) {
      lastTime = time;
      const delta = Math.min(elapsed, 50);
      const smoothing = Math.min(1, delta / 450);
      angle = (angle + delta * 0.00013) % (Math.PI * 2);
      sway += (targetX - sway) * smoothing;
      pitch += (targetY - 0.12 - pitch) * smoothing;
      try {
        draw();
      } catch {
        dispose();
        return;
      }
    }
    frame = requestAnimationFrame(tick);
  }

  function stopFrames() {
    if (frame !== null) cancelAnimationFrame(frame);
    frame = null;
    lastTime = null;
  }

  function sync() {
    if (signal.aborted) return;
    const onscreen = visible && !document.hidden;
    if (onscreen && !loading) void start();
    if (scene && onscreen) {
      try {
        const resized = resize();
        if (size && (resized || !painted)) draw();
      } catch {
        dispose();
        return;
      }
    }
    if (!painted) return;
    const running = onscreen && !preference.paused;
    root.dataset.scene = preference.paused ? 'paused' : running ? 'running' : 'suspended';
    toggle.textContent = preference.paused ? toggle.dataset.play : toggle.dataset.pause;
    if (running) {
      if (frame === null) frame = requestAnimationFrame(tick);
    } else {
      stopFrames();
    }
  }

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }, { threshold: 0.02 });
  const resizer = new ResizeObserver(sync);

  function dispose() {
    if (signal.aborted) return;
    controller.abort();
    intersection.disconnect();
    resizer.disconnect();
    stopFrames();
    root.dataset.scene = 'static';
    canvas.hidden = true;
    toggle.hidden = true;
    const activeScene = scene;
    const activeContext = context;
    scene = undefined;
    context = undefined;
    try {
      activeScene?.dispose();
    } finally {
      if (activeContext && !activeContext.isContextLost()) {
        activeContext.getExtension('WEBGL_lose_context')?.loseContext();
      }
    }
  }

  toggle.addEventListener('click', () => {
    preference.paused = !preference.paused;
    sync();
  }, listener);
  field.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
    const rect = field.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.48;
    targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.32;
  }, { signal, passive: true });
  field.addEventListener('pointerleave', () => {
    targetX = 0;
    targetY = 0;
  }, listener);
  canvas.hidden = true;
  document.addEventListener('visibilitychange', sync, listener);
  intersection.observe(field);
  resizer.observe(field);
  return dispose;
}
