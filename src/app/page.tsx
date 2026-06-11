'use client';

import Link from 'next/link';
import { getLessonsByTrail } from '@/data/lessons';
import { playableLessonIds } from '@/data/content';
import { verseForDate } from '@/data/verses';
import { deriveStatuses } from '@/lib/game';
import { findActiveTrail, findNextLesson } from '@/lib/derive';
import { useUser } from '@/lib/UserProvider';
import StatsHeader from '@/components/StatsHeader';
import TrailPath from '@/components/TrailPath';
import ParallaxBackground from '@/components/ParallaxBackground';

export default function Home() {
  const { progress, loaded, candleLit } = useUser();

  const trail = findActiveTrail(progress.completedLessons);
  const lessons = getLessonsByTrail(trail.id);
  const statuses = deriveStatuses(lessons, progress.completedLessons, playableLessonIds);
  const next = findNextLesson(progress.completedLessons);
  const verse = verseForDate(new Date());

  return (
    <main className="min-h-screen pb-32">
      <ParallaxBackground />
      <StatsHeader />

      <div
        className={`relative z-10 py-8 px-6 flex flex-col items-center space-y-8 max-w-md mx-auto transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {!candleLit && next && (
          <Link
            href={`/licao/${next.lesson.id}`}
            className="w-full bg-white border border-[var(--border)] rounded-2xl p-4 shadow-md flex items-center gap-4 hover:shadow-lg transition-shadow"
          >
            <div className="w-12 h-12 rounded-full bg-[var(--marian-blue-soft)] flex items-center justify-center text-2xl shrink-0">
              {next.lesson.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[var(--marian-blue)]">
                Acenda a vela de hoje
              </p>
              <p className="text-sm font-semibold text-[var(--text-charcoal)] truncate">
                {next.lesson.title}
              </p>
            </div>
            <span className="material-symbols-outlined text-[var(--marian-blue)]">
              arrow_forward
            </span>
          </Link>
        )}

        <div className="text-center">
          <h2 className="text-sm font-bold text-[var(--marian-blue)] tracking-[0.25em] uppercase">
            {trail.category}
          </h2>
          <h1 className="text-2xl font-bold serif-title text-[var(--text-charcoal)] mt-1">
            {trail.title}
          </h1>
          <p className="text-xs text-[var(--text-secondary)] mt-2 max-w-[230px] mx-auto leading-relaxed">
            {trail.description}
          </p>
        </div>

        <TrailPath lessons={lessons} statuses={statuses} />

        <Link
          href="/trilhas"
          className="text-xs font-bold uppercase tracking-widest text-[var(--marian-blue)] hover:text-[var(--marian-blue-dark)] transition-colors flex items-center gap-1"
        >
          Ver todas as trilhas
          <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
        </Link>

        <div className="w-full">
          <div className="relative bg-white p-6 rounded-2xl shadow-lg border border-[var(--border)] overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-6xl">format_quote</span>
            </div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="h-px flex-1 bg-[var(--gold)] opacity-30" />
              <h3 className="text-xs font-bold text-[var(--gold-dark)] uppercase tracking-widest">
                Pão Diário
              </h3>
              <div className="h-px flex-1 bg-[var(--gold)] opacity-30" />
            </div>
            <p className="verse-text text-xl text-center leading-relaxed text-[var(--text-charcoal)] italic mb-4">
              “{verse.text}”
            </p>
            <p className="text-center text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wide">
              {verse.reference}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
