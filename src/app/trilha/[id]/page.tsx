'use client';

import { use } from 'react';
import Link from 'next/link';
import { getTrailById } from '@/data/trails';
import { getLessonsByTrail } from '@/data/lessons';
import { playableLessonIds } from '@/data/content';
import { deriveStatuses } from '@/lib/game';
import { trailProgress } from '@/lib/derive';
import { useUser } from '@/lib/UserProvider';
import TrailPath from '@/components/TrailPath';
import ParallaxBackground from '@/components/ParallaxBackground';

interface TrailPageProps {
  params: Promise<{ id: string }>;
}

export default function TrailPage({ params }: TrailPageProps) {
  const { id } = use(params);
  const { progress, loaded } = useUser();

  const trail = getTrailById(id);

  if (!trail) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center text-center gap-4 px-6">
        <span className="text-4xl">🔍</span>
        <h2 className="text-xl font-bold">Trilha não encontrada</h2>
        <Link href="/trilhas" className="btn-3d btn-3d-blue px-8 py-3 text-sm uppercase">
          Ver trilhas
        </Link>
      </main>
    );
  }

  const lessons = getLessonsByTrail(id);
  const statuses = deriveStatuses(lessons, progress.completedLessons, playableLessonIds);
  const tp = trailProgress(id, progress.completedLessons);
  const pct = tp.playableCount > 0 ? Math.round((tp.completedCount / tp.playableCount) * 100) : 0;

  return (
    <main className="min-h-screen pb-32">
      <ParallaxBackground />

      <div
        className={`max-w-md mx-auto px-6 pt-12 transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <header className="text-center pb-8 mb-6 border-b-2 border-[var(--border)]">
          <Link
            href="/trilhas"
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--marian-blue)] transition-colors mb-5"
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
            Trilhas
          </Link>
          <div
            className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3"
            style={{ backgroundColor: `${trail.color}18` }}
          >
            {trail.icon}
          </div>
          <h1 className="text-2xl font-bold serif-title text-[var(--text-charcoal)]">
            {trail.title}
          </h1>
          <p className="text-sm text-[var(--text-secondary)] mt-2 mb-5 max-w-[300px] mx-auto">
            {trail.description}
          </p>
          <div className="max-w-[260px] mx-auto">
            <div className="h-2 bg-[var(--secondary-cream)] rounded-full overflow-hidden">
              <div
                className="h-full rounded-full progress-fill-animate"
                style={{ width: `${pct}%`, backgroundColor: trail.color }}
              />
            </div>
            <span className="block text-right text-[11px] text-[var(--text-muted)] mt-1">
              {tp.completedCount} de {tp.playableCount} lições
            </span>
          </div>
        </header>

        <TrailPath lessons={lessons} statuses={statuses} />
      </div>
    </main>
  );
}
