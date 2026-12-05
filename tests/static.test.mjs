import './navigation.contract.mjs';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { test } from 'node:test';
import { outputDirectory as root } from './build-output.mjs';
import { content, locales, projects, stackGroups } from '../src/content/index.ts';
import { entries, href, sectionIds } from '../src/i18n/routes.ts';
import { escape } from '../src/components/html.ts';
import { previewResponse as preview } from './preview-fixture.mjs';
import './motion.contract.mjs';

const rootUrl = 'https://example.test';
const approvedContactLinks = [
  'https://github.com/XJoyken',
  'https://www.linkedin.com/in/daniel-abdurakhmanov-44b630418/',
  'mailto:daniel.abdurakhmanovx@gmail.com',
];

function pathToFile(path) {
  return join(root, path, path.endsWith('/') ? 'index.html' : '');
}

function read(path) {
  return readFile(pathToFile(path), 'utf8');
}

function readEntry(locale, route = { page: 'home' }) {
  return read(href(locale, route));
}

function includesText(html, expected, hint) {
  assert.ok(html.includes(escape(expected)), hint ?? expected);
}

function tags(html, name) {
  return Array.from(html.matchAll(new RegExp('<' + name + '(?=[\\s>])[^>]*>', 'g')), ([tag]) => tag);
}

function attribute(tag, name) {
  return new RegExp('(?:^|\\s)' + name + '="([^"]*)"').exec(tag)?.[1];
}

function navPaths(html) {
  return tags(html,'a').map((tag) => attribute(tag, 'href'));
}

function section(html, id) {
  const start = html.indexOf('<section id="' + id + '"');
  assert.notEqual(start, -1, 'Missing section #' + id);
  return html.slice(start, html.indexOf('</section>', start));
}

function items(html) {
  return Array.from(html.matchAll(/<li>([^<]+)<\/li>/g), ([, value]) => value);
}

function declaredAlternate(html, locale) {
  return tags(html, 'link').find((tag) => attribute(tag, 'rel') === 'alternate' && attribute(tag, 'hreflang') === locale);
}

test('T01 EN home has one approved h1 and a visible-source intro', async () => {
  const html = await read('/');
  assert.equal(tags(html, 'h1').length, 1);
  assert.match(html, /<h1[^>]*>Daniel Abdurakhmanov<\/h1>/);
  includesText(html, content.en.intro);
  for (const id of sectionIds) assert.match(html, new RegExp('id="' + id + '"'));
});

test('T02 each home has both education entries and six full subject descriptions', async () => {
  for (const locale of locales) {
    const html = await readEntry(locale);
    const education = section(html, 'education');
    const subjects = section(html, 'subjects');
    assert.equal(tags(education, 'h3').length, 2);
    assert.equal(tags(subjects, 'h3').length, 6);
    for (const course of content[locale].subjects) {
      includesText(subjects, course.title);
      includesText(subjects, course.description);
    }
    for (const school of content[locale].education) {
      includesText(education, school.title);
      includesText(education, school.description);
      includesText(education, school.note);
    }
  }
});

test('T03 all four project summaries link to full locale-matched detail and next project', async () => {
  for (const locale of locales) {
    const home = section(await readEntry(locale), 'projects');
    assert.equal(tags(home, 'article').length, 4);
    for (const [index, project] of projects.entries()) {
      const route = { page: 'project', slug: project.slug };
      const detail = await readEntry(locale, route);
      const { description } = content[locale].projects[project.slug];
      assert.equal(navPaths(home).filter((path) => path === href(locale, route)).length, 1);
      includesText(home, description);
      includesText(detail, description);
      assert.deepEqual(items(detail), project.stack);
      assert.ok(navPaths(detail).includes(href(locale) + '#projects'));
      assert.ok(navPaths(detail).includes(href(locale, { page: 'project', slug: projects[(index + 1) % projects.length].slug })));
    }
  }
});

test('T04 the six tech groups contain exactly the thirteen approved primary technologies', async () => {
  const approved = ['Python', 'C++', 'Java', 'TypeScript', 'PyTorch', 'LightGBM', 'FastText', 'Django', 'Angular', 'FastAPI', 'PostgreSQL', 'Unreal Engine', 'Git'];
  for (const locale of locales) {
    const stack = section(await readEntry(locale), 'stack');
    assert.equal(tags(stack, 'h3').length, 6);
    assert.deepEqual(items(stack), approved);
    for (const key of Object.keys(stackGroups)) includesText(stack, content[locale].ui.stackGroups[key]);
  }
});

test('T05 every route has three matching locale links and one current locale', async () => {
  assert.equal(entries.length, 21);
  assert.equal(new Set(entries.map(({ path }) => path)).size, 21);
  for (const { locale, route, path } of entries) {
    const html = await read(path);
    const switcher = tags(html, 'a').filter((tag) => /\sdata-locale(?:\s|>)/.test(tag));
    assert.equal(switcher.length, 3, path);
    for (const language of locales) {
      const link = switcher.find((tag) => attribute(tag, 'hreflang') === language);
      assert.ok(link, path);
      assert.equal(attribute(link, 'href'), href(language, route), path);
      assert.equal(attribute(link, 'lang'), language, path);
      assert.ok(attribute(link, 'aria-label')?.startsWith(language.toUpperCase() + ' '), path);
      assert.equal(attribute(link, 'aria-current'), locale === language ? 'page' : undefined, path);
    }
  }
});

test('T06 resolved titles, descriptions, language metadata and alt links preserve localization', async () => {
  const titles = Object.fromEntries(locales.map((locale) => [locale, new Set()]));
  for (const { locale, route, path } of entries) {
    const html = await read(path);
    assert.equal(attribute(tags(html, 'html')[0], 'lang'), locale, path);
    const title = /<title>([^<]+)<\/title>/.exec(html)?.[1];
    const { meta, name, ui, projects: descriptions } = content[locale];
    const project = projects.find(({ slug }) => slug === route.slug);
    const expectedTitle = route.page === 'project' ? project.title + ' · ' + ui.projects + ' · ' + name : {
      home: meta.homeTitle,
      privacy: ui.privacy + ' · ' + name,
      '404': ui.notFoundTitle + ' · ' + name,
    }[route.page];
    assert.equal(title, escape(expectedTitle), path);
    titles[locale].add(title);
    const description = tags(html, 'meta').find((tag) => attribute(tag, 'name') === 'description');
    const expected = route.page === 'project' ? descriptions[route.slug].description :
      { home: meta.homeDescription, privacy: meta.privacyDescription, '404': meta.notFoundDescription }[route.page];
    assert.equal(attribute(description, 'content'), escape(expected), path);
    assert.match(html, /<meta charset="utf-8">/);
    assert.doesNotMatch(html, /\uFFFD|\[object Object\]|>undefined</);
    for (const language of [...locales, 'x-default']) {
      const alternate = declaredAlternate(html, language);
      assert.ok(alternate, path);
      const alternateUrl = new URL(attribute(alternate, 'href'), rootUrl);
      assert.equal(alternateUrl.pathname, href(language === 'x-default' ? 'en' : language, route), path);
    }
  }
  for (const locale of locales) assert.equal(titles[locale].size, 7, locale);
  assert.match(await read('/kk/'), /[ӘәҒғҚқҢңӨөҰұҮүҺһІі]/u);
});

test('T07 every internal anchor and page link resolves against the built tree', async () => {
  for (const { path } of entries) {
    for (const link of navPaths(await read(path))) {
      assert.ok(link, path);
      const address = new URL(link, rootUrl + path);
      if (address.origin !== rootUrl) continue;
      const page = await read(address.pathname);
      if (address.hash) {
        const id = decodeURIComponent(address.hash.slice(1));
        assert.ok(page.includes('id="' + id + '"'), path + ' -> ' + link);
      }
    }
  }
});

test('T08 mobile navigation markup is a labeled native disclosure with usable links', async () => {
  for (const { path } of entries) {
    const html = await read(path);
    const disclosure = /<details[^>]*id="mobile-menu"[^>]*>([\s\S]*?)<\/details>/.exec(html)?.[1];
    assert.ok(disclosure, path);
    const summary = tags(disclosure, 'summary')[0];
    assert.ok(attribute(summary, 'aria-label'), path);
    assert.ok(navPaths(disclosure).length >= 4, path);
  }
});

test('T10 all pages expose a localized skip link and focusable main target', async () => {
  for (const { locale, path } of entries) {
    const html = await read(path);
    assert.equal(attribute(tags(html, 'a')[0], 'href'), '#main', path);
    includesText(html, content[locale].ui.skip);
    assert.equal(attribute(tags(html, 'main')[0], 'id'), 'main', path);
    assert.equal(attribute(tags(html, 'main')[0], 'tabindex'), '-1', path);
  }
});

test('T11 conceptual graphics have localized descriptions and the neural art is decorative', async () => {
  for (const { locale, route, path } of entries) {
    const images = tags(await read(path), 'img');
    for (const tag of images) {
      const src = attribute(tag, 'src');
      const project = projects.find(({ slug }) => src === '/art/' + slug + '.svg');
      const alt = attribute(tag, 'alt');
      if (src === '/art/neural.svg') assert.equal(alt, '');
      else if (project) assert.equal(alt, escape(content[locale].projects[project.slug].artAlt));
      else assert.notEqual(alt, undefined, src);
    }
    if (route.page === 'home' || route.page === 'project') {
      assert.ok(images.length, path);
      includesText(await read(path), content[locale].ui.conceptArt);
    }
  }
});

test('T11 authored palette meets sampled WCAG thresholds for text and focus', async () => {
  const css = await read('/assets/site.css');
  const token = (key) => new RegExp('--' + key + ':\\s*#([0-9a-f]{6});', 'i').exec(css)?.[1];
  const luminance = (hex) => {
    assert.ok(hex, 'Missing six-digit color token');
    const [r, g, b] = [0, 2, 4].map((offset) => {
      const channel = Number.parseInt(hex.slice(offset, offset + 2), 16) / 255;
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const ratio = (a, b) => {
    const [dark, light] = [luminance(token(a)), luminance(token(b))].sort((x, y) => x - y);
    return (light + 0.05) / (dark + 0.05);
  };
  for (const foreground of ['text', 'muted', 'accent']) {
    for (const background of ['paper', 'surface']) {
      assert.ok(ratio(foreground, background) >= 4.5, foreground + ' and ' + background);
    }
  }
  for (const background of ['paper', 'surface']) {
    assert.ok(ratio('control-rule', background) >= 3, 'Control border on ' + background);
  }
});

test('T12 static neural fallback and localized motion controls are present before enhancement', async () => {
  for (const locale of locales) {
    const html = await readEntry(locale);
    const button = tags(html, 'button').find((tag) => tag.includes('data-motion-toggle'));
    assert.ok(button);
    assert.match(button, /\shidden(?:\s|>)/);
    assert.equal(attribute(button, 'data-pause'), escape(content[locale].ui.pauseMotion));
    assert.equal(attribute(button, 'data-play'), escape(content[locale].ui.playMotion));
    assert.ok(tags(html, 'img').some((tag) => attribute(tag, 'src') === '/art/neural.svg'));
    assert.equal(attribute(tags(html, 'canvas')[0], 'aria-hidden'), 'true');
  }
});

test('T13 preview handler returns all direct pages and localized 404 bodies', async () => {
  for (const { locale, path } of entries) {
    const response = await preview(path);
    assert.equal(response.status, 200, path);
    assert.equal(response.headers['Content-Type'], 'text/html; charset=utf-8', path);
    assert.match(response.body.toString(), new RegExp('<html lang="' + locale + '"'));
  }
  for (const locale of locales) {
    const response = await preview(href(locale) + 'this-route-does-not-exist/');
    assert.equal(response.status, 404);
    includesText(response.body.toString(), content[locale].ui.notFoundMessage);
  }
});

test('T13 preview handler normalizes direct paths, supports HEAD and rejects malformed URLs', async () => {
  const detail = href('ru', { page: 'project', slug: 'almatynest' });
  const redirect = await preview(detail.slice(0, -1) + '?ref=example');
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.Location, detail + '?ref=example');
  const head = await preview(detail, 'HEAD');
  assert.equal(head.status, 200);
  assert.equal(head.body, undefined);
  assert.equal((await preview('/%zz')).status, 400);
});

test('T14 supplied contacts and project repositories use the approved destinations', async () => {
  for (const { path, locale, route } of entries) {
    const html = await read(path);
    const external = navPaths(html).filter((link) => /^[a-z]+:/i.test(link));
    const repositories = route.page === 'home' ? projects.map((project) => project.repository) :
      route.page === 'project' ? [projects.find((project) => project.slug === route.slug).repository] : [];
    assert.deepEqual(external.sort(), [...approvedContactLinks, ...repositories].sort(), path);
    assert.equal(tags(html, 'form').length, 0, path);
    assert.ok(navPaths(html).includes(href(locale, { page: 'privacy' })), path);
    includesText(await readEntry(locale, { page: 'privacy' }), content[locale].privacy);
  }
});

test('T16 static runtime references are same-origin, present and nonempty', async () => {
  for (const { path } of entries) {
    const html = await read(path);
    const loadTags = tags(html, '(?:img|script|source|iframe|video|audio|embed|object)');
    const referenced = loadTags.flatMap((tag) => [attribute(tag, 'src'), attribute(tag, 'poster'), attribute(tag, 'data')]).filter(Boolean);
    for (const tag of tags(html, 'link')) {
      if (['stylesheet', 'icon', 'preload', 'modulepreload'].includes(attribute(tag, 'rel'))) {
        referenced.push(attribute(tag, 'href'));
      }
    }
    for (const asset of new Set(referenced)) {
      assert.match(asset, /^\/(?!\/)/, path);
      assert.ok((await readFile(pathToFile(asset))).length, asset);
    }
    assert.equal(tags(html, 'iframe').length, 0, path);
    assert.equal(tags(html, 'object').length, 0, path);
  }
});

test('T16 production tree excludes private materials and nondeployable formats', async () => {
  const generated = await readdir(root, { recursive: true, withFileTypes: true });
  const files = generated.filter((entry) => entry.isFile());
  assert.equal(files.filter(({ name }) => name.endsWith('.html')).length, 21);
  for (const file of files) {
    const relative = join(file.parentPath, file.name).slice(root.length);
    assert.doesNotMatch(relative, /(^|\/)(?:docs|evidence|submission|node_modules|\.git|\.agents|\.codex)(\/|$)/i);
    if (relative === 'assets/third-party-licenses.txt') continue;
    assert.match(file.name, /\.(?:html|css|js|svg|woff2|png|webp|avif|ico)$|^\.htaccess$/);
  }
});

test('T20 typed locale content has complete key parity and dependency lock matches package', async () => {
  const shape = (node) => {
    if (Array.isArray(node)) return node.map(shape);
    if (node && typeof node === 'object') {
      return Object.fromEntries(Object.keys(node).sort().map((key) => [key, shape(node[key])]));
    }
    assert.equal(typeof node, 'string');
    assert.ok(node.trim().length);
    return 'string';
  };
  assert.deepEqual(shape(content.en), shape(content.ru));
  assert.deepEqual(shape(content.en), shape(content.kk));
  const [manifest, lock] = await Promise.all(['package.json', 'package-lock.json'].map(async (filename) =>
    JSON.parse(await readFile(new URL('../' + filename, import.meta.url), 'utf8'))));
  assert.equal(lock.name, manifest.name);
  assert.deepEqual(lock.packages[''].dependencies, manifest.dependencies);
  assert.deepEqual(lock.packages[''].devDependencies, manifest.devDependencies);
  for (const [name, expectedVersion] of Object.entries({ ...manifest.dependencies, ...manifest.devDependencies })) {
    const dependency = lock.packages[`node_modules/${name}`];
    assert.ok(dependency, `Missing locked package ${name}`);
    assert.equal(dependency.version, expectedVersion, `Direct dependency ${name} must be pinned`);
    assert.match(dependency.resolved, /^https:\/\//, name);
    assert.match(dependency.integrity, /^sha(?:1|256|512)-/, name);
  }
});

test('T20 copy escaping protects text and attribute insertion', () => {
  assert.equal(escape('&<>"\''), '&amp;&lt;&gt;&quot;&#39;');
  assert.equal(escape('Қазақша · Python'), 'Қазақша · Python');
});

test('T21 home publishes only approved participation, hobbies and future copy in its sections', async () => {
  for (const locale of locales) {
    const html = await readEntry(locale);
    const beyond = section(html, 'beyond');
    assert.equal(tags(beyond, 'article').length, 2);
    includesText(beyond, content[locale].competitions);
    includesText(beyond, content[locale].hobbies);
    includesText(section(html, 'future'), content[locale].future);
  }
});
