import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright';

const root = process.cwd() + '/';
const read = (p) => fs.readFileSync(root + p, 'utf8');
const esc = (s) => String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

let redactions = 0;
function redact(s) {
  return String(s).replace(/\/Users\/[A-Za-z0-9._-]+(?:\/[^\s`"'()<>]+)+/g, () => {
    redactions++;
    return '[redacted]';
  });
}

function cleanResponseText(s) {
  return redact(s)
    .replace(/^:codex-file-citation\{[^}]*\}\s*$/gm, '')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function formatRecordHtml(s) {
  return esc(cleanResponseText(s))
    .replace(/\[([^\]]+)\]\(\[redacted\]\)/g, '<em>$1</em> [local link redacted]')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/`([^`\n]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
}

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
    .replace(/\b((?:FR|NFR|US|AC|IR|FIR|VR|AUD|BL|CP)-\d+|T\d+\.\d+|PASS|PARTIAL)\b/g, '<span class="nowrap">$1</span>')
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
      while (idx < lines.length && /^\s*-\s+/.test(lines[idx])) items.push(lines[idx++].replace(/^\s*-\s+/, ''));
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
.section-title{border-top:2px solid #2c568c;padding-top:9pt;margin-top:18pt}
.table-label{color:#2c568c;font-size:8.8pt;margin:8pt 0 3pt;break-after:avoid;page-break-after:avoid}
table{border-collapse:collapse;width:100%;font-size:8.3pt;line-height:1.27;margin:0 0 11pt;table-layout:auto}
thead{display:table-header-group}
tr{break-inside:avoid;page-break-inside:avoid}
th,td{border:0.5pt solid #c5cdd7;vertical-align:top;text-align:left;padding:4pt 4.5pt;overflow-wrap:break-word}
th{background:#e4eaf2;color:#162944;font-weight:bold;break-inside:avoid}
tbody tr:nth-child(even){background:#f4f6f9}
.record{margin:6pt 0 9pt;border-left:3pt solid #a7bdd7;background:#f7f9fb;padding:7pt 9pt;break-inside:auto}
.record.response{border-left-color:#2c568c;background:#f0f3f7}
.record-title{font-weight:bold;color:#162944;font-size:8.7pt;margin-bottom:4.5pt;break-after:avoid}
.exact{white-space:pre-wrap;overflow-wrap:anywhere;font-size:9.35pt;line-height:1.38;orphans:3;widows:3}
.evaluation{border-left:3pt solid #6c9170;padding:6.5pt 9pt;margin:6pt 0 11pt;background:#f4f8f4;font-size:9.3pt}
.exchange{break-after:avoid;page-break-after:avoid}
`;

const studentIdLine = process.env.STUDENT_ID ? `Student ID: ${esc(process.env.STUDENT_ID)}<br>` : '';
const cover = `<div class="cover"><div><div class="institution">KAZAKHSTAN-BRITISH TECHNICAL UNIVERSITY</div><div class="program">Software Engineering</div></div><div><p class="subtitle">TSIS 01</p><p class="project">AI Workflow and<br>Engineering Evidence</p><p class="subtitle">Personal Portfolio Website</p></div><div class="student">Daniyel Abdurakhmanov<br>${studentIdLine}Information Systems, Year 3<br><br>Platform: OpenAI Codex (gpt sol 6.2 high · terra 6.1 high)<br>Final Audit: Antigravity<br><br>Almaty, 2026<br>6 December 2026</div></div>`;

const titles = [
  'AI workflow platform, models and AI-use record',
  'Direct owner-to-Codex exchanges',
  'Delegated agent exchanges',
  'Original and final independent reviews',
  'Engineering decisions and verification',
  'Evidence scope and privacy notes',
];

const section = (t) => `<h1 class="section-title">${t}</h1>`;
const block = (title, s, kind = 'prompt') =>
  `<div class="record ${kind}"><div class="record-title">${title}</div><div class="exact">${formatRecordHtml(s)}</div></div>`;

const selectedDirectIds = [
  'initial_planning',
  'implementation_and_regression',
  'neural_signal',
  'scroll_debug',
  'scroll_restore',
  'header_control',
  'production_qa',
];

const directMeta = {
  initial_planning: [
    'Planning',
    'OpenAI Codex (gpt sol 6.2 high / terra 6.1 high)',
    'Owner supplied the path to the complete Master Brief (preserved verbatim in docs/MASTER_BRIEF.md) and instructed Codex to organize the TSIS project end-to-end.',
    'Produced the full requirements baseline, 21-page static prototype (portfolio-mvp / 01-prototype.zip) and 24 passing Node checks. Problem found: npm DNS was initially blocked, preventing Astro/browser execution; accepted temporary Node static output while preserving the Astro adapter for immediate restoration.',
  ],
  implementation_and_regression: [
    'Implementation & Regression',
    'OpenAI Codex (gpt sol 6.2 high)',
    'After enabling full network and browser permissions, the owner asked Codex to verify access and continue restoring the target Astro + Three.js + GSAP stack.',
    'Restored locked Astro 7.4.14 build, passed 24 Node checks and 24 Playwright checks across Chromium/Firefox/WebKit, fixed axe locale-label mismatch and WebKit mobile menu focus loss, and achieved 100/100 mobile Lighthouse.',
  ],
  neural_signal: [
    'Implementation & Motion Design',
    'OpenAI Codex (gpt sol 6.2 high)',
    'Owner supplied a detailed 5-phase motion storyboard (Neural Signal: Idle -> Activation -> Convergence -> Signal Extraction -> Transmission) with strict preservation and accessibility constraints.',
    'Delivered reversible Three.js-to-SVG handoff synchronized with GSAP ScrollTrigger (commit a7a7038) while keeping mobile lightweight SVG and reduced-motion fallbacks. Verified across 6 scroll phases in Chromium, Firefox and WebKit.',
  ],
  scroll_debug: [
    'Debugging',
    'OpenAI Codex (gpt sol 6.2 high)',
    'Owner identified that global inertial scrolling from an earlier build had regressed and asked Codex to inspect the previous behavior and restore it.',
    'First attempted fix (commit 957145e) used a custom wheel handler that skipped subtle trackpad impulses and could not recover the exact earlier tab state. Owner evaluated the feel, rejected the partial approximation and issued a targeted follow-up specification.',
  ],
  scroll_restore: [
    'Debugging & Implementation',
    'OpenAI Codex (gpt sol 6.2 high)',
    'Owner specified exact inertial scroll physics, required inspecting Git history first, and authorized Lenis synchronized with GSAP ticker if recovery failed.',
    'Integrated pinned Lenis 1.3.30 (lerp: 0.085, syncTouch: false) in commit ae2bad6. Frame-by-frame wheel sampling (evidence/motion-overhaul/inertial-scroll/after.json) and 24 browser tests verified smooth decay, reverse scroll and mobile native touch; later mobile Lighthouse retest confirmed 100/100 performance.',
  ],
  header_control: [
    'Implementation & Accessibility',
    'OpenAI Codex (gpt sol 6.2 high)',
    'Owner specified a minimalist localized diamond pause/resume button to the right of EN RU KK on one header row, pausing ambient neural motion without breaking scroll storytelling.',
    'Implemented semantic button with EN/RU/KK labels, hover/focus tooltip and keyboard Enter/Space support (commit 5dc72cf). Verified 24/24 browser tests across 3 engines and single-row desktop layout; became the deployed production candidate.',
  ],
  production_qa: [
    'Testing & Launch Verification',
    'OpenAI Codex (terra 6.1 high)',
    'After uploading dist/ to InfinityFree via FileZilla, the owner requested full live verification of https://xjoyken.xo.je/ against the assignment checklist.',
    'Verified TLS 1.3 HTTPS, 37/38 byte-identical files (+ license LF/CRLF), all 18 main routes, 12 project reloads and axe checks. Surfaced two real hosting defects (missing HTTP->HTTPS redirect and provider 404); owner subsequently uploaded .htaccess (6fe7510) and retest verified 301 + custom HTTP 404.',
  ],
};

let body = '';
body += section(titles[0]) + md(read('docs/AI_EVIDENCE_SELECTION.md'), { stripFirstH1: true });

const allPairs = JSON.parse(read('evidence/ai-exchanges/16-direct-owner-exchanges.json'));
const pairs = selectedDirectIds.map((id) => allPairs.find((p) => p.id === id)).filter(Boolean);

body += section(titles[1]);
for (const p of pairs) {
  const [cat, toolModel, obj, evaluation] = directMeta[p.id];
  body += `<h2 class="exchange">${esc(p.id)} · ${esc(cat)}</h2>`;
  body += `<p><strong>Tool &amp; model:</strong> ${esc(toolModel)}<br><strong>Objective:</strong> ${esc(obj)}</p>`;
  for (const m of p.owner_messages) {
    body += block('ORIGINAL OWNER PROMPT · ' + (m.timestamp || 'timestamp recorded'), m.text, 'prompt');
  }
  body += block('PRESERVED ASSISTANT FINAL RESPONSE · ' + (p.assistant_final.timestamp || 'timestamp recorded'), p.assistant_final.text, 'response');
  body += `<div class="evaluation"><strong>Owner evaluation &amp; verification:</strong> ${esc(evaluation)}</div>`;
}

body += section(titles[2]);
const agents = [
  ['01-planning.md', 'Planning'],
  ['02-design.md', 'Planning & Design'],
  ['04-motion.md', 'Implementation'],
  ['05-qa.md', 'Testing & Debugging'],
  ['11-restore-motion.md', 'Refactoring & Performance Optimization'],
  ['08-review.md', 'Independent Review'],
  ['06-release-prep.md', 'Release Preparation'],
];
for (const [file, cat] of agents) {
  body += `<h2 class="exchange">${esc(file)} · ${esc(cat)}</h2>`;
  body += `<p><strong>Context:</strong> Native OpenAI Codex delegated specialist exchange (exact dispatch and final response preserved below).</p>`;
  body += block('PRESERVED DELEGATED RECORD · ORIGINAL CONTENT', read('evidence/ai-exchanges/' + file), 'response');
}

body += section(titles[3]) + '<p>Both independent code reviews are preserved verbatim below (with local absolute paths redacted).</p>';
for (const p of ['01-independent.md', '06-final-review-prompt.md', '06-final-independent-review.md', '06-final-review-supplement.md']) {
  body += `<h2 class="exchange">${esc(p)}</h2>` + block('PRESERVED INDEPENDENT REVIEW RECORD', read('evidence/code-review/' + p), 'response');
}

body += section(titles[4]) + md(read('docs/AGENTIC_REVIEW_DECISIONS.md'), { stripFirstH1: true });

const submissionCommit = process.env.SUBMISSION_COMMIT || 'HEAD';
const submissionTag = process.env.SUBMISSION_TAG || 'portfolio-tsis01-final-submission';

body +=
  section(titles[5]) +
  `<p><strong>Release identifiers:</strong> deployed website <code>5dc72cf64eb7b44a3dcc44c3f9aa67e703b87d45</code>; preserved hosting configuration <code>6fe7510178c5cbadb56920a6574eb24511bf354e</code>; final submission <code>${esc(submissionCommit)}</code> (tag <code>${esc(submissionTag)}</code>). Public URL: <a href="https://xjoyken.xo.je/">https://xjoyken.xo.je/</a>. Repository: <a href="https://github.com/XJoyken/portfolio-web">https://github.com/XJoyken/portfolio-web</a>.</p>` +
  '<p><strong>Transcript and privacy handling:</strong> Direct prompt/final-response pairs reproduce exact owner prompts and the subsequent assistant final responses (intermediate tool calls are omitted for readability). Internal Codex UI citation directives (<code>:codex-file-citation{...}</code>) were stripped for clean PDF presentation without altering response substance, and absolute local filesystem paths were replaced with <code>[redacted]</code>. Model names (<code>gpt sol 6.2 (high)</code> for code, <code>terra 6.1 (high)</code> for reporting/observation) are recorded directly from the owner\'s Codex configuration because raw exported rollout turns omit model metadata. No personal account, FTP or hosting passwords appear in any record.</p>';

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const footer = '<div style="font:8px Arial;width:100%;text-align:center;color:#637184"><span class="pageNumber"></span></div>';
const header = '<div style="font:8px Arial;width:100%;margin:0 18mm;color:#637184;border-bottom:1px solid #d9e0e9;padding-bottom:3px">TSIS 01 &nbsp; / &nbsp; AI WORKFLOW AND ENGINEERING EVIDENCE</div>';

async function make(map, outPath) {
  const toc =
    '<div class="toc"><h1>Contents</h1>' +
    titles.map((n, i) => `<div class="tocrow"><span>${i + 1}. ${esc(n)}</span><span>${map[n] || '–'}</span></div>`).join('') +
    '</div>';
  await page.setContent(
    '<!doctype html><html lang="en"><head><meta charset="utf-8"><style>' + css + '</style></head><body>' + cover + toc + body + '</body></html>',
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
  await make(map, '/tmp/tsis-ai-pass.pdf');
  const text = execFileSync('swift', ['-module-cache-path', '/tmp/swift-cache', root + 'scripts/extract-pdf-pages.swift', '/tmp/tsis-ai-pass.pdf'], {
    encoding: 'utf8',
    maxBuffer: 20_000_000,
  });
  const parts = text.split(/--- PAGE (\d+) ---/);
  const found = {};
  for (let j = 1; j < parts.length; j += 2) {
    const n = Number(parts[j]);
    if (n <= 2) continue;
    for (const t of titles) {
      if (!found[t] && parts[j + 1].split('\n').some((l) => l.trim() === t)) found[t] = n;
    }
  }
  if (Object.keys(found).length !== titles.length) throw Error('Missing heading ' + JSON.stringify(found));
  if (JSON.stringify(found) === JSON.stringify(map)) {
    map = found;
    break;
  }
  map = found;
}

const outPath = process.env.AI_OUT || root + 'submission/FINAL/03_AI_Evidence.pdf';
await make(map, outPath);
console.log(JSON.stringify({ outPath, map, redactions, direct: pairs.length, delegated: agents.length }));
await browser.close();
