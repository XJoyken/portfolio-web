import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createGraph } from '../src/scripts/motion/graph.js';
import { mountScene } from '../src/scripts/motion/scene.js';
import { createTopology } from '../src/scripts/motion/topology.js';

test('T12 seeded neural graph uses finite positions and sparse unique links', () => {
  const count = 180;
  const graph = createGraph(count);
  assert.deepEqual(graph, createGraph(count));
  assert.equal(graph.nodes.length, count);
  assert.ok(graph.nodes.every((node) => node.length === 3 && node.every(Number.isFinite)));
  assert.ok(graph.edges.length >= count && graph.edges.length < count * 3);
  assert.equal(new Set(graph.edges.map((pair) => pair.join(':'))).size, graph.edges.length);
  assert.ok(graph.edges.every(([first, second]) => first >= 0 && first < second && second < count));
});

test('T12 scroll morph has four distinct shapes with stable indexed connections', () => {
  const topology = createTopology();
  const { nodes, cloud, lattice, sheets, rail, anchors, connections } = topology;
  assert.deepEqual(topology, createTopology());
  assert.equal(nodes.length, 168);
  for (const shape of [cloud, lattice, sheets, rail]) {
    assert.equal(shape.length, nodes.length * 3);
    assert.ok(shape.every(Number.isFinite));
  }
  const xSpan = (shape) => {
    const x = shape.filter((_, index) => index % 3 === 0);
    return Math.max(...x) - Math.min(...x);
  };
  assert.ok(xSpan(rail) < xSpan(cloud) / 4);
  assert.notDeepEqual(lattice, sheets);
  assert.equal(anchors.filter(Boolean).length, 2);
  assert.ok(connections.every(({ a, b }) => a >= 0 && a < b && b < nodes.length));
  assert.equal(new Set(connections.map(({ a, b }) => `${a}:${b}`)).size, connections.length);
  assert.ok(connections.some(({ signal }) => signal));
});

test('T12 T13 actual scene mount keeps the static fallback on WebGL2 failure', (t) => {
  let reportIntersection;
  let disconnected = 0;
  const requests = [];
  const canvas = Object.assign(new EventTarget(), {
    hidden: true,
    getContext(type) { requests.push(type); return null; },
  });
  const toggle = Object.assign(new EventTarget(), { hidden: true });
  const field = Object.assign(new EventTarget(), { querySelector: () => canvas });
  const root = {
    dataset: {},
    querySelector: (selector) => selector === '.visual-field' ? field : toggle,
  };
  const globals = {
    document: Object.assign(new EventTarget(), { hidden: false }),
    matchMedia: () => Object.assign(new EventTarget(), { matches: false }),
    IntersectionObserver: class {
      constructor(callback) { reportIntersection = callback; }
      observe() {}
      disconnect() { disconnected++; }
    },
    ResizeObserver: class {
      observe() {}
      disconnect() { disconnected++; }
    },
  };
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { value, configurable: true });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else delete globalThis[key];
    });
  }
  const dispose = mountScene(root, { paused: false });
  assert.deepEqual(requests, []);
  reportIntersection([{ isIntersecting: true }]);
  assert.deepEqual(requests, ['webgl2']);
  assert.equal(root.dataset.scene, 'static');
  assert.equal(canvas.hidden, true);
  assert.equal(toggle.hidden, true);
  assert.equal(disconnected, 2);
  dispose();
  assert.equal(disconnected, 2);
});
