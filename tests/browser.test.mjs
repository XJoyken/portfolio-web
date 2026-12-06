import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { locales, content, projects } from '../src/content/index.ts';
import { entries, href } from '../src/i18n/routes.ts';
import { previewResponse } from './preview-fixture.mjs';

const origin = 'https://portfolio.example.test';
const machineModule = process.env.PLAYWRIGHT_MODULE;
const moduleSpecifier = machineModule ? pathToFileURL(resolve(machineModule)).href : 'playwright';
const engines = (process.env.BROWSER_ENGINES ?? 'chromium,firefox,webkit').split(',').map((engine) => engine.trim());
const screenshotDir = process.env.PLAYWRIGHT_SCREENSHOT_DIR
  ?? (process.env.PLAYWRIGHT_SCREENSHOTS ? 'evidence/screenshots/browser' : undefined);
const axeScript = process.env.AXE_CORE_PATH ?? fileURLToPath(import.meta.resolve('axe-core/axe.min.js'));
const widths = [320, 390, 768, 1024, 1440, 1920];
const projectRoute = { page: 'project', slug: 'nir' };
const playwright = await import(moduleSpecifier).catch((error) => ({ importError: error }));

async function fixture(browser, options = {}) {
  const context = await browser.newContext(options);
  const page = await context.newPage();
  const misses = [];
  const external = [];
  const consoleErrors = [];
  const requests = [];
  page.on('pageerror', (error) => consoleErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') consoleErrors.push(message.text());
  });
  page.on('request', (request) => requests.push(request.url()));
  await context.route('**/*', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.origin !== origin) {
      external.push(url.href);
      await route.abort();
      return;
    }
    const result = await previewResponse(url.pathname + url.search, request.method());
    if (result.status >= 400) misses.push(url.pathname);
    await route.fulfill(result);
  });
  return { context, page, external, misses, consoleErrors, requests };
}

async function inPage(browser, options, run) {
  const state = await fixture(browser, options);
  try {
    return await run(state);
  } finally {
    await state.context.close();
  }
}

async function assertWithinViewport(page, width, path) {
  const measurements = await page.evaluate(() => {
    const max = document.documentElement.clientWidth;
    const selectors = 'main h1, main h2, main h3, main p, .tags li, header a, footer a';
    const offenders = Array.from(document.querySelectorAll(selectors)).filter((node) => {
      const { left, right, width } = node.getBoundingClientRect();
      return width > 0 && (left < -1 || right > max + 1 || node.scrollWidth > node.clientWidth + 1);
    }).map((node) => node.textContent.trim().slice(0, 60));
    return { max, htmlWidth: document.documentElement.scrollWidth, offenders };
  });
  const context = `${width}px ${path} ${JSON.stringify(measurements)}`;
  assert.ok(measurements.htmlWidth <= measurements.max + 1, context);
  assert.deepEqual(measurements.offenders, [], context);
}

async function assertVisible(page, selector) {
  await page.locator(selector).first().waitFor({ state: 'visible', timeout: 6000 });
}

function observeGraphics(page) {
  return page.addInitScript(() => {
    const activity = { attempted: false, webgl2: false, draws: 0 };
    Object.defineProperty(window, '__qaGraphics', { value: activity });
    const originalContext = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type, ...args) {
      const context = originalContext.call(this, type, ...args);
      if (type === 'webgl2' && this.closest('[data-neural]')) {
        activity.attempted = true;
        activity.webgl2 = Boolean(context);
      }
      return context;
    };
    const prototype = window.WebGL2RenderingContext?.prototype;
    for (const method of ['drawArrays', 'drawElements', 'drawArraysInstanced', 'drawElementsInstanced']) {
      if (!prototype?.[method]) continue;
      const original = prototype[method];
      prototype[method] = function (...args) {
        if (this.canvas.closest('[data-neural]')) activity.draws += 1;
        return original.apply(this, args);
      };
    }
  });
}

async function expectButtonLabel(button, label) {
  await button.evaluate((node, text) => {
    if (node.textContent.trim() !== text) throw new Error('Expected motion control label ' + text);
  }, label);
}

for (const engine of engines) {
  test('T15 Playwright ' + engine, { timeout: 200_000 }, async (t) => {
    if (playwright.importError) {
      throw new Error('Playwright is required. Install it or set PLAYWRIGHT_MODULE.', { cause: playwright.importError });
    }
    assert.ok(playwright[engine], 'Unsupported browser ' + engine);
    const browser = await playwright[engine].launch({ timeout: 10_000, chromiumSandbox: true });
    t.after(() => browser.close());
    t.diagnostic('Browser version ' + browser.version());

    await t.test('T01 T03 T05 T06 T07 localized links, hash roundtrip and metadata', async () => {
      await inPage(browser, { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }, async ({ page }) => {
        for (const { locale, route, path } of entries.filter(({ route }) => route.page !== '404')) {
          const response = await page.goto(origin + path);
          assert.equal(response.status(), 200);
          assert.equal(await page.locator('html').getAttribute('lang'), locale);
          assert.equal(await page.locator('h1').count(), 1);
          assert.ok(await page.title());
          if (route.page === 'home') assert.equal(await page.locator('h1').innerText(), content[locale].name);
          for (const language of locales) {
            const target = page.locator('a[data-locale][hreflang="' + language + '"]');
            const destination = new URL(await target.getAttribute('href'), origin);
            assert.equal(destination.href, origin + href(language, route));
          }
        }
        await page.goto(origin + '/');
        await page.locator('.desktop-nav a[href="#projects"]').click();
        assert.equal(new URL(page.url()).hash, '#projects');
        const switcher = page.locator('a[data-locale][hreflang="kk"]');
        await page.waitForFunction(() => document.querySelector('a[data-locale][hreflang="kk"]').hash === '#projects');
        await switcher.click();
        assert.equal(page.url(), origin + '/kk/#projects');
        await page.locator('a[data-project-link][href="' + href('kk', projectRoute) + '"]').click();
        assert.equal(page.url(), origin + href('kk', projectRoute));
        await page.locator('a[data-locale][hreflang="ru"]').click();
        assert.equal(page.url(), origin + href('ru', projectRoute));
        await page.goto(origin + '/');
        await page.locator('#subjects').evaluate((section) => section.scrollIntoView());
        // Locator clicks scroll the sticky header's source position in some engines.
        // Use the onscreen coordinates so this exercises the visitor's reading position.
        const readingLocale = await page.locator('a[data-locale][hreflang="ru"]').boundingBox();
        await Promise.all([
          page.waitForURL(origin + '/ru/#subjects'),
          page.mouse.click(readingLocale.x + readingLocale.width / 2, readingLocale.y + readingLocale.height / 2),
        ]);
        assert.equal(page.url(), origin + '/ru/#subjects');
      });
      await inPage(browser, { viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' }, async ({ page }) => {
        await page.goto(origin + '/kk/#education');
        const anchorOffset = (node) => node.getBoundingClientRect().top -
          Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
        assert.ok(Math.abs(await page.locator('#education').evaluate(anchorOffset)) < 2);
        await page.route('**/opening-*.js', async (route) => {
          await delay(240);
          await route.fallback();
        });
        await page.goto(origin + '/');
        await page.evaluate(() => {
          window.__qaScrollPositions = new Set();
          window.addEventListener('scroll', () => window.__qaScrollPositions.add(scrollY), { passive: true });
        });
        await page.locator('.hero a[href="#projects"]').click();
        await page.waitForFunction(() => {
          const padding = Number.parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
          return Math.abs(document.querySelector('#projects').getBoundingClientRect().top - padding) < 2;
        }, undefined, { timeout: 5000 });
        assert.ok(await page.evaluate(() => window.__qaScrollPositions.size) > 2, 'A same-page anchor should move through intermediate positions');
      });
    });

    await t.test('T08 T10 focused skip link and narrow menu keyboard behavior', async () => {
      await inPage(browser, { viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }, async ({ page }) => {
        await page.goto(origin + '/kk/');
        const tab = engine === 'webkit' && process.platform === 'darwin' ? 'Alt+Tab' : 'Tab';
        await page.keyboard.press(tab);
        await page.waitForFunction(() => {
          const skip = document.querySelector('.skip-link');
          return skip === document.activeElement && skip.getBoundingClientRect().top >= 0;
        }, undefined, { timeout: 5000 });
        const focusStyle = await page.locator('.skip-link').evaluate((node) => {
          const style = getComputedStyle(node);
          const box = node.getBoundingClientRect();
          return { top: box.top, bottom: box.bottom, outline: style.outlineStyle, width: style.outlineWidth };
        });
        assert.ok(focusStyle.bottom > 0 && focusStyle.top >= 0, JSON.stringify(focusStyle));
        assert.notEqual(focusStyle.outline, 'none');
        await page.keyboard.press('Enter');
        assert.equal(new URL(page.url()).hash, '#main');
        const summary = page.locator('#mobile-menu summary');
        await summary.focus();
        await page.keyboard.press('Enter');
        assert.equal(await page.locator('#mobile-menu').evaluate((node) => node.open), true);
        await page.keyboard.press(tab);
        assert.equal(await page.evaluate(() => document.activeElement.closest('details')?.id), 'mobile-menu');
        await page.keyboard.press('Escape');
        assert.equal(await page.locator('#mobile-menu').evaluate((node) => node.open), false);
        assert.equal(await summary.evaluate((node) => node === document.activeElement), true);
        await summary.press('Enter');
        await page.locator('#mobile-menu nav a').last().focus();
        await page.keyboard.press(tab);
        assert.equal(await page.locator('#mobile-menu').evaluate((node) => node.open), false);
        await summary.press('Enter');
        await page.keyboard.press('Shift+' + tab);
        assert.equal(await page.locator('#mobile-menu').evaluate((node) => node.open), false);
        await summary.press('Enter');
        await page.locator('#mobile-menu a[href="#stack"]').click();
        await page.waitForURL(origin + '/kk/#stack', { timeout: 5000 });
        assert.equal(new URL(page.url()).hash, '#stack');
        await page.waitForFunction(() => !document.querySelector('#mobile-menu').open && document.activeElement?.id === 'stack');
      });
    });

    await t.test('T09 responsive overflow and screenshot matrix', async () => {
      await inPage(browser, { reducedMotion: 'reduce' }, async ({ page }) => {
        if (screenshotDir && engine === 'chromium') await mkdir(screenshotDir, { recursive: true });
        for (const width of widths) {
          await page.setViewportSize({ width, height: width <= 390 ? 844 : 900 });
          for (const locale of locales) {
            for (const route of [{ page: 'home' }, { page: 'privacy' }, ...projects.map(({ slug }) => ({ page: 'project', slug }))]) {
              const path = href(locale, route);
              await page.goto(origin + path);
              await assertWithinViewport(page, width, path);
              if (screenshotDir && engine === 'chromium' &&
                  (route.page === 'home' || (route.slug === 'nir' && [390, 1440].includes(width)))) {
                const name = locale + '-' + (route.slug ?? route.page) + '-' + width + '.png';
                await page.screenshot({ path: join(screenshotDir, name), fullPage: true, animations: 'disabled' });
                if (route.page === 'home' && [390, 1440].includes(width)) {
                  await page.screenshot({ path: join(screenshotDir, `${locale}-hero-${width}.png`), animations: 'disabled' });
                }
              }
            }
          }
        }
      });
    });

    await t.test('T11 axe-core critical and serious issue scan', async () => {
      await inPage(browser, { viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }, async ({ page }) => {
        for (const { path } of entries) {
          await page.goto(origin + path);
          await page.addScriptTag({ path: resolve(axeScript) });
          const problems = await page.evaluate(async () => {
            const { violations } = await globalThis.axe.run();
            return violations.filter(({ impact }) => ['critical', 'serious'].includes(impact))
              .map(({ id, impact, nodes }) => ({ id, impact, nodes: nodes.map(({ target }) => target) }));
          });
          assert.deepEqual(problems, [], path + ' ' + JSON.stringify(problems));
        }
      });
    });

    await t.test('T12 T17 WebGL2 pause/resume, reduced preference and offscreen frame suspension', async (motionTest) => {
      await inPage(browser, { viewport: { width: 1440, height: 900 }, reducedMotion: 'no-preference' }, async ({ page }) => {
        await observeGraphics(page);
        await page.goto(origin + '/kk/');
        const scene = page.locator('[data-neural]');
        await scene.locator('canvas').waitFor({ state: 'attached' });
        await page.waitForFunction(() => window.__qaGraphics.attempted, undefined, { timeout: 6000 });
        const graphics = await page.evaluate(() => window.__qaGraphics);
        assert.ok(graphics.attempted, 'Motion initialization did not request WebGL2');
        if (!graphics.webgl2) {
          await page.locator('[data-neural][data-scene="static"]').waitFor({ state: 'attached', timeout: 6000 });
          await assertVisible(page, '[data-neural] img');
          motionTest.diagnostic('Native WebGL2 context unavailable. Static fallback rendered.');
          return;
        }
        const button = page.locator('[data-motion-toggle]');
        await button.waitFor({ state: 'visible' });
        await page.waitForFunction(() => window.__qaGraphics.draws > 0);
        const opening = page.locator('[data-opening][data-opening-mode="desktop"]');
        await opening.waitFor({ state: 'attached' });
        await page.evaluate(() => scrollTo(0, Math.round(innerHeight * .45)));
        await page.waitForFunction(() => {
          const progress = Number(document.querySelector('[data-opening]').style.getPropertyValue('--opening-progress'));
          return progress > .25 && progress < .9;
        });
        const handoff = await page.evaluate(() => {
          const start = document.querySelector('[data-opening]').getBoundingClientRect().top + scrollY;
          const secondNode = document.querySelector('.education-entry:last-child [data-signal-point]');
          const end = secondNode.getBoundingClientRect().top + scrollY - innerHeight * .65;
          scrollTo(0, start + (end - start) * .58);
          return end;
        });
        await page.waitForFunction(() => {
          const p = Number(document.querySelector('[data-opening]').style.getPropertyValue('--opening-progress'));
          return p > .57 && p < .59 && document.querySelector('.signal-bridge').hasAttribute('d');
        });
        const seam = await page.evaluate(() => {
          const field = document.querySelector('.visual-field').getBoundingClientRect();
          const head = document.querySelector('.signal-head').transform.baseVal.getItem(0).matrix;
          return Math.hypot(head.e - field.left - field.width * .38, head.f - scrollY - field.top - field.height * .62);
        });
        assert.ok(seam < 2, `SVG head must coincide with the neuron's projected outlet (error: ${seam}px)`);
        assert.deepEqual(await page.locator('.education-entry').evaluateAll(
          (entries) => entries.map((entry) => entry.style.getPropertyValue('--signal-arrival')),
        ), ['0', '0']);
        await page.evaluate((end) => scrollTo(0, end + 2), handoff);
        await page.waitForFunction(() => {
          const opening = document.querySelector('[data-opening]');
          return opening.hasAttribute('data-neural-extracted') &&
            !document.querySelector('.signal-bridge').hasAttribute('d') &&
            document.querySelector('.education-entry:last-child').style.getPropertyValue('--signal-arrival') === '1';
        });
        await delay(80);
        const extracted = await page.evaluate(() => window.__qaGraphics.draws);
        await page.mouse.move(1100, 180, { steps: 8 });
        await delay(120);
        assert.equal(await page.evaluate(() => window.__qaGraphics.draws), extracted);
        await page.evaluate(() => scrollTo(0, 0));
        await page.waitForFunction(() => {
          const value = document.querySelector('[data-opening]').style.getPropertyValue('--opening-progress');
          return value && Number(value) < .012;
        });
        if (screenshotDir && engine === 'chromium') {
          await page.screenshot({ path: join(screenshotDir, 'kk-hero-webgl2-1440.png'), animations: 'disabled' });
        }
        await expectButtonLabel(button, content.kk.ui.pauseMotion);
        await button.focus();
        await page.keyboard.press('Space');
        await expectButtonLabel(button, content.kk.ui.playMotion);
        assert.equal(await button.getAttribute('aria-label'), content.kk.ui.playMotion);
        assert.equal(await scene.getAttribute('data-scene'), 'paused');
        await delay(600);
        const paused = await page.evaluate(() => window.__qaGraphics.draws);
        await delay(180);
        assert.equal(await page.evaluate(() => window.__qaGraphics.draws), paused);
        await page.mouse.move(1100, 400);
        await delay(120);
        assert.equal(await page.evaluate(() => window.__qaGraphics.draws), paused);
        await page.evaluate(() => scrollTo(0, Math.round(innerHeight * .45)));
        await page.waitForFunction((draws) => window.__qaGraphics.draws > draws, paused);
        await page.waitForFunction(() => Number(document.querySelector('[data-opening]').style.getPropertyValue('--opening-progress')) > .25);
        assert.equal(await scene.getAttribute('data-scene'), 'paused');
        await page.evaluate(() => scrollTo(0, 0));
        await page.waitForFunction(() => Number(document.querySelector('[data-opening]').style.getPropertyValue('--opening-progress')) < .012);
        await button.focus();
        await page.keyboard.press('Enter');
        await expectButtonLabel(button, content.kk.ui.pauseMotion);
        await page.waitForFunction((draws) => window.__qaGraphics.draws > draws, paused);
        await page.locator('#contact').scrollIntoViewIfNeeded();
        await page.locator('[data-neural][data-scene="suspended"]').waitFor({ state: 'attached' });
        const offscreen = await page.evaluate(() => window.__qaGraphics.draws);
        await delay(200);
        assert.equal(await page.evaluate(() => window.__qaGraphics.draws), offscreen);
        await page.emulateMedia({ reducedMotion: 'reduce' });
        await button.waitFor({ state: 'hidden' });
        await assertVisible(page, '[data-neural] img');
        await assertVisible(page, 'main h1');
      });
      await inPage(browser, { viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }, async ({ page }) => {
        await page.goto(origin + '/ru/');
        await page.locator('[data-motion-toggle]').waitFor({ state: 'hidden' });
        await assertVisible(page, '[data-neural] img');
        await assertVisible(page, 'main h1');
        await assertVisible(page, '[data-signal]:not([data-flowing])');
      });
      await inPage(browser, { viewport: { width: 390, height: 844 }, hasTouch: true, reducedMotion: 'no-preference' }, async ({ page, requests }) => {
        await observeGraphics(page);
        await page.goto(origin + '/kk/', { waitUntil: 'networkidle' });
        await page.locator('[data-neural][data-scene="static"]').waitFor({ state: 'attached', timeout: 6000 });
        await assertVisible(page, '[data-neural] img');
        assert.equal(await page.locator('[data-neural] img').evaluate((img) => getComputedStyle(img).opacity), '1');
        await page.locator('[data-neural] canvas').waitFor({ state: 'hidden' });
        await page.locator('[data-motion-toggle]').waitFor({ state: 'hidden' });
        assert.ok(requests.every((url) => !url.includes('/gsap-reveals-')), 'Editorial motion must wait for scrolling on mobile');
        await Promise.all([
          page.waitForRequest((request) => request.url().includes('/gsap-reveals-'), { timeout: 6000 }),
          page.locator('#education').scrollIntoViewIfNeeded(),
        ]);
        assert.equal(await page.evaluate(() => window.__qaGraphics.attempted), false);
        assert.ok(requests.every((url) => !url.includes('/webgl-')), 'Mobile must not request the WebGL module');
        await assertVisible(page, '[data-signal][data-flowing]');
        await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
        await page.waitForFunction(() => parseFloat(document.querySelector('.signal-trace').style.strokeDashoffset) < 0.01);
        await page.evaluate(() => document.querySelector('#stack').scrollIntoView());
        await page.waitForFunction(() => parseFloat(document.querySelector('.signal-trace').style.strokeDashoffset) > 0.1);
      });
    });

    await t.test('T13 links and history without JavaScript, plus Canvas and WebGL fallback paths', async () => {
      await inPage(browser, { javaScriptEnabled: false }, async ({ page }) => {
        const path = href('ru', projectRoute);
        assert.equal((await page.goto(origin + path)).status(), 200);
        assert.equal(await page.locator('main h1').innerText(), 'NPC Intent Router (NIR)');
        assert.equal((await page.reload()).status(), 200);
        await page.locator('.breadcrumbs a').click();
        assert.equal(page.url(), origin + '/ru/#projects');
        await assertVisible(page, '[data-neural] img');
        await page.goBack();
        assert.equal(page.url(), origin + path);
      });
      await inPage(browser, {}, async ({ page }) => {
        await page.addInitScript(() => {
          HTMLCanvasElement.prototype.getContext = () => {
            window.__qaContextDenied = true;
            return null;
          };
        });
        await page.goto(origin + '/');
        await page.waitForFunction(() => window.__qaContextDenied, undefined, { timeout: 6000 });
        await page.locator('[data-neural][data-scene="static"]').waitFor({ state: 'attached' });
        await assertVisible(page, '[data-neural] img');
        await assertVisible(page, 'main h1');
        await page.locator('[data-motion-toggle]').waitFor({ state: 'hidden' });
      });
      await inPage(browser, {}, async ({ page }) => {
        await page.addInitScript(() => {
          const original = HTMLCanvasElement.prototype.getContext;
          HTMLCanvasElement.prototype.getContext = function (type, ...args) {
            if (/webgl/i.test(type)) {
              window.__qaContextDenied = true;
              return null;
            }
            return original.call(this, type, ...args);
          };
        });
        await page.goto(origin + '/');
        await page.waitForFunction(() => window.__qaContextDenied, undefined, { timeout: 6000 });
        await page.locator('[data-neural][data-scene="static"]').waitFor({ state: 'attached' });
        await assertVisible(page, '[data-neural] img');
        await page.locator('[data-neural] canvas').waitFor({ state: 'hidden' });
        await page.locator('[data-motion-toggle]').waitFor({ state: 'hidden' });
        await assertVisible(page, 'main h1');
        for (const project of projects) await assertVisible(page, 'a[data-project-link][href="' + href('en', { page: 'project', slug: project.slug }) + '"]');
      });
    });

    await t.test('T14 T16 rendered production loads assets without external requests or storage', async () => {
      await inPage(browser, { reducedMotion: 'reduce' }, async ({ page, external, consoleErrors, misses, requests, context }) => {
        for (const { path } of entries.filter(({ route }) => route.page !== '404')) {
          await page.goto(origin + path, { waitUntil: 'networkidle' });
          await page.locator('#contact').scrollIntoViewIfNeeded();
          if (path === '/' || path === '/ru/' || path === '/kk/') {
            for (const image of await page.locator('#projects img').all()) {
              await image.scrollIntoViewIfNeeded();
              const element = await image.elementHandle();
              try {
                await page.waitForFunction((node) => node.complete && node.naturalWidth > 0, element, { timeout: 6000 });
              } finally {
                await element.dispose();
              }
            }
          }
          assert.equal(await page.locator('form').count(), 0);
          assert.deepEqual(await page.evaluate(() => [localStorage.length, sessionStorage.length]), [0, 0]);
          await assertVisible(page, 'main h1');
        }
        assert.ok(requests.some((url) => url.endsWith('/assets/site.css')));
        assert.deepEqual(await context.cookies(), []);
        assert.deepEqual(external, []);
        assert.deepEqual(misses, []);
        assert.deepEqual(consoleErrors, []);
      });
    });
  });
}
