// Modo Clássico: leitura contínua do Catecismo da Igreja Católica.
// Server Component: o JSON completo (1,8 MB) fica no servidor; o cliente
// recebe apenas a página pedida (?de=N) ou os resultados da busca (?q=...).

import Link from 'next/link';
import { getPage, searchParagraphs, PARTS, TOTAL_PARAGRAPHS } from '@/lib/catechism';

interface LeituraProps {
  searchParams: Promise<{ de?: string; q?: string }>;
}

export default async function LeituraPage({ searchParams }: LeituraProps) {
  const { de, q } = await searchParams;
  const query = q?.trim() ?? '';
  const from = Math.max(1, Math.min(parseInt(de ?? '1', 10) || 1, TOTAL_PARAGRAPHS));

  const hits = query ? searchParagraphs(query) : null;
  const page = query ? null : getPage(from);

  return (
    <main className="parchment-texture min-h-screen pb-32">
      <div className="max-w-xl mx-auto px-5 pt-12">
        <header className="text-center mb-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-[var(--gold-deep)] mb-1">
            Modo Clássico
          </p>
          <h1 className="text-2xl font-bold serif-title text-[var(--text-charcoal)]">
            Catecismo da Igreja Católica
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1">
            §1 a §{TOTAL_PARAGRAPHS}, texto integral
          </p>
        </header>

        {/* Busca e salto para § */}
        <div className="flex gap-2 mb-4">
          <form action="/leitura" className="flex-1 relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] text-[20px]">
              search
            </span>
            <input
              type="text"
              name="q"
              defaultValue={query}
              placeholder="Buscar no Catecismo…"
              className="w-full pl-10 pr-3 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm outline-none focus:border-[var(--marian-blue)] shadow-sm"
            />
          </form>
          <form action="/leitura" className="relative w-28">
            <input
              type="number"
              name="de"
              min={1}
              max={TOTAL_PARAGRAPHS}
              placeholder="Ir p/ §"
              className="w-full px-3 py-2.5 rounded-xl border border-[var(--border)] bg-white text-sm outline-none focus:border-[var(--marian-blue)] shadow-sm"
            />
          </form>
        </div>

        {/* Atalhos das partes */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {PARTS.map((part, i) => (
            <Link
              key={part.from}
              href={`/leitura?de=${part.from}`}
              className="px-3 py-1.5 rounded-full bg-white border border-[var(--border)] text-[11px] font-bold text-[var(--marian-blue)] hover:border-[var(--marian-blue)] transition-colors shadow-sm"
              title={part.label}
            >
              Parte {['I', 'II', 'III', 'IV'][i]}
            </Link>
          ))}
        </div>

        {/* Resultados da busca */}
        {hits && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-sm font-bold text-[var(--text-charcoal)]">
                {hits.length === 0
                  ? 'Nenhum resultado'
                  : `${hits.length}${hits.length >= 30 ? '+' : ''} resultado${hits.length === 1 ? '' : 's'} para “${query}”`}
              </h2>
              <Link
                href="/leitura"
                className="text-xs font-bold text-[var(--marian-blue)] uppercase tracking-wide"
              >
                Limpar
              </Link>
            </div>
            {query.length < 3 && (
              <p className="text-sm text-[var(--text-secondary)]">
                Digite ao menos 3 letras para buscar.
              </p>
            )}
            <div className="space-y-3">
              {hits.map((hit) => (
                <Link
                  key={hit.num}
                  href={`/leitura?de=${hit.num}`}
                  className="block bg-white border border-[var(--border)] rounded-xl p-4 shadow-sm hover:border-[var(--marian-blue)] transition-colors"
                >
                  <span className="text-[11px] font-bold text-[var(--marian-blue)] tracking-wide">
                    {hit.reference}
                  </span>
                  <p className="text-sm text-[var(--text-secondary)] mt-1 leading-relaxed">
                    {hit.snippet}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Leitura contínua */}
        {page && (
          <section>
            <article className="space-y-5">
              {page.items.map((item) => {
                if (item.type === 'catechism_heading') {
                  return (
                    <h2
                      key={item.id}
                      className="font-cinzel text-center text-[var(--accent-red)] text-base font-semibold pt-6 leading-relaxed"
                    >
                      {item.body_text}
                    </h2>
                  );
                }
                if (item.type === 'catechism_sub_item') {
                  return (
                    <p key={item.id} className="reading-body pl-8 text-[1.02rem] text-justify hyphens-auto">
                      {item.body_text}
                    </p>
                  );
                }
                const num = item.source_reference.replace('CIC ', '');
                return (
                  <p key={item.id} className="reading-body text-justify hyphens-auto">
                    <span className="font-bold text-[var(--marian-blue)] mr-2 font-sans text-[0.95rem]">
                      {num}
                    </span>
                    {item.body_text}
                  </p>
                );
              })}
            </article>

            <nav className="flex items-center justify-between mt-10 pt-6 border-t border-[var(--border)]">
              {page.prev != null ? (
                <Link
                  href={`/leitura?de=${page.prev}`}
                  className="flex items-center gap-1 text-sm font-bold text-[var(--marian-blue)]"
                >
                  <span className="material-symbols-outlined text-[18px]">arrow_back</span>
                  Anteriores
                </Link>
              ) : (
                <span />
              )}
              <span className="text-xs text-[var(--text-muted)] font-medium">
                §{page.from}–§{page.to}
              </span>
              {page.next != null ? (
                <Link
                  href={`/leitura?de=${page.next}`}
                  className="flex items-center gap-1 text-sm font-bold text-[var(--marian-blue)]"
                >
                  Próximos
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              ) : (
                <span />
              )}
            </nav>
          </section>
        )}
      </div>
    </main>
  );
}
