/**
 * parse-catechism.mjs
 *
 * Parses catecism.txt into structured JSON following the content_units schema.
 * Also corrects OCR artifacts: spaces inserted mid-word (e.g. "famíli a" → "família").
 *
 * Usage: node scripts/parse-catechism.mjs
 * Output: src/data/catechism.json + scripts/corrections.log
 */

import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

// ---------------------------------------------------------------------------
// 1. Load Portuguese dictionary (base forms from hunspell .dic file)
// ---------------------------------------------------------------------------

const dicRaw = readFileSync(join(ROOT, 'node_modules/dictionary-pt/index.dic'), 'utf-8');
const DICT = new Set();
for (const line of dicRaw.split('\n')) {
  const word = line.split('/')[0].trim().toLowerCase();
  if (word.length > 0) DICT.add(word);
}

// Supplementary list: common inflected/theological forms not stored as base forms in hunspell.
const EXTRA = new Set([
  'suas', 'seus', 'nossa', 'nossas', 'nossos', 'minha', 'minhas', 'meus',
  'vossa', 'vossas', 'vossos', 'pela', 'pelas', 'pelo', 'pelos',
  'numa', 'numas', 'num', 'nuns', 'dessa', 'desse', 'desses', 'dessas',
  'daquela', 'daquele', 'daqueles', 'daquelas', 'nesta', 'neste', 'nestes',
  'nestas', 'todos', 'todas', 'muitos', 'muitas', 'outros', 'outras',
  'primeira', 'primeiras', 'segundo', 'segundos', 'segunda', 'segundas',
  'terceiro', 'terceiros', 'terceira', 'terceiras',
  'toda', 'cada', 'alguma', 'algumas', 'alguns', 'algum',
  'mesma', 'mesmas', 'mesmos', 'própria', 'próprias', 'próprios',
  'nova', 'novas', 'novos', 'antiga', 'antigas', 'antigos',
  'grande', 'grandes', 'santa', 'santas', 'santos', 'cristã', 'cristãs',
  'divina', 'divinas', 'divinos', 'humana', 'humanas', 'humanos',
  'espiritual', 'espirituais', 'universal', 'universais',
  'aquela', 'aquelas', 'aqueles', 'esta', 'estas', 'estes', 'esse', 'esses', 'essa', 'essas',
  'àquela', 'àquelas', 'àqueles', 'àquele', 'naquele', 'naquela', 'naqueles', 'naquelas',
  'disso', 'disto', 'nisso', 'nisto', 'isso', 'isto',
  'sendo', 'tendo', 'fazendo', 'dando', 'indo', 'feita', 'feitas', 'feitos',
  'salvo', 'salva', 'salvas', 'salvos',
  'está', 'estão', 'estava', 'estavam', 'esteve', 'estiveram',
  'vive', 'vivem', 'vivia', 'viviam',
  'tem', 'têm', 'tinha', 'tinham',
  'faz', 'fazem', 'fazia', 'faziam',
  'vem', 'vêm', 'veio', 'vieram',
  'põe', 'põem', 'pôs',
  'diz', 'dizem', 'disse',
  'vai', 'vão', 'foi', 'foram',
  'quer', 'querem', 'quis', 'quiseram',
  'pode', 'podem', 'pôde', 'puderam',
  'deve', 'devem',
  'torna', 'tornam', 'tornou', 'tornaram',
  'permanente', 'permanentes', 'livremente', 'plenamente', 'verdadeiramente',
  'santamente', 'unicamente', 'igualmente', 'principalmente', 'especialmente',
  'particularmente', 'completamente', 'certamente', 'finalmente', 'somente',
  'novamente', 'profundamente', 'intimamente', 'perfeitamente', 'integralmente',
  'continuamente', 'gradualmente', 'totalmente', 'essencialmente', 'realmente',
  'puramente', 'historicamente', 'definitivamente', 'progressivamente',
  // Common theological/religious words missing from base hunspell dictionary
  'sagrado', 'sagrada', 'sagrados', 'sagradas',
  'relação', 'relações', 'revelação', 'revelações',
  'ressurreição', 'ressurreições',
  'encarnação', 'concepção', 'salvação', 'encarnações',
  'oração', 'orações', 'adoração', 'glorificação', 'santificação',
  'comunhão', 'comunhões', 'redenção', 'redenções',
  'graça', 'graças', 'bênção', 'bênçãos', 'bênçãos',
  'filiação', 'vocação', 'vocações',
  // Words with -mento/-mente/-ção suffixes not in base dict
  'entendimento', 'conhecimento', 'pensamento', 'movimento',
  'mandamento', 'mandamentos', 'ensinamento', 'ensinamentos',
  'sacramento', 'sacramentos', 'sacramento',
  'julgamento', 'sofrimento', 'sofrimentos', 'sentimento', 'sentimentos',
  'cumprimento', 'crescimento', 'fundamento', 'fundamentos',
  'testemunho', 'testemunhos', 'sacramento', 'sacramentos',
]);

// Words that ARE in the dictionary but rarely appear as standalone words in
// formal Portuguese religious text — treat as potential OCR fragments.
const RARELY_STANDALONE = new Set([
  'manente', // almost always part of "permanente"
  'to',      // informal Brazilian Portuguese, not used standalone in CIC
]);

// Short words that are ALWAYS standalone (never merge into these from left).
const COMMON_SHORT = new Set([
  'a', 'e', 'o', 'é', 'em', 'de', 'da', 'do', 'no', 'na',
  'os', 'as', 'se', 'me', 'te', 'ao', 'à', 'um', 'ou', 'já',
  'si', 'eu', 'tu', 'in', 'bi', 'há',
]);

// ---------------------------------------------------------------------------
// 2. OCR correction helpers
// ---------------------------------------------------------------------------

/** Regex matching only Portuguese lowercase letters (including accented). */
const LOWER_ONLY = /^[a-záéíóúâêîôûãõüçàèìòùñ]+$/;
/** Regex matching Portuguese letters (upper or lower). */
const LETTERS_ONLY = /^[a-záéíóúâêîôûãõüçàèìòùñA-ZÁÉÍÓÚÂÊÎÔÛÃÕÜ]+$/;

/** Check if a string is a likely valid Portuguese word (base or common inflection). */
function isLikelyWord(w) {
  const wl = w.toLowerCase();
  // Words that look valid in dict but are OCR fragment indicators in this context
  if (RARELY_STANDALONE.has(wl)) return false;
  if (DICT.has(wl)) return true;
  if (EXTRA.has(wl)) return true;
  if (COMMON_SHORT.has(wl)) return true;

  const len = wl.length;
  if (len < 2) return false;

  // Plural -s → check singular base form
  if (wl.endsWith('s') && len > 2 && DICT.has(wl.slice(0, -1))) return true;
  // Plural -es → check base
  if (wl.endsWith('es') && len > 3 && DICT.has(wl.slice(0, -2))) return true;
  // Plural -ões → singular -ão
  if (wl.endsWith('ões') && len > 4 && DICT.has(wl.slice(0, -3) + 'ão')) return true;
  // Plural -ães → singular -ão
  if (wl.endsWith('ães') && len > 4 && DICT.has(wl.slice(0, -3) + 'ão')) return true;
  // Feminine -as → masculine -o
  if (wl.endsWith('as') && len > 3 && DICT.has(wl.slice(0, -2) + 'o')) return true;
  // Feminine -a → masculine -o
  if (wl.endsWith('a') && len > 3 && DICT.has(wl.slice(0, -1) + 'o')) return true;
  // Adverb in -mente: remove suffix, check adjective stem
  if (wl.endsWith('mente') && len > 7) {
    const stem = wl.slice(0, -5);
    if (DICT.has(stem)) return true;
    if (DICT.has(stem + 'e')) return true; // e.g. livremente → livre
    if (DICT.has(stem + 'o')) return true;
  }
  // Regular -er verb: 3rd person present ends in -e → infinitive -er
  if (wl.endsWith('e') && len > 3 && DICT.has(wl.slice(0, -1) + 'er')) return true;
  // Regular -ar verb: 3rd person present ends in -a → infinitive -ar
  if (wl.endsWith('a') && len > 3 && DICT.has(wl.slice(0, -1) + 'ar')) return true;
  // Regular -ir verb: 3rd person present ends in -e → infinitive -ir
  if (wl.endsWith('e') && len > 3 && DICT.has(wl.slice(0, -1) + 'ir')) return true;

  return false;
}

/**
 * Tokenize a raw word token into { before, letters, after }
 * where before/after contain non-letter punctuation and letters contains only letters.
 * Example: "famíli" → { before: '', letters: 'famíli', after: '' }
 * Example: "a,"    → { before: '', letters: 'a', after: ',' }
 * Example: "(Cf."  → { before: '(', letters: 'Cf', after: '.' }
 */
function splitToken(raw) {
  const m = raw.match(/^([^a-záéíóúâêîôûãõüçàèìòùñA-ZÁÉÍÓÚÂÊÎÔÛÃÕÜ]*)([a-záéíóúâêîôûãõüçàèìòùñA-ZÁÉÍÓÚÂÊÎÔÛÃÕÜ]+)([^a-záéíóúâêîôûãõüçàèìòùñA-ZÁÉÍÓÚÂÊÎÔÛÃÕÜ]*)$/);
  if (m) return { before: m[1], letters: m[2], after: m[3], raw };
  return { before: '', letters: '', after: raw, raw }; // no letters (e.g. pure punctuation)
}

/** Decide if the space between left letters and right letters should be removed. */
function shouldMerge(leftLetters, rightLetters) {
  const L = leftLetters.toLowerCase();
  const R = rightLetters.toLowerCase();

  // Both sides must be letter sequences only (after stripping punct, already ensured by caller)
  if (!LOWER_ONLY.test(L) || !LOWER_ONLY.test(R)) return false;

  const combined = L + R;

  // Rule 1a: single non-standalone left letter — only merge if combined is a valid word.
  // (e.g. "s eus → seus", "F ortalecidos → Fortalecidos")
  if (L.length === 1 && !COMMON_SHORT.has(L)) {
    if (!isLikelyWord(combined)) return false;
    return true;
  }

  // Rule 1b: single non-standalone right letter — only merge if combined is a valid word
  // and left is not a standalone function word (prepositions/articles should not absorb letters).
  // (e.g. "famíli a → família" is handled by Rule 2; "s i → si" handled here)
  if (R.length === 1 && !COMMON_SHORT.has(R)) {
    if (COMMON_SHORT.has(L)) return false; // never merge preposition/article + single letter
    if (!isLikelyWord(combined)) return false;
    return true;
  }

  // Rule 2: combined is valid AND left is NOT → merge
  if (isLikelyWord(combined) && !isLikelyWord(L)) return true;

  // Rule 3: combined is valid AND right is NOT → merge
  if (isLikelyWord(combined) && !isLikelyWord(R)) return true;

  // Rule 4: very short left (2 chars), not standalone, combined is a likely valid word
  if (L.length === 2 && !COMMON_SHORT.has(L) && !isLikelyWord(L) && isLikelyWord(combined)) return true;

  // Rule 5: -ão split pattern — left ends in 'ã' and right is 'o' (e.g. "relaçã o" → "relação")
  // The -ão ending is extremely common in Portuguese nouns; this split is unambiguous.
  if (L.endsWith('ã') && R === 'o') return true;

  // Rule 6: short left fragment (≤ 4 chars) that is in RARELY_STANDALONE combined with
  // an invalid right fragment → merge (e.g. "per manente" → "permanente")
  if (L.length <= 4 && RARELY_STANDALONE.has(L) && isLikelyWord(combined) && !isLikelyWord(R)) return true;
  if (L.length <= 4 && RARELY_STANDALONE.has(L) && isLikelyWord(combined) && !isLikelyWord(L)) return true;

  return false;
}

/**
 * Fix OCR mid-word spaces in a paragraph text.
 * Returns { fixed: string, corrections: string[] }.
 *
 * Strategy:
 * 1. Split text into raw space-separated tokens
 * 2. For each pair of adjacent tokens, extract their letter bodies (stripping punct)
 * 3. If shouldMerge → join the letter bodies, keeping surrounding punctuation
 * 4. Run up to 3 passes to handle chained splits (e.g., "a b c" → "ab c" → "abc")
 */
function fixOCR(text) {
  const corrections = [];

  // Parse tokens into { before, letters, after, raw }
  let tokens = text.split(' ').map(splitToken);

  const MAX_PASSES = 3;
  for (let pass = 0; pass < MAX_PASSES; pass++) {
    const next = [];
    let changed = false;
    let i = 0;

    while (i < tokens.length) {
      const cur = tokens[i];
      const nxt = tokens[i + 1];

      // We can only attempt a merge if:
      // - both tokens have letter content
      // - cur has no trailing punctuation (it's a clean fragment)
      // - nxt has no leading punctuation
      if (
        nxt &&
        cur.letters &&
        nxt.letters &&
        cur.after === '' &&
        nxt.before === ''
      ) {
        if (shouldMerge(cur.letters, nxt.letters)) {
          // Reconstruct: preserve leading punct from cur and trailing punct from nxt
          const mergedLetters = cur.letters + nxt.letters;
          const mergedRaw = cur.before + mergedLetters + nxt.after;
          corrections.push(`"${cur.letters} ${nxt.letters}" → "${mergedLetters}"`);
          next.push({ before: cur.before, letters: mergedLetters, after: nxt.after, raw: mergedRaw });
          i += 2;
          changed = true;
          continue;
        }
      }

      next.push(cur);
      i++;
    }

    tokens = next;
    if (!changed) break;
  }

  return { fixed: tokens.map(t => t.raw).join(' '), corrections };
}

// ---------------------------------------------------------------------------
// 3. Structural heading detection
// ---------------------------------------------------------------------------

/**
 * Detect an ALL-CAPS phrase at the very end of a text block.
 * These are sub-headings like "RESUMINDO", "DOGMA DA SANTÍSSIMA TRINDADE",
 * "ACIMA DE TUDO A CARIDADE" that appear after ) or . at end of a paragraph.
 * Returns { headingText, cutAt } or null.
 */
function detectCapsSuffix(text) {
  const lastParen = text.lastIndexOf(')');
  const lastPeriod = text.lastIndexOf('.');
  const lastSep = Math.max(lastParen, lastPeriod);
  if (lastSep === -1 || lastSep >= text.length - 5) return null;

  // Walk forward from after the separator, skipping whitespace and any closing
  // quotation mark that belongs to the body (e.g. '."  A FÉ' → skip the '"')
  let pos = lastSep + 1;
  while (pos < text.length && text[pos] === ' ') pos++;
  if (pos < text.length && /["']/.test(text[pos])) pos++; // closing quote belongs to body
  while (pos < text.length && text[pos] === ' ') pos++;

  const after = text.slice(pos);
  if (after.length < 3) return null;

  // Every word in the suffix must be entirely uppercase Portuguese (accented chars allowed)
  const words = after.split(/\s+/).filter(Boolean);
  if (words.length < 2) return null;

  const UPPER_WORD = /^[A-ZÁÉÍÓÚÂÊÎÔÛÃÕÜÇÀ"'()[\],.;:0-9-]+$/;
  if (!words.every(w => UPPER_WORD.test(w))) return null;

  return { headingText: after.trim(), cutAt: pos };
}

/**
 * Primary structural heading keywords — always appear only as section dividers in CIC.
 * Case-sensitive: "CAPÍTULO" (heading) vs "capítulo" (word in paragraph text).
 */
const PRIMARY_HEADING_RE = /(CAPÍTULO\s|ARTIGO\s|PAR[ÁA]GRAFO\s+\d|(?:PRIMEIRA|SEGUNDA|TERCEIRA|QUARTA|QUINTA|SEXTA)\s+(?:PARTE|SE[ÇC][ÃA]O)|RESUMINDO(?:\s|$))/;

/**
 * Extract a structural heading appended to the end of a paragraph body.
 * Returns { body, headingText } where headingText is null if no heading found.
 *
 * In catecism.txt, headings appear inline at the end of the previous paragraph.
 * E.g.: "...sentido último de sua vida. CAPÍTULO I O HOMEM É "CAPAZ" DE DEUS"
 */
function extractHeading(bodyText) {
  // 1. Primary keywords: CAPÍTULO, ARTIGO, PARÁGRAFO N, PRIMEIRA/SEGUNDA PARTE/SEÇÃO, RESUMINDO
  const m = PRIMARY_HEADING_RE.exec(bodyText);
  if (m) {
    let splitAt = m.index;
    while (splitAt > 0 && bodyText[splitAt - 1] === ' ') splitAt--;
    return {
      body: bodyText.slice(0, splitAt).trim(),
      headingText: bodyText.slice(splitAt).trim(),
    };
  }

  // 2. ALL-CAPS phrase (≥2 words) after a closing ) or . — catches sub-labels like
  //    "ACIMA DE TUDO A CARIDADE", "DOGMA DA SANTÍSSIMA TRINDADE", "DEUS ELEGE ABRAÃO"
  const caps = detectCapsSuffix(bodyText);
  if (caps) {
    return {
      body: bodyText.slice(0, caps.cutAt).trim(),
      headingText: caps.headingText,
    };
  }

  return { body: bodyText, headingText: null };
}

// ---------------------------------------------------------------------------
// 4. Parse catecism.txt
// ---------------------------------------------------------------------------

const rawText = readFileSync(join(ROOT, 'catecism.txt'), 'utf-8');
const rawLines = rawText.split('\n');

/** Match §NUMBER at start of line. */
const PARA_RE = /^§(\d+)(.*)/s;

const records = [];
const allCorrections = [];

let lastMainParaNum = 0;
const subItemCounters = {};

for (const rawLine of rawLines) {
  const line = rawLine.trim();
  if (!line) continue;

  const match = line.match(PARA_RE);
  if (!match) continue;

  const numStr = match[1];
  const num = parseInt(numStr, 10);
  const rawBody = match[2].trim();

  if (!rawBody) continue;

  // Fix OCR artifact: paragraph number merged with list item digit.
  // E.g. §1121 when last paragraph was §111 → actual §112 with body "1. ..."
  // Detection: first (N-1) digits equal lastMainParaNum+1, last digit is the list item.
  let actualNum = num;
  let adjustedBody = rawBody;

  if (num > lastMainParaNum + 1 && numStr.length >= 4) {
    const possiblePara = parseInt(numStr.slice(0, -1), 10);
    if (possiblePara === lastMainParaNum + 1) {
      const listDigit = numStr.slice(-1);
      actualNum = possiblePara;
      adjustedBody = listDigit + rawBody; // e.g. "1" + ". Prestar..." → "1. Prestar..."
    }
  }

  // Classify: sub-item if number jumps back to ≤ 9 after a larger paragraph
  const isSubItem = actualNum <= 9 && actualNum < lastMainParaNum;

  if (!isSubItem) {
    lastMainParaNum = actualNum;
  }

  // Extract structural heading BEFORE OCR correction.
  // Headings are ALL-CAPS and rarely have mid-word space errors; applying OCR
  // to them can cause false merges (e.g. Roman numeral "I" + article "O" → "IO").
  const { body: rawBodyOnly, headingText } = extractHeading(adjustedBody);

  // Apply OCR correction only to the paragraph body text
  const { fixed: bodyFinal, corrections } = fixOCR(rawBodyOnly);
  if (corrections.length > 0) {
    const ref = isSubItem ? `sub-${lastMainParaNum}-${actualNum}` : `§${actualNum}`;
    allCorrections.push(`[${ref}] ${corrections.join(' | ')}`);
  }

  if (isSubItem) {
    const parentPad = String(lastMainParaNum).padStart(4, '0');
    const key = `${lastMainParaNum}`;
    subItemCounters[key] = (subItemCounters[key] || 0) + 1;
    const subIdx = subItemCounters[key];

    records.push({
      id: `cic-sub-${parentPad}-${subIdx}`,
      type: 'catechism_sub_item',
      source_reference: `CIC §${lastMainParaNum} (sub ${subIdx})`,
      parent_reference: `CIC §${lastMainParaNum}`,
      body_text: bodyFinal,
      author: null,
      tags: [],
    });

    if (headingText) {
      records.push({
        id: `cic-heading-after-sub-${parentPad}-${subIdx}`,
        type: 'catechism_heading',
        source_reference: `CIC §${lastMainParaNum} (sub ${subIdx}) → heading`,
        body_text: headingText,
        author: null,
        tags: [],
      });
    }
  } else {
    const pad = String(actualNum).padStart(4, '0');

    records.push({
      id: `cic-${pad}`,
      type: 'catechism_paragraph',
      source_reference: `CIC §${actualNum}`,
      body_text: bodyFinal,
      author: null,
      tags: [],
    });

    if (headingText) {
      records.push({
        id: `cic-heading-after-${pad}`,
        type: 'catechism_heading',
        source_reference: `CIC §${actualNum} → heading`,
        body_text: headingText,
        author: null,
        tags: [],
      });
    }
  }
}

// ---------------------------------------------------------------------------
// 4. Write outputs
// ---------------------------------------------------------------------------

const outputPath = join(ROOT, 'src', 'data', 'catechism.json');
writeFileSync(outputPath, JSON.stringify(records, null, 2), 'utf-8');

const logPath = join(ROOT, 'scripts', 'corrections.log');
const nParagraphs = records.filter(r => r.type === 'catechism_paragraph').length;
const nSubItems   = records.filter(r => r.type === 'catechism_sub_item').length;
const nHeadings   = records.filter(r => r.type === 'catechism_heading').length;

const logHeader = [
  `OCR Correction Log — ${new Date().toISOString()}`,
  `Total records: ${records.length}`,
  `Paragraphs: ${nParagraphs}`,
  `Sub-items:  ${nSubItems}`,
  `Headings:   ${nHeadings}`,
  `Total OCR corrections applied: ${allCorrections.length}`,
  '',
  '--- Corrections ---',
  '',
];
writeFileSync(logPath, logHeader.join('\n') + allCorrections.join('\n'), 'utf-8');

console.log(`✓ Parsed ${records.length} records`);
console.log(`  - Paragraphs: ${nParagraphs}`);
console.log(`  - Sub-items:  ${nSubItems}`);
console.log(`  - Headings:   ${nHeadings}`);
console.log(`✓ OCR corrections applied: ${allCorrections.length}`);
console.log(`✓ Output: src/data/catechism.json`);
console.log(`✓ Log:    scripts/corrections.log`);
