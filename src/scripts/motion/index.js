import { mountScene } from './scene.js';
import { mountSignal } from './signal.js';

export function initMotion() {
  const opening = document.querySelector('[data-opening]');
  const root = opening?.querySelector('[data-neural]');
  if (!root) return;

  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 760px), (pointer: coarse)');
  const preference = { paused: false };
  const controller = new AbortController();
  const { signal } = controller;
  let hasEntered = false;
  let pageActive = true;
  let generation = 0;
  let stopScene;
  let stopOpening;
  let resumeOpening;
  let stopReveals;
  let stopDeferred;

  function suspend() {
    generation += 1;
    stopDeferred?.();
    stopScene?.();
    stopOpening?.();
    stopReveals?.();
    stopDeferred = undefined;
    stopScene = undefined;
    stopReveals = undefined;
    stopOpening = undefined;
    resumeOpening = undefined;
    root.dataset.scene = 'static';
  }

  function start() {
    const entrance = !hasEntered;
    hasEntered = true;
    if (!pageActive) return;
    if (media.matches) {
      stopReveals = mountSignal();
      return;
    }
    const mountGeneration = generation;

    const startEditorial = (showEntrance) => {
      import('./gsap-reveals.js').then(({ mountEditorialMotion }) => {
        if (mountGeneration === generation) stopReveals = mountEditorialMotion({ entrance: showEntrance });
      }).catch(() => { /* The rendered editorial content remains visible. */ });
    };
    if (!compact.matches) {
      let sceneReady = false;
      stopScene = mountScene(root, preference, {
        onReady(render) {
          sceneReady = true;
          import('./opening.js').then(({ mountDesktopOpening }) => {
            if (mountGeneration !== generation || !sceneReady) return;
            const sceneScroll = mountDesktopOpening(opening, render, preference);
            stopOpening = sceneScroll.dispose;
            resumeOpening = sceneScroll.submit;
          }).catch(() => { /* The rendered art remains available. */ });
        },
        onDispose() {
          sceneReady = false;
          stopOpening?.();
          stopOpening = undefined;
          resumeOpening = undefined;
        },
        onResume() {
          resumeOpening?.();
        },
      });
      startEditorial(entrance);
      return;
    }
    const startMobile = () => {
      startEditorial(false);
      import('./opening.js').then(({ mountMobileOpening }) => {
        if (mountGeneration === generation) stopOpening = mountMobileOpening(opening);
      }).catch(() => { /* The rendered SVG remains available. */ });
    };
    if (window.scrollY > 32) {
      startMobile();
      return;
    }

    const deferred = new AbortController();
    stopDeferred = () => deferred.abort();
    const onNearContent = () => {
      deferred.abort();
      startMobile();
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
