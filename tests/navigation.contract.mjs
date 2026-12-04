import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { runInNewContext } from 'node:vm';
import { test } from 'node:test';
import { outputUrl } from './build-output.mjs';

const asset = (name) => readFile(new URL(`assets/${name}`, outputUrl), 'utf-8');

test('T08 built disclosure restores focus on Escape and closes when focus leaves', async () => {
  const handlers = {};
  let returned = 0;
  const summary = { focus: () => { returned++; } };
  const link = {};
  const menu = {
    open: true,
    addEventListener: (event, callback) => { handlers[event] = callback; },
    querySelector: () => summary,
    querySelectorAll: () => [],
    contains: (element) => element === summary || element === link,
  };
  runInNewContext(await asset('site.js'), {
    document: {
      documentElement: { dataset: { page: 'project' } },
      querySelector: () => menu,
      addEventListener: (event, callback) => { handlers[event] = callback; },
    },
  });
  handlers.focusout({ relatedTarget: link });
  handlers.focusout({ relatedTarget: null });
  assert.equal(menu.open, true);
  handlers.keydown({ key: 'Escape' });
  assert.equal(menu.open, false);
  assert.equal(returned, 1);
  menu.open = true;
  handlers.focusout({ relatedTarget: {} });
  assert.equal(menu.open, false);
  assert.equal(returned, 1);
  menu.open = true;
  handlers.pointerdown({ target: link });
  assert.equal(menu.open, true);
  handlers.pointerdown({ target: {} });
  assert.equal(menu.open, false);
});

test('T12 built project transition pairs only equivalent overview and detail and clears markers', async () => {
  const handlers = {};
  const markers = new Set();
  const card = {
    setAttribute: (name) => markers.add(name),
    removeAttribute: (name) => markers.delete(name),
  };
  let reduced = false;
  let skipped = 0;
  const window = {
    navigation: {},
    addEventListener: (name, callback) => { handlers[name] = callback; },
  };
  runInNewContext(await asset('project-transition.js'), {
    window, URL,
    matchMedia: () => ({ matches: reduced }),
    document: {
      querySelector: (selector) => {
        assert.equal(selector, '[data-project="nir"]');
        return card;
      },
    },
  });
  const source = { url: 'https://portfolio.example.test/ru/#projects' };
  const destination = { url: 'https://portfolio.example.test/ru/projects/nir/' };
  const viewTransition = { finished: Promise.resolve(), skipTransition: () => { skipped++; } };
  handlers.pageswap({ viewTransition, activation: { from: source, entry: destination } });
  assert.equal(markers.has('data-project-transition'), true);
  await viewTransition.finished;
  assert.equal(markers.size, 0);
  window.navigation.activation = { from: destination, entry: source };
  handlers.pagereveal({ viewTransition });
  assert.equal(markers.has('data-project-transition'), true);
  await viewTransition.finished;
  reduced = true;
  handlers.pagereveal({ viewTransition });
  assert.equal(skipped, 1);
  assert.equal(markers.size, 0);
  reduced = false;
  handlers.pageswap({ viewTransition, activation: { from: { url: 'https://portfolio.example.test/kk/' }, entry: destination } });
  assert.equal(skipped, 2);
});
