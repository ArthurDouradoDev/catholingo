'use client';

import Link from 'next/link';
import type { Trail } from '@/data/trails';
import type { TrailProgress } from '@/lib/derive';

interface TrailCardProps {
  trail: Trail;
  progress: TrailProgress;
}

export default function TrailCard({ trail, progress }: TrailCardProps) {
  const pct =
    progress.playableCount > 0
      ? Math.round((progress.completedCount / progress.playableCount) * 100)
      : 0;

  return (
    <Link
      href={`/trilha/${trail.id}`}
      className="block bg-white border border-[var(--border)] rounded-2xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
    >
      <div className="flex items-center justify-between mb-2.5">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
          style={{ backgroundColor: `${trail.color}18` }}
        >
          {trail.icon}
        </div>
        <div className="flex items-center gap-2">
          {progress.isComplete && (
            <span
              className="material-symbols-outlined text-[var(--gold)] text-[20px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              workspace_premium
            </span>
          )}
          <span
            className="text-[10px] font-bold uppercase tracking-wider"
            style={{ color: trail.color }}
          >
            {trail.category}
          </span>
        </div>
      </div>

      <h3 className="text-base font-bold text-[var(--text-charcoal)] mb-1">{trail.title}</h3>
      <p className="text-[13px] text-[var(--text-secondary)] leading-snug mb-3">
        {trail.description}
      </p>

      <div className="flex items-center gap-3">
        <div className="flex-1 h-2 bg-[var(--secondary-cream)] rounded-full overflow-hidden">
          <div
            className="h-full rounded-full progress-fill-animate"
            style={{ width: `${pct}%`, backgroundColor: trail.color }}
          />
        </div>
        <span className="text-[11px] text-[var(--text-muted)] font-medium whitespace-nowrap">
          {progress.completedCount}/{progress.playableCount} lições
        </span>
      </div>
    </Link>
  );
}
