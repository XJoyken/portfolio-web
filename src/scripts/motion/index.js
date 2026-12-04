import { mountScene } from './scene.js';

export function initMotion() {
  const root = document.querySelector('[data-neural]');
  if (!root) return;

  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 640px), (pointer: coarse)');
  const preference = { paused: false };
  const controller = new AbortController();
  const { signal } = controller;
  const revealed = new WeakSet();
  let hasEntered = false;
  let pageActive = true;
  let generation = 0;
  let stopScene;
  let stopReveals;
  let stopDeferred;

  function suspend() {
    generation += 1;
    stopDeferred?.();
    stopScene?.();
    stopReveals?.();
    stopDeferred = undefined;
    stopScene = undefined;
    stopReveals = undefined;
    root.dataset.scene = 'static';
  }

  function start() {
    const entrance = !hasEntered;
    hasEntered = true;
    if (media.matches || !pageActive) return;
    const mountGeneration = generation;

    const startEditorial = (showEntrance) => {
      import('./gsap-reveals.js').then(({ mountEditorialMotion }) => {
        if (mountGeneration === generation) stopReveals = mountEditorialMotion({ entrance: showEntrance, revealed });
      }).catch(() => { /* The rendered editorial content remains visible. */ });
    };
    if (!compact.matches) {
      stopScene = mountScene(root, preference);
      startEditorial(entrance);
      return;
    }
    if (window.scrollY > 32) {
      startEditorial(false);
      return;
    }

    const deferred = new AbortController();
    stopDeferred = () => deferred.abort();
    const onNearContent = () => {
      deferred.abort();
      startEditorial(false);
    };
    window.addEventListener('scroll', () => {
      if (window.scrollY > 32) onNearContent();
    }, { signal: deferred.signal, passive: true });
    window.addEventListener('keydown', (event) => {
      if (['ArrowDown', 'PageDown', 'End', ' '].includes(event.key)) onNearContent();
    }, { signal: deferred.signal });
  }

  function dispose() {
    suspend();
    controller.abort();
  }

  root.dataset.scene = 'static';
  media.addEventListener('change', () => {
    suspend();
    start();
  }, { signal });
  compact.addEventListener('change', () => {
    suspend();
    start();
  }, { signal });
  window.addEventListener('pagehide', (event) => {
    pageActive = false;
    if (event.persisted) suspend();
    else dispose();
  }, { signal });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      pageActive = true;
      start();
    }
  }, { signal });

  start();
  return dispose;
}
