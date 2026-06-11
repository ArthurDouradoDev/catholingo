// Gera src/data/lessonContent.json a partir de src/data/catechism.json e das
// fontes curadas em scripts/lesson-sources.mjs.
//
// Uso: node scripts/build-lessons.mjs
//
// Regras:
// - Falha alto se um § referenciado não existir no catechism.json.
// - Remove os sufixos "(Parágrafo(s) relacionado(s) ...)" do texto de leitura.
// - Aplica as correções de OCR listadas em lesson-sources.mjs (somente nos §§ usados).

import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { lessonSources, corrections } from './lesson-sources.mjs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const catechismPath = path.join(root, 'src', 'data', 'catechism.json');
const outPath = path.join(root, 'src', 'data', 'lessonContent.json');

const catechism = JSON.parse(readFileSync(catechismPath, 'utf8'));
const byNumber = new Map(
  catechism
    .filter((r) => r.type === 'catechism_paragraph')
    .map((r) => [parseInt(r.id.slice(4), 10), r]),
);

const RELATED_RE = /\s*\(Parágrafos?\s+[Rr]elacionados?:?\s*[\d,\s.-]+\)\s*/g;

function cleanText(num, raw, trimFrom) {
  let text = raw.replace(RELATED_RE, ' ');
  for (const [from, to, all] of corrections[num] ?? []) {
    if (all === 'all') {
      text = text.split(from).join(to);
    } else {
      if (!text.includes(from)) {
        throw new Error(`Correção não aplicável em §${num}: "${from}" não encontrado`);
      }
      text = text.replace(from, to);
    }
  }
  if (trimFrom) {
    const idx = text.indexOf(trimFrom);
    if (idx === -1) throw new Error(`trimFrom não encontrado em §${num}: "${trimFrom}"`);
    text = text.slice(0, idx);
  }
  return text.replace(/\s{2,}/g, ' ').trim().replace(/[:;,]$/, '.');
}

const output = {};
let unitCount = 0;

for (const lesson of lessonSources) {
  const steps = lesson.steps.map((step) => ({
    title: step.title,
    intro: step.intro ?? null,
    units: step.units.map((u) => {
      unitCount += 1;
      if (u.cic != null) {
        const record = byNumber.get(u.cic);
        if (!record) throw new Error(`§${u.cic} não existe no catechism.json (lição ${lesson.lessonId})`);
        return {
          type: 'catechism_paragraph',
          reference: record.source_reference,
          text: cleanText(u.cic, record.body_text, u.trimFrom),
          author: null,
        };
      }
      return {
        type: u.author ? 'saint_quote' : 'historical_fact',
        reference: u.reference ?? null,
        text: u.text,
        author: u.author ?? null,
      };
    }),
  }));

  output[lesson.lessonId] = { steps, connections: lesson.connections };
}

writeFileSync(outPath, JSON.stringify(output, null, 2) + '\n', 'utf8');
console.log(
  `OK: ${Object.keys(output).length} lições, ${unitCount} unidades de conteúdo -> ${path.relative(root, outPath)}`,
);
