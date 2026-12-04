import { mountNeural } from './neural.js';
import { mountReveals } from './reveals.js';

export function initMotion() {
  const root = document.querySelector('[data-neural]');
  if (!root) return;
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const preference = { reduced: media.matches, paused: false };
  const controller = new AbortController();
  const { signal } = controller;
  let hasEntered = false;
  let stopScene;
  let stopReveals;

  function suspend() {
    stopScene?.();
    stopReveals?.();
    stopScene = undefined;
    stopReveals = undefined;
    root.dataset.scene = 'static';
  }

  function start() {
    if (preference.reduced) {
      root.dataset.scene = 'static';
    } else {
      stopScene = mountNeural(root, preference);
      if (!stopScene) root.dataset.scene = 'static';
      stopReveals = mountReveals({ entrance: !hasEntered });
    }
    hasEntered = true;
  }

  function dispose() {
    suspend();
    controller.abort();
  }

  media.addEventListener('change', () => {
    preference.reduced = media.matches;
    suspend();
    start();
  }, { signal });
  window.addEventListener('pagehide', (event) => {
    if (event.persisted) suspend();
    else dispose();
  }, { signal });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) start();
  }, { signal });

  start();
  return dispose;
}
