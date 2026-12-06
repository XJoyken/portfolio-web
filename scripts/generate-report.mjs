import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';

const root = process.cwd() + '/';
const read = (p) => fs.readFileSync(root + p, 'utf8');
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const redact = (s) => String(s).replace(/\/Users\/[A-Za-z0-9._-]+(?:\/[^\s`"'()<>]+)+/g, '[redacted]');

function inline(s) {
  const codeSpans = [];
  const withPlaceholders = esc(redact(s)).replace(/`([^`]+)`/g, (_, inner) => {
    const idx = codeSpans.push(`<code>${inner}</code>`) - 1;
    return `\uE000${idx}\uE001`;
  });
  return withPlaceholders
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*\n]+)\*/g, '<em>$1</em>')
    .replace(/\b((?:FR|NFR|US|AC|IR|FIR|VR|AUD|BL|CP)-\d+|T\d+\.\d+|PASS|PARTIAL|MISSING|FAILED)\b/g, '<span class="nowrap">$1</span>')
    .replace(/\uE000(\d+)\uE001/g, (_, i) => codeSpans[Number(i)]);
}

let tableNo = 0;
function md(src, { stripFirstH1 = false } = {}) {
  const lines = src.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let idx = 0;
  let skippedH1 = false;

  while (idx < lines.length) {
    const l = lines[idx];
    if (/^```/.test(l)) {
      const block = [];
      idx++;
      while (idx < lines.length && !/^```/.test(lines[idx])) block.push(lines[idx++]);
      idx++;
      out.push('<pre>' + esc(redact(block.join('\n'))) + '</pre>');
      continue;
    }
    if (/^\|/.test(l)) {
      const rows = [];
      while (idx < lines.length && /^\|/.test(lines[idx])) {
        const x = lines[idx++];
        if (/^\|[\s:|\-]+\|$/.test(x)) continue;
        rows.push(x.slice(1, -1).split('|').map((y) => y.trim()));
      }
      if (!rows.length) continue;
      tableNo++;
      out.push(
        `<div class="table-label">Table ${tableNo}</div><table><thead><tr>` +
        rows[0].map((x) => `<th>${inline(x)}</th>`).join('') +
        '</tr></thead><tbody>' +
        rows.slice(1).map((r) => '<tr>' + r.map((x) => `<td>${inline(x)}</td>`).join('') + '</tr>').join('') +
        '</tbody></table>'
      );
      continue;
    }
    if (/^\s*-\s+/.test(l)) {
      const items = [];
      while (idx < lines.length && /^\s*-\s+/.test(lines[idx])) {
        items.push(lines[idx++].replace(/^\s*-\s+/, ''));
      }
      out.push('<ul>' + items.map((item) => `<li>${inline(item)}</li>`).join('') + '</ul>');
      continue;
    }
    const h = l.match(/^(#{1,4})\s+(.*)/);
    if (h) {
      if (stripFirstH1 && !skippedH1 && h[1].length === 1) {
        skippedH1 = true;
        idx++;
        continue;
      }
      const lvl = Math.min(h[1].length + 1, 4);
      out.push(`<h${lvl}>${inline(h[2])}</h${lvl}>`);
      idx++;
      continue;
    }
    if (l.trim()) out.push('<p>' + inline(l) + '</p>');
    idx++;
  }
  return out.join('\n');
}

const css = `
@page{size:A4;margin:19mm 18mm 19mm}
@font-face{font-family:Academic;src:url(data:font/ttf;base64,${fs.readFileSync('/Library/Fonts/Arial Unicode.ttf').toString('base64')}) format('truetype')}
body{font-family:Academic,Arial,sans-serif;color:#2e3a48;font-size:10pt;line-height:1.42}
h1,h2,h3,h4{color:#162944;line-height:1.2;break-after:avoid;page-break-after:avoid}
h1{font-size:18pt;margin:16pt 0 8pt}
h2{font-size:13pt;margin:13pt 0 6pt}
h3{font-size:11pt;margin:10pt 0 4pt}
h4{font-size:10.2pt;margin:8pt 0 3pt}
p{margin:4.5pt 0;orphans:3;widows:3}
ul{margin:4pt 0 8pt 16pt;padding:0}
li{margin:2.5pt 0}
a{color:#2c568c;text-decoration:none}
code{font-family:Academic,Arial,sans-serif;font-size:0.92em;color:#2c568c;overflow-wrap:anywhere}
.nowrap{white-space:nowrap}
.cover{height:245mm;display:flex;flex-direction:column;justify-content:space-between;break-after:page;color:#162944}
.institution{font-size:11pt;letter-spacing:.03em}
.cover .program{font-size:12pt;margin-top:6pt}
.cover .project{font-size:27pt;line-height:1.15;font-weight:bold;margin:0 0 10pt}
.cover .subtitle{font-size:13.5pt;color:#2c568c}
.cover .student{font-size:11.5pt;line-height:1.65}
.toc{break-after:page}
.toc h1{margin-top:0}
.tocrow{display:flex;justify-content:space-between;border-bottom:1px solid #d4dce6;padding:5.5pt 0;gap:14pt}
.tocrow span:last-child{min-width:24pt;text-align:right;color:#2c568c}
.reflection-start{break-before:page}
.section-title{border-top:2px solid #2c568c;padding-top:9pt;margin-top:18pt}
.table-label{color:#2c568c;font-size:8.8pt;margin:8pt 0 3pt;break-after:avoid;page-break-after:avoid}
table{border-collapse:collapse;width:100%;font-size:8.6pt;line-height:1.28;margin:0 0 11pt;table-layout:auto}
thead{display:table-header-group}
tr{break-inside:avoid;page-break-inside:avoid}
th,td{border:0.5pt solid #c5cdd7;vertical-align:top;text-align:left;padding:4.5pt 5pt;overflow-wrap:break-word}
th{background:#e4eaf2;color:#162944;font-weight:bold;break-inside:avoid}
tbody tr:nth-child(even){background:#f4f6f9}
td:first-child,th:first-child{min-width:38pt}
pre{font-family:'Courier New',monospace;font-size:6.8pt;line-height:1.2;white-space:pre-wrap;overflow-wrap:anywhere;background:#f4f6f9;padding:7pt;color:#2e3a48;border-left:2.5pt solid #2c568c}
img{max-width:100%;height:auto;break-inside:avoid;border:0.5pt solid #d4dce6}
.caption{font-size:8.8pt;color:#55667a;margin:4pt 0 10pt;break-before:avoid}
.release-box{background:#f4f6f9;border-left:3pt solid #2c568c;padding:8pt 10pt;margin:8pt 0 12pt;overflow-wrap:anywhere}
`;

const studentIdLine = process.env.STUDENT_ID ? `Student ID: ${esc(process.env.STUDENT_ID)}<br>` : '';
const cover = `<div class="cover"><div><div class="institution">KAZAKHSTAN-BRITISH TECHNICAL UNIVERSITY</div><div class="program">Software Engineering</div></div><div><p class="subtitle">TSIS 01</p><p class="project">Personal Portfolio Website</p><p class="subtitle">Software Engineering Project Report</p></div><div class="student">Daniyel Abdurakhmanov<br>${studentIdLine}Information Systems, Year 3<br><br>Public URL: https://xjoyken.xo.je/<br>Repository: https://github.com/XJoyken/portfolio-web<br><br>Almaty, 2026<br>6 December 2026</div></div>`;

const contents = [
  ['T1', 'T1 · Requirements, stories and backlog'],
  ['T2', 'T2 · Content, privacy and ethics'],
  ['T3', 'T3 · Design, architecture, licenses and decisions'],
  ['T4', 'T4 · Vibe-coded implementation'],
  ['T5', 'T5 · Multilingual experience'],
  ['T6', 'T6 · Testing, security and traceability'],
  ['T7', 'T7 · AI workflow, AI-use record and agentic review'],
  ['MILESTONES', 'Development Milestones and Review Records'],
  ['T8', 'T8 · Deployment and launch evidence'],
  ['COMPLIANCE', 'TSIS 01 compliance audit'],
  ['REFLECTION', 'Final reflection'],
];

const start = (name, cls = '') => `<h1 class="section-title ${cls}">${name}</h1>`;
const doc = (p, opts = {}) => md(read(p), opts);
const svgfig = (file, caption) =>
  `<figure style="break-inside:avoid;margin:10pt 0"><img style="width:100%;max-height:195mm;object-fit:contain;border:none" src="data:image/svg+xml;base64,${fs.readFileSync(root + 'docs/diagrams/rendered/' + file).toString('base64')}"><figcaption class="caption">${caption}</figcaption></figure>`;
const imgfig = (relPath, caption, style = '') => {
  const ext = relPath.endsWith('.jpg') || relPath.endsWith('.jpeg') ? 'jpeg' : 'png';
  const b64 = fs.readFileSync(root + relPath).toString('base64');
  return `<figure style="break-inside:avoid;margin:10pt 0"><img style="${style}" src="data:image/${ext};base64,${b64}"><figcaption class="caption">${caption}</figcaption></figure>`;
};

const submissionCommit = process.env.SUBMISSION_COMMIT || 'HEAD';
const submissionTag = process.env.SUBMISSION_TAG || 'portfolio-tsis01-final-submission';

let report = '';
report += start(contents[0][1]) + doc('docs/REQUIREMENTS.md') + doc('docs/USER_STORIES.md') + doc('docs/BACKLOG.md');
report += start(contents[1][1]) + doc('docs/CONTENT_INVENTORY.md') + doc('docs/PRIVACY_ETHICS.md');
report +=
  start(contents[2][1]) +
  '<p>The vector diagrams below render the editable Mermaid sources preserved in <code>docs/diagrams/</code>. The wireframes illustrate the documented desktop and mobile layouts in <code>docs/wireframes/</code>.</p><h2>Engineering diagrams</h2>' +
  svgfig('01-sitemap.svg', 'Figure 1. Localized sitemap (editable source: docs/diagrams/sitemap.mmd).') +
  svgfig('02-sequence.svg', 'Figure 2. Localized navigation sequence (editable source: docs/diagrams/navigation-sequence.mmd).') +
  svgfig('03-components.svg', 'Figure 3. Build, deployment and browser component relationships (editable source: docs/diagrams/components.mmd).') +
  '<h2>Low-fidelity wireframes</h2>' +
  svgfig('04-desktop-wireframe.svg', 'Figure 4. Desktop homepage wireframe (source: docs/wireframes/desktop.md).') +
  svgfig('05-mobile-wireframe.svg', 'Figure 5. Mobile homepage wireframe (source: docs/wireframes/mobile.md).') +
  svgfig('06-project-wireframe.svg', 'Figure 6. Project detail template wireframe (source: docs/wireframes/desktop.md and mobile.md).') +
  doc('docs/ARCHITECTURE.md') +
  doc('docs/THIRD_PARTY_LICENSES.md') +
  doc('docs/decisions/001-static-output.md') +
  doc('docs/decisions/002-static-locale-routes.md') +
  doc('docs/decisions/003-progressive-motion.md');
report += start(contents[3][1]) + doc('docs/IMPLEMENTATION_SUMMARY.md', { stripFirstH1: true });
report += start(contents[4][1]) + doc('docs/TRANSLATIONS.md', { stripFirstH1: true });
report += start(contents[5][1]) + doc('docs/TRACEABILITY.md', { stripFirstH1: true }) + doc('docs/TEST_PLAN.md');
report += start(contents[6][1]) + doc('docs/AI_EVIDENCE_SELECTION.md', { stripFirstH1: true }) + doc('docs/AGENTIC_REVIEW_DECISIONS.md');
report += start(contents[7][1]) + doc('docs/DEVELOPMENT_MILESTONES.md', { stripFirstH1: true });
report +=
  start(contents[8][1]) +
  `<div class="release-box"><strong>Public HTTPS URL:</strong> <a href="https://xjoyken.xo.je/">https://xjoyken.xo.je/</a><br>` +
  `<strong>GitHub Repository:</strong> <a href="https://github.com/XJoyken/portfolio-web">https://github.com/XJoyken/portfolio-web</a><br>` +
  `<strong>Deployment date:</strong> 6 December 2026 (InfinityFree free subdomain, FileZilla FTP upload)<br>` +
  `<strong>Deployed application source commit:</strong> <code>5dc72cf64eb7b44a3dcc44c3f9aa67e703b87d45</code><br>` +
  `<strong>Preserved hosting configuration commit:</strong> <code>6fe7510178c5cbadb56920a6574eb24511bf354e</code> (<code>deployment/infinityfree/.htaccess</code>)<br>` +
  `<strong>Final submission commit &amp; tag:</strong> <code>${esc(submissionCommit)}</code> (<code>${esc(submissionTag)}</code>)</div>` +
  '<p>Live production checks verified TLS 1.3 HTTPS, HTTP-to-HTTPS <code>301</code> redirection with path and query preservation, all 18 localized routes, all 12 project detail reloads, Kazakh/Cyrillic rendering and custom HTTP <code>404</code> responses. Independent participant Alexandr verified desktop (Windows/Firefox) and mobile (Xiaomi/Google Chrome) on 6 December 2026 (~13:10 Asia/Almaty) with zero reported defects. Known hosting limitations: InfinityFree\'s free-tier browser challenge requires JavaScript and a technical cookie on a fresh visit; missing RU/KK paths render the shared English custom 404 page; remote <code>.htaccess</code> bytes were not downloaded back from FTP for byte comparison.</p>' +
  '<h2>Verified website screenshots</h2>' +
  imgfig('evidence/launch/production-2026-12-06/browser-live-https.jpg', 'Figure 7. Live HTTPS browser capture of https://xjoyken.xo.je/ showing address bar, EN Hero, WebGL neural network and header motion-control button.') +
  imgfig('evidence/launch/production-2026-12-06/desktop-contact.png', 'Figure 8. Live production capture of Beyond Engineering and Future Direction sections with continuous Signal Flow line.') +
  imgfig('evidence/launch/production-2026-12-06/mobile-kk.png', 'Figure 9. Live production Kazakh mobile view verifying Cyrillic/Kazakh typography, mobile menu and compact SVG hero.', 'max-height:140mm;width:auto') +
  imgfig('evidence/launch/production-2026-12-06/ru-nir-final-1440.png', 'Figure 10. Final release (5dc72cf) Russian project detail page (/ru/projects/nir/) showing conceptual illustration, GitHub repository link, tech stack and localized contacts.');
report += start(contents[9][1]) + doc('docs/ASSIGNMENT_COMPLIANCE_AUDIT.md', { stripFirstH1: true });
report += start(contents[10][1], 'reflection-start') + doc('docs/REFLECTION_DRAFT.md', { stripFirstH1: true });

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const footer = '<div style="font:8px Arial;width:100%;text-align:center;color:#637184"><span class="pageNumber"></span></div>';
const header = '<div style="font:8px Arial;width:100%;margin:0 18mm;color:#637184;border-bottom:1px solid #d9e0e9;padding-bottom:3px">TSIS 01 &nbsp; / &nbsp; PERSONAL PORTFOLIO WEBSITE</div>';

async function output(map, outPath) {
  const toc =
    '<div class="toc"><h1>Contents</h1>' +
    contents.map(([k, n]) => `<div class="tocrow"><span>${esc(n)}</span><span>${map[k] || '–'}</span></div>`).join('') +
    '</div>';
  await page.setContent(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><style>' + css + '</style></head><body>' + cover + toc + report + '</body></html>',
    { waitUntil: 'load' }
  );
  await page.pdf({
    path: outPath,
    format: 'A4',
    printBackground: true,
    displayHeaderFooter: true,
    headerTemplate: header,
    footerTemplate: footer,
    margin: { top: '19mm', bottom: '19mm', left: '18mm', right: '18mm' },
  });
}

let map = {};
for (let i = 0; i < 3; i++) {
  await output(map, '/tmp/tsis-visual-pass.pdf');
  const txt = execFileSync('swift', ['-module-cache-path', '/tmp/swift-cache', root + 'scripts/extract-pdf-pages.swift', '/tmp/tsis-visual-pass.pdf'], {
    encoding: 'utf8',
    maxBuffer: 15_000_000,
  });
  const chunks = txt.split(/--- PAGE (\d+) ---/);
  const found = {};
  for (let j = 1; j < chunks.length; j += 2) {
    const pageNo = Number(chunks[j]);
    if (pageNo <= 2) continue;
    for (const [k, n] of contents) {
      if (!found[k] && chunks[j + 1].split('\n').some((line) => line.trim() === n)) found[k] = pageNo;
    }
  }
  if (Object.keys(found).length !== contents.length) {
    throw Error('TOC missing: ' + contents.filter(([k]) => !found[k]).map((x) => x[0]));
  }
  if (JSON.stringify(found) === JSON.stringify(map)) {
    map = found;
    break;
  }
  map = found;
}

const outPath = process.env.REPORT_OUT || root + 'submission/FINAL/01_Report.pdf';
await output(map, outPath);
console.log(JSON.stringify({ outPath, map }));
await browser.close();
