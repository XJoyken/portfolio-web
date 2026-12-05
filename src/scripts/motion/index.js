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
  const connection = {};
  let pageActive = true;
  let generation = 0;
  let stopScene;
  let stopOpening;
  let resumeOpening;
  let stopReveals;
  let stopDeferred;

  function afterAnchor(mount) {
    const html = document.documentElement;
    if (!html.hasAttribute('data-smooth-anchor')) {
      mount();
      return;
    }
    // A refresh or a taller Hero can interrupt a native fragment scroll
    // if the animation modules happen to finish loading during the click.
    const observer = new MutationObserver(() => {
      if (html.hasAttribute('data-smooth-anchor')) return;
      observer.disconnect();
      mount();
    });
    observer.observe(html, { attributeFilter: ['data-smooth-anchor'] });
    signal.addEventListener('abort', () => observer.disconnect(), { once: true });
  }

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
    if (!pageActive) return;
    if (media.matches) {
      stopReveals = mountSignal();
      return;
    }
    const mountGeneration = generation;

    const startEditorial = () => {
      import('./gsap-reveals.js').then(({ mountEditorialMotion }) => {
        afterAnchor(() => {
          if (mountGeneration === generation) stopReveals = mountEditorialMotion(connection);
        });
      }).catch(() => { /* The rendered editorial content remains visible. */ });
    };
    if (!compact.matches) {
      let sceneReady = false;
      stopScene = mountScene(root, preference, {
        onReady(render) {
          sceneReady = true;
          import('./opening.js').then(({ mountOpening }) => {
            afterAnchor(() => {
              if (mountGeneration !== generation || !sceneReady) return;
              const activate = () => {
                const sceneScroll = mountOpening(opening, connection, { render, preference });
                stopOpening = sceneScroll.dispose;
                resumeOpening = sceneScroll.syncPause;
              };
              if (location.hash && scrollY > innerHeight * .3) {
                const deferred = new AbortController();
                stopDeferred = () => deferred.abort();
                window.addEventListener('scroll', () => {
                  if (scrollY > innerHeight * .3) return;
                  deferred.abort();
                  activate();
                }, { signal: deferred.signal, passive: true });
              } else {
                activate();
              }
            });
          }).catch(() => { /* The rendered art remains available. */ });
        },
        onDispose() {
          sceneReady = false;
          stopDeferred?.();
          stopOpening?.();
          stopOpening = undefined;
          resumeOpening = undefined;
        },
        onPauseChange() {
          resumeOpening?.();
        },
      });
      startEditorial();
      return;
    }
    const startMobile = () => {
      startEditorial();
      import('./opening.js').then(({ mountOpening }) => {
        afterAnchor(() => {
          if (mountGeneration === generation) stopOpening = mountOpening(opening, connection).dispose;
        });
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
