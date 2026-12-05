import { readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const [candidate, qaDirectory] = process.argv.slice(2);
if (!/^[a-f0-9]{40}$/.test(candidate ?? '') || !qaDirectory) {
  throw new Error('Usage: node scripts/assemble-drafts.mjs COMMIT QA_DIR');
}
const qa = resolve(qaDirectory);
const heading = (text) => ({ style: 'heading', text });
const body = (text) => ({ style: 'body', text });
const code = (text) => ({ style: 'code', text });
const page = { style: 'page', text: '' };
const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf-8');

const reflection = (await read('docs/REFLECTION_DRAFT.md')).trim().split(/\n\s*\n/).filter((item) => !item.startsWith('#'));
const resolution = (await read('evidence/code-review/05-motion-overhaul-resolution.md')).trim();
const results = 'evidence/motion-overhaul/after/final';
const lab = JSON.parse(await read(`${results}/lighthouse/summary.json`));
const browserLog = await read(`${results}/browser.log`);
const nodeLog = await read(`${results}/test.log`);
const nodePasses = Number(/^ℹ pass (\d+)$/m.exec(nodeLog)?.[1]);
const browserPasses = Number(/^ℹ pass (\d+)$/m.exec(browserLog)?.[1]);
if (!nodePasses || !browserPasses || !/^ℹ fail 0$/m.test(nodeLog) || !/^ℹ fail 0$/m.test(browserLog) || !lab.passes) {
  throw new Error('Run the final browser suite and mobile lab checks before assembling the release drafts');
}
const date = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Almaty' }).format(new Date());
const report = {
  title: 'Portfolio report',
  subtitle: 'Personal portfolio · Даниел Абдурахманов · Local release candidate',
  date,
  blocks: [
    heading('Scope and current status'),
    body('The portfolio presents approved education, six courses, four engineering projects, the primary technology stack, competitions, interests, future direction and public contacts. It includes 21 HTML documents across English, Russian and Kazakh. Owner review of the English and Kazakh translations and name spellings is pending.'),
    code(`Candidate ${candidate}\n${date} local build · Public URL pending`),
    heading('T1 · Requirements and iterations'),
    body('The requirements baseline contains 11 functional requirements, eight nonfunctional requirements, eight user stories, 19 acceptance criteria and a prioritized backlog. A working static version precedes the motion overhaul in Git. Teacher checkpoint notes are pending.'),
    heading('T2 · Content, assets and privacy'),
    body('Appendix A supplies the personal facts and contact destinations. The portfolio uses original conceptual SVGs, local code and system fonts. The release has no external subresource requests. GitHub, LinkedIn and email are explicit visitor actions. InfinityFree platform verification and its cookies require owner review when confirming the privacy wording.'),
    heading('T3–T5 · Architecture, build and localization'),
    body('The shared typed Astro templates retain every locale, project and privacy route. The desktop Three.js network morphs from a cloud to a lattice and layers, then aligns with the Education timeline. Compact devices use a scroll-linked local SVG. Reduced motion and graphics failure use the static projection.'),
    body('The locked Astro 7.4.14 build prerenders all 21 documents. Its assets are local, and the desktop WebGL and GSAP bundles load conditionally. The first Node prototype remains available in Git and as a captured build.'),
    page,
    heading('T6 · Verification'),
    body(`All ${nodePasses} Node cases and strict TypeScript passed. Playwright recorded ${browserPasses} passing checks including the three engine groups. The layout matrix covered six widths from 320 to 1920 CSS px. axe found zero critical or serious issues in the scanned pages. Forms are N/A.`),
    body(`Three mobile Lighthouse runs gave median performance ${lab.median.performance}/100, LCP ${lab.median.lcpMs} ms and CLS ${lab.median.cls}. These are local lab measurements. Hosted HTTPS and an independent participant test remain pending.`),
    heading('T7 · AI use and independent review'),
    body('Separate agents studied references, implemented the network and critiqued two frozen candidates using real scrolling and video. The refinements improved contrast, pacing, project reveals and the Education handoff. Owner review dispositions remain pending.'),
    code(resolution),
    heading('T8 · Delivery and publication'),
    body('The package contains a source archive, a cloneable Git bundle, the release upload ZIP, checksums and the current Demo draft. InfinityFree deployment and hosted smoke tests are pending. The provider runbook covers htdocs, direct free-subdomain HTTPS, the platform browser gate and rollback.'),
    heading('Project references'),
    code('docs/MASTER_BRIEF.md · docs/REQUIREMENTS.md · docs/TRACEABILITY.md\ndocs/MOTION_DESIGN.md · docs/TEST_PLAN.md · docs/HUMAN_ACTIONS.md\nevidence/motion-overhaul/ · evidence/code-review/ · docs/DEPLOYMENT.md'),
    page,
    heading('Owner reflection draft'),
    ...reflection.map((paragraph) => ({ style: 'compact', text: paragraph.replace(/^>\s?/gm, '') })),

  ],
};

const directory = new URL('../evidence/ai-exchanges/', import.meta.url);
const records = (await readdir(directory)).sort();
const evidence = {
  title: 'AI evidence',
  subtitle: 'Private academic draft · Original local records and provenance',
  date,
  blocks: [
    heading('Scope'),
    body('This draft compiles the actual locally preserved kickoff, native agent prompts and responses, and relevant recorded observations. Line breaks may wrap in PDF. The source records are in evidence/ai-exchanges. The first usable output is separately preserved as evidence/iterations/01-prototype.zip.'),
    body('The exact prompts and available answers were recorded as exposed in the session. Owner dispositions, teacher checkpoints, a separate manual visitor test and any additional human-to-AI transcript requirement await real evidence.'),
    code(`Candidate ${candidate}`),
  ],
};
for (const record of records) {
  evidence.blocks.push(heading(record), code((await read(`evidence/ai-exchanges/${record}`)).trimEnd()));
}
await Promise.all([
  writeFile(resolve(qa, 'report.json'), JSON.stringify({
    ...report,
    blocks: report.blocks.map((block) => block.style === 'body' ? { ...block, style: 'compact' } : block),
  })),
  writeFile(resolve(qa, 'ai-evidence.json'), JSON.stringify(evidence)),
]);
