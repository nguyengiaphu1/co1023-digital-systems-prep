// Automated Node.js Validation Suite for CO1023 Digital Systems Question Bank, SVGs & Generators
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const sandbox = { window: {} };
sandbox.globalThis = sandbox;
sandbox.self = sandbox.window;

const files = [
  'js/svg-diagrams.js',
  'js/data-ic-guide.js',
  'js/data-part1.js',
  'js/data-part2.js',
  'js/data-part3.js',
  'js/data-part4.js',
  'js/generator.js'
];

for (const f of files) {
  const code = fs.readFileSync(path.join(root, f), 'utf8');
  vm.runInNewContext(code, sandbox, { filename: f });
}

const w = sandbox.window;
const allQ = [
  ...w.DS_QUESTIONS_P1,
  ...w.DS_QUESTIONS_P2,
  ...w.DS_QUESTIONS_P3,
  ...w.DS_QUESTIONS_P4
];

const errors = [];
console.log(`Loaded ${allQ.length} static questions across ${w.DS_CATEGORIES.length} categories.`);
console.log(`Loaded ${w.DS_GUIDE.ics.length} ICs, ${w.DS_GUIDE.traps.length} traps, ${w.DS_GUIDE.formulas.length} formula groups.`);

if (allQ.length !== 200) errors.push(`Expected 200 questions, got ${allQ.length}`);

const ids = new Set();
const catCounts = {};
let exam2024Count = 0;
let svgCount = 0;
let blindICCount = 0;
let trapCount = 0;
let pdfFixedCount = 0;

for (const q of allQ) {
  if (ids.has(q.id)) errors.push(`Duplicate question ID: ${q.id}`);
  ids.add(q.id);
  catCounts[q.cat] = (catCounts[q.cat] || 0) + 1;
  if (q.isExam2024) exam2024Count++;
  if (q.diagram) svgCount++;
  if (q.isBlindIC) blindICCount++;
  if (q.isTrap) trapCount++;
  if (q.pdfFixed) pdfFixedCount++;

  if (!q.stem || q.stem.trim().length < 10) errors.push(`Q${q.id}: invalid stem`);
  if (!Array.isArray(q.options) || q.options.length !== 4) errors.push(`Q${q.id}: must have 4 options`);
  else {
    const uniq = new Set(q.options.map((o) => o.trim()));
    if (uniq.size !== 4) errors.push(`Q${q.id}: duplicate option text: ${JSON.stringify(q.options)}`);
  }
  if (typeof q.answer !== 'number' || q.answer < 0 || q.answer > 3) errors.push(`Q${q.id}: invalid answer ${q.answer}`);
  if (!q.exp || !q.exp.core || !q.exp.tip) errors.push(`Q${q.id}: missing explanation core/tip`);
  if (q.diagram) {
    const svg = w.DS_SVG.get(q.diagram);
    if (!svg || !svg.startsWith('<svg')) errors.push(`Q${q.id}: diagram ${JSON.stringify(q.diagram)} failed to render SVG`);
  }
}

// Validate IDs are 1..200 with no gaps
for (let i = 1; i <= allQ.length; i++) {
  if (!ids.has(i)) errors.push(`Missing ID ${i}`);
}

// Stress-test all 10 procedural generators (50 runs each = 500 generated problems!)
let genRuns = 0;
for (const gtype of w.DS_GENERATOR.types) {
  for (let i = 0; i < 50; i++) {
    const gq = w.DS_GENERATOR.generate(gtype.id);
    genRuns++;
    if (!gq || !gq.stem || gq.stem.includes('undefined') || gq.stem.includes('NaN')) {
      errors.push(`Generator ${gtype.id} bad stem: ${gq && gq.stem}`);
    }
    if (!Array.isArray(gq.options) || gq.options.length !== 4 || new Set(gq.options).size !== 4) {
      errors.push(`Generator ${gtype.id} bad options: ${JSON.stringify(gq && gq.options)}`);
    }
    if (typeof gq.answer !== 'number' || gq.answer < 0 || gq.answer > 3) {
      errors.push(`Generator ${gtype.id} bad answer: ${gq && gq.answer}`);
    }
    if (gq.diagram) {
      const svg = w.DS_SVG.get(gq.diagram);
      if (!svg || !svg.startsWith('<svg')) errors.push(`Generator ${gtype.id} failed to render SVG`);
    }
  }
}

console.log('Category breakdown:', catCounts);
console.log(`Stats: Exam2024=${exam2024Count}, SVG=${svgCount}, BlindIC=${blindICCount}, Traps=${trapCount}, PDFFixed=${pdfFixedCount}`);
console.log(`Stress-tested ${genRuns} dynamically generated problems across ${w.DS_GENERATOR.types.length} generators.`);

if (errors.length) {
  console.error('VALIDATION FAILED with', errors.length, 'errors:');
  for (const e of errors.slice(0, 20)) console.error(' -', e);
  process.exit(1);
} else {
  console.log('ALL VALIDATIONS PASSED WITH 0 ERRORS!');
}
