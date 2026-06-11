'use client';

// Caminho sinuoso de lições de uma trilha (estilo mapa de unidades).
// O nó disponível "respira" para guiar o olhar; concluídos ficam dourados.

import Link from 'next/link';
import type { Lesson } from '@/data/lessons';
import type { LessonStatus } from '@/lib/game';

interface TrailPathProps {
  lessons: Lesson[];
  statuses: Map<string, LessonStatus>;
}

const MARGINS = ['ml-0', 'ml-20', 'ml-6', '-ml-16', '-ml-4', 'ml-14'];

export default function TrailPath({ lessons, statuses }: TrailPathProps) {
  return (
    <div className="relative w-full max-w-[300px] mx-auto flex flex-col items-center space-y-12 py-4">
      <svg
        className="absolute top-8 left-0 w-full h-[92%] -z-10 pointer-events-none opacity-35"
        preserveAspectRatio="none"
        viewBox="0 0 100 400"
      >
        <path
          d="M50,0 C85,40 85,80 50,110 C15,140 15,185 50,215 C85,245 85,290 50,320 C20,346 20,375 50,400"
          fill="none"
          stroke="var(--gold-warm)"
          strokeDasharray="5,5"
          strokeWidth="2"
        />
      </svg>

      {lessons.map((lesson, idx) => {
        const status = statuses.get(lesson.id) ?? 'soon';
        const marginClass = MARGINS[idx % MARGINS.length];
        const clickable = status === 'completed' || status === 'available';

        const node = (
          <>
            {status === 'completed' && (
              <div className="w-16 h-16 rounded-full bg-[var(--gold)] shadow-lg shadow-[var(--gold)]/30 flex items-center justify-center border-4 border-white relative overflow-hidden">
                <span className="text-white text-[30px]">{lesson.icon}</span>
                <div className="absolute inset-x-0 bottom-0 bg-black/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-white text-sm">check_small</span>
                </div>
              </div>
            )}

            {status === 'available' && (
              <>
                <div className="absolute inset-0 bg-[var(--marian-blue)]/25 rounded-full halo-pulse" />
                <div className="breathing w-20 h-20 rounded-full bg-white shadow-xl shadow-[var(--marian-blue)]/25 flex items-center justify-center border-[6px] border-[var(--marian-blue)] z-10">
                  <span className="text-[32px]">{lesson.icon}</span>
                </div>
                <div className="absolute top-full mt-3 bg-[var(--marian-blue)] px-4 py-2 rounded-lg shadow-lg whitespace-nowrap z-20">
                  <span className="text-sm font-bold text-white uppercase tracking-wide block text-center">
                    {lesson.title}
                  </span>
                  <span className="text-[10px] text-white/80 block text-center font-normal">
                    Lição {idx + 1} de {lessons.length}
                  </span>
                </div>
                <div className="absolute -top-2 -right-2 bg-[var(--gold)] rounded-full p-1 border-2 border-white shadow-sm z-30">
                  <span className="material-symbols-outlined text-white text-[12px] block">star</span>
                </div>
              </>
            )}

            {(status === 'locked' || status === 'soon') && (
              <div className="w-16 h-16 rounded-full bg-[#E9E5DC] shadow-inner flex items-center justify-center border-4 border-white">
                <span className="grayscale opacity-45 text-[28px]">{lesson.icon}</span>
              </div>
            )}

            {status !== 'available' && (
              <div
                className={
                  status === 'completed'
                    ? 'absolute top-full mt-3 bg-white px-3 py-1.5 rounded-lg shadow-md border border-[var(--border)] whitespace-nowrap z-20'
                    : 'mt-3 text-center'
                }
              >
                <span
                  className={`text-xs uppercase tracking-wide ${
                    status === 'completed'
                      ? 'font-bold text-[var(--text-charcoal)]'
                      : 'font-semibold text-gray-400'
                  }`}
                >
                  {lesson.title}
                </span>
                {status === 'soon' && (
                  <span className="block text-[10px] text-[var(--gold-dark)] font-semibold tracking-wide">
                    Em breve
                  </span>
                )}
              </div>
            )}
          </>
        );

        const cls = `group relative flex flex-col items-center transition-transform active:scale-95 ${marginClass} ${
          status === 'available' ? 'mb-12' : status === 'completed' ? 'mb-8' : ''
        }`;

        if (!clickable) {
          return (
            <div key={lesson.id} className={cls}>
              {node}
            </div>
          );
        }

        return (
          <Link
            key={lesson.id}
            href={`/licao/${lesson.id}`}
            className={cls}
            title={status === 'completed' ? 'Revisar lição (metade do XP)' : lesson.title}
          >
            {node}
          </Link>
        );
      })}

      <div className="relative flex flex-col items-center mt-2">
        <div className="w-14 h-14 rounded-xl bg-white shadow-md flex items-center justify-center border-2 border-[var(--border)] transform rotate-45">
          <span
            className="material-symbols-outlined text-[var(--gold)] text-[28px] transform -rotate-45"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            redeem
          </span>
        </div>
      </div>
    </div>
  );
}
