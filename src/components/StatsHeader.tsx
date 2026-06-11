'use client';

// Cabeçalho fixo com vela (streak), XP total e progresso de nível.

import { useUser } from '@/lib/UserProvider';

export default function StatsHeader() {
  const { progress, streak, candleLit, level } = useUser();

  const span = level.nextXP != null ? level.nextXP - level.minXP : 1;
  const into = progress.totalXP - level.minXP;
  const pct = level.nextXP != null ? Math.min(100, Math.round((into / span) * 100)) : 100;

  return (
    <header className="pt-12 pb-4 px-6 bg-[var(--bg-cream)]/95 backdrop-blur z-20 sticky top-0 border-b border-[var(--border)]">
      <div className="flex justify-between items-center mb-4 max-w-md mx-auto">
        <div
          className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-[var(--border)]"
          title={candleLit ? 'Vela acesa hoje!' : 'Complete uma lição para acender a vela de hoje'}
        >
          <span
            className={`material-symbols-outlined text-[20px] ${
              candleLit ? 'candle-flame text-amber-500' : 'text-gray-300'
            }`}
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            mode_heat
          </span>
          <span className="text-sm font-bold text-[var(--text-charcoal)]">
            {streak} {streak === 1 ? 'dia' : 'dias'}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <span
            className="material-symbols-outlined text-[var(--gold)] text-[22px]"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            diamond
          </span>
          <span className="text-sm font-bold text-[var(--gold-dark)]">{progress.totalXP}</span>
        </div>
      </div>

      <div className="space-y-1 max-w-md mx-auto">
        <div className="flex justify-between text-xs font-semibold tracking-wide uppercase text-[var(--text-secondary)]">
          <span>
            Nível {level.level}: {level.title}
          </span>
          <span>
            {level.nextXP != null ? `${progress.totalXP} / ${level.nextXP} XP` : 'Nível máximo'}
          </span>
        </div>
        <div className="h-2 w-full bg-[var(--accent-soft-gold)] rounded-full overflow-hidden">
          <div
            className="h-full bg-[var(--gold)] rounded-full shadow-[0_0_10px_rgba(212,175,55,0.4)] progress-fill-animate"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </header>
  );
}
