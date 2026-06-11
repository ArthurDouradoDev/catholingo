// Acesso ao Catecismo completo (src/data/catechism.json) para o Modo Clássico.
// O JSON já está em ordem de documento (parágrafos, títulos e sub-itens
// intercalados), então a leitura usa a ordem do arquivo diretamente.
// Usado apenas em Server Components: o JSON (1,8 MB) nunca vai ao cliente.

import catechism from '@/data/catechism.json';

export interface CatechismRecord {
  id: string;
  type: 'catechism_paragraph' | 'catechism_sub_item' | 'catechism_heading';
  source_reference: string;
  body_text: string;
  author: string | null;
  tags: string[];
  parent_reference?: string;
}

const records = catechism as CatechismRecord[];

export const TOTAL_PARAGRAPHS = 2865;

/** Número do § de um registro de parágrafo (cic-NNNN). */
function paragraphNumber(r: CatechismRecord): number | null {
  const m = r.id.match(/^cic-(\d{4})$/);
  return m ? parseInt(m[1], 10) : null;
}

const indexByParagraph = new Map<number, number>();
records.forEach((r, i) => {
  const num = paragraphNumber(r);
  if (num != null) indexByParagraph.set(num, i);
});

/**
 * Índice de início da "página" que abre no §from: inclui o título que
 * introduz o §from (registro heading imediatamente anterior), se houver.
 */
function pageStartIndex(from: number): number {
  const idx = indexByParagraph.get(from);
  if (idx == null) return records.length;
  let start = idx;
  while (start > 0 && records[start - 1].type === 'catechism_heading') start -= 1;
  return start;
}

export interface CatechismPage {
  items: CatechismRecord[];
  from: number;
  to: number;
  prev: number | null;
  next: number | null;
}

export function getPage(from: number, count = 12): CatechismPage {
  const clamped = Math.min(Math.max(1, from), TOTAL_PARAGRAPHS);
  const start = pageStartIndex(clamped);
  const nextFrom = clamped + count;
  const end = nextFrom > TOTAL_PARAGRAPHS ? records.length : pageStartIndex(nextFrom);
  return {
    items: records.slice(start, end),
    from: clamped,
    to: Math.min(nextFrom - 1, TOTAL_PARAGRAPHS),
    prev: clamped > 1 ? Math.max(1, clamped - count) : null,
    next: nextFrom <= TOTAL_PARAGRAPHS ? nextFrom : null,
  };
}

function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

export interface SearchHit {
  num: number;
  reference: string;
  snippet: string;
}

/** Busca acento-insensível nos parágrafos. Retorna até `limit` resultados. */
export function searchParagraphs(query: string, limit = 30): SearchHit[] {
  const q = normalize(query.trim());
  if (q.length < 3) return [];
  const hits: SearchHit[] = [];
  for (const r of records) {
    const num = paragraphNumber(r);
    if (num == null) continue;
    const pos = normalize(r.body_text).indexOf(q);
    if (pos === -1) continue;
    const start = Math.max(0, pos - 60);
    const snippet =
      (start > 0 ? '…' : '') +
      r.body_text.slice(start, pos + q.length + 90).trim() +
      '…';
    hits.push({ num, reference: r.source_reference, snippet });
    if (hits.length >= limit) break;
  }
  return hits;
}

/** Atalhos para as quatro partes do Catecismo. */
export const PARTS = [
  { label: 'Parte I — A Profissão da Fé', from: 26 },
  { label: 'Parte II — A Celebração do Mistério Cristão', from: 1066 },
  { label: 'Parte III — A Vida em Cristo', from: 1691 },
  { label: 'Parte IV — A Oração Cristã', from: 2558 },
];
