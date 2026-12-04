import assert from 'node:assert/strict';
import { test } from 'node:test';
import { outputUrl } from './build-output.mjs';

function sceneFixture(t) {
  const callbacks = new Map();
  let frameId = 0;
  let draws = 0;
  const observed = {};
  const document = Object.assign(new EventTarget(), { hidden: false });
  const preference = { reduced: false, paused: false };
  const responsive = Object.assign(new EventTarget(), { matches: false });
  const field = Object.assign(new EventTarget(), {
    getBoundingClientRect: () => ({ left: 0, top: 0, width: 420, height: 360 }),
    querySelector: () => canvas,
  });
  const canvas = Object.assign(new EventTarget(), { hidden: true, width: 0, height: 0 });
  const toggle = Object.assign(new EventTarget(), {
    hidden: true,
    dataset: { play: 'play', pause: 'pause' },
  });
  const noop = () => {};
  const context = Object.fromEntries(
    ['arc', 'beginPath', 'ellipse', 'fill', 'fillRect', 'lineTo', 'moveTo', 'setTransform', 'stroke']
      .map((method) => [method, noop]),
  );
  context.canvas = canvas;
  context.createRadialGradient = () => ({ addColorStop: noop });
  context.clearRect = () => { draws += 1; };
  canvas.getContext = () => context;
  const root = { dataset: {}, querySelector: (selector) => selector === '.visual-field' ? field : toggle };

  function observer(name) {
    return class {
      constructor(callback) { this.callback = callback; }
      observe() { observed[name] = this; }
      disconnect() { delete observed[name]; }
    };
  }

  const globals = {
    document,
    window: { devicePixelRatio: 4 },
    IntersectionObserver: observer('intersection'),
    ResizeObserver: observer('resize'),
    matchMedia: () => responsive,
    requestAnimationFrame: (callback) => {
      callbacks.set(++frameId, callback);
      return frameId;
    },
    cancelAnimationFrame: (id) => { callbacks.delete(id); },
  };
  for (const [name, value] of Object.entries(globals)) {
    const descriptor = Object.getOwnPropertyDescriptor(globalThis, name);
    Object.defineProperty(globalThis, name, { configurable: true, writable: true, value });
    t.after(() => {
      if (descriptor) Object.defineProperty(globalThis, name, descriptor);
      else delete globalThis[name];
    });
  }

  return {
    root, canvas, toggle, document, preference, observed, callbacks,
    get draws() { return draws; },
    intersect(isIntersecting) {
      observed.intersection.callback([{ isIntersecting }]);
    },
    frame(time) {
      const [id, callback] = callbacks.entries().next().value;
      callbacks.delete(id);
      callback(time);
    },
  };
}

test('T12 T17 built motion lifecycle cancels scheduled frames when paused, offscreen or hidden (synthetic DOM)', async (t) => {
  const { mountNeural } = await import(new URL('assets/motion/neural.js', outputUrl));
  const scene = sceneFixture(t);
  const stop = mountNeural(scene.root, scene.preference);
  assert.equal(scene.callbacks.size, 0);
  assert.equal(scene.canvas.hidden, true);
  scene.intersect(true);
  assert.equal(scene.root.dataset.scene, 'running');
  assert.equal(scene.canvas.hidden, false);
  assert.equal(scene.toggle.hidden, false);
  assert.deepEqual([scene.canvas.width, scene.canvas.height], [630, 540], 'DPR capped at 1.5');
  assert.equal(scene.callbacks.size, 1);
  const start = scene.draws;
  scene.frame(16);
  assert.equal(scene.draws, start + 1);
  assert.equal(scene.callbacks.size, 1);
  scene.toggle.dispatchEvent(new Event('click'));
  assert.equal(scene.root.dataset.scene, 'paused');
  assert.equal(scene.toggle.textContent, 'play');
  assert.equal(scene.callbacks.size, 0);
  scene.toggle.dispatchEvent(new Event('click'));
  assert.equal(scene.root.dataset.scene, 'running');
  assert.equal(scene.toggle.textContent, 'pause');
  assert.equal(scene.callbacks.size, 1);

  scene.intersect(false);
  assert.equal(scene.root.dataset.scene, 'suspended');
  assert.equal(scene.callbacks.size, 0);
  scene.intersect(true);
  scene.document.hidden = true;
  scene.document.dispatchEvent(new Event('visibilitychange'));
  assert.equal(scene.root.dataset.scene, 'suspended');
  assert.equal(scene.callbacks.size, 0);
  scene.document.hidden = false;
  scene.document.dispatchEvent(new Event('visibilitychange'));
  assert.equal(scene.root.dataset.scene, 'running');
  assert.equal(scene.callbacks.size, 1);

  stop();
  assert.equal(scene.root.dataset.scene, 'static');
  assert.equal(scene.canvas.hidden, true);
  assert.equal(scene.toggle.hidden, true);
  assert.equal(scene.callbacks.size, 0);
  assert.deepEqual(scene.observed, {});
});

test('T12 T13 built motion falls back when requested or Canvas is unavailable (synthetic DOM)', async (t) => {
  const { mountNeural } = await import(new URL('assets/motion/neural.js', outputUrl));
  const scene = sceneFixture(t);
  scene.preference.reduced = true;
  scene.canvas.getContext = () => assert.fail('Reduced motion should return before requesting a rendering context');
  assert.equal(mountNeural(scene.root, scene.preference), null);
  scene.preference.reduced = false;
  scene.canvas.getContext = () => null;
  assert.equal(mountNeural(scene.root, scene.preference), null);
  scene.canvas.getContext = () => { throw Error('Context inaccessible'); };
  assert.equal(mountNeural(scene.root, scene.preference), null);
  assert.equal(scene.canvas.hidden, true);
  assert.equal(scene.toggle.hidden, true);
  assert.equal(scene.callbacks.size, 0);
  assert.deepEqual(scene.observed, {});
});
