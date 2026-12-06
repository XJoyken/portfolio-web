const usedCanvases = new WeakSet();

const contextOptions = {
  alpha: true,
  antialias: true,
  depth: false,
  powerPreference: 'low-power',
};

export function mountScene(root, preference, { onReady, onDispose } = {}) {
  const field = root.querySelector('.visual-field');
  const initialCanvas = field?.querySelector('canvas');
  const toggle = document.querySelector?.('[data-motion-toggle]') ?? root.querySelector('[data-motion-toggle]');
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
  let progress = 0;
  let output;
  let elapsed = 0;
  let pointerX = 0;
  let pointerY = 0;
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
    scene.draw(progress, elapsed, pointerX, pointerY, output);
    if (!painted) {
      painted = true;
      canvas.hidden = false;
      toggle.hidden = false;
      onReady?.(setProgress);
    }
  }

  function tick(time) {
    frame = null;
    if (signal.aborted || !visible || document.hidden || preference.paused) return;
    const delta = lastTime === null ? 16 : Math.min(time - lastTime, 50);
    lastTime = time;
    elapsed += delta;
    const smoothing = 1 - Math.exp(-delta / 230);
    pointerX += (targetX - pointerX) * smoothing;
    pointerY += (targetY - pointerY) * smoothing;
    try {
      draw();
    } catch {
      dispose();
      return;
    }
    if (progress < 0.61) schedule();
  }

  function schedule() {
    if (scene && frame === null && visible && !document.hidden && !preference.paused) {
      frame = requestAnimationFrame(tick);
    }
  }

  function setProgress(value, outlet) {
    const canvasActive = progress < .61 || value < .61;
    progress = value;
    output = outlet;
    if (canvasActive && preference.paused && visible && !document.hidden) draw();
    else if (canvasActive) schedule();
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
    const label = preference.paused ? toggle.dataset.play : toggle.dataset.pause;
    toggle.setAttribute('aria-label', label);
    toggle.querySelector('.motion-tooltip').textContent = label;
    toggle.toggleAttribute('data-paused', preference.paused);
    if (running) {
      schedule();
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
    onDispose?.();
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
    if (preference.paused || progress >= .61 || (event.pointerType !== 'mouse' && event.pointerType !== 'pen')) return;
    const rect = field.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    targetX = Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1));
    targetY = Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1));
    schedule();
  }, { signal, passive: true });
  field.addEventListener('pointerleave', () => {
    if (preference.paused) return;
    targetX = 0;
    targetY = 0;
    if (progress < .61) schedule();
  }, listener);
  canvas.hidden = true;
  document.addEventListener('visibilitychange', sync, listener);
  intersection.observe(field);
  resizer.observe(field);
  return dispose;
}
