'use client';

import { useState } from 'react';
import { BADGES, toDateKey } from '@/lib/game';
import { trailsCompletedCount } from '@/lib/derive';
import { trails } from '@/data/trails';
import { useUser } from '@/lib/UserProvider';
import Badge from '@/components/Badge';

const DAY_LABELS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

function formatMonth(dateKey: string | null): string {
  if (!dateKey) return '—';
  const d = new Date(`${dateKey}T12:00:00`);
  return d.toLocaleDateString('pt-BR', { month: 'short', year: 'numeric' });
}

export default function ProfilePage() {
  const { progress, loaded, streak, level, todayKey, resetProgress } = useUser();
  const [confirmReset, setConfirmReset] = useState(false);

  // Últimos 7 dias de atividade (hoje à direita)
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = toDateKey(d);
    return { label: DAY_LABELS[d.getDay()], count: progress.dailyActivity[key] ?? 0, key };
  });
  const maxActivity = Math.max(...week.map((w) => w.count), 1);

  const badgeCtx = {
    trailsCompleted: trailsCompletedCount(progress.completedLessons),
    totalTrails: trails.length,
    today: todayKey,
  };
  const computed = BADGES.map((b) => ({ ...b, isUnlocked: b.unlocked(progress, badgeCtx) }));
  const unlockedCount = computed.filter((b) => b.isUnlocked).length;

  return (
    <main
      className={`max-w-xl mx-auto px-5 pt-12 pb-32 transition-opacity duration-300 ${
        loaded ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <header className="flex flex-col items-center pb-6 mb-6 border-b border-[var(--border)]">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--marian-blue)] to-[var(--marian-blue-dark)] flex items-center justify-center mb-3 shadow-lg shadow-[var(--marian-blue)]/25">
          <span className="text-3xl">🙏</span>
        </div>
        <h1 className="text-xl font-bold serif-title">Peregrino</h1>
        <span className="text-sm text-[var(--gold-dark)] font-semibold">
          Nível {level.level} · {level.title}
        </span>
      </header>

      <section className="grid grid-cols-4 gap-2 mb-7">
        {[
          { value: String(progress.totalXP), label: 'XP Total' },
          { value: `${streak} 🕯️`, label: 'Velas' },
          { value: String(progress.completedLessons.length), label: 'Lições' },
          { value: String(Object.keys(progress.dailyActivity).length), label: 'Dias ativos' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="bg-white border border-[var(--border)] rounded-xl py-3 px-2 text-center shadow-sm"
          >
            <span className="block text-base font-bold text-[var(--text-charcoal)] leading-tight">
              {stat.value}
            </span>
            <span className="block text-[10px] text-[var(--text-muted)] mt-1">{stat.label}</span>
          </div>
        ))}
      </section>

      <section className="mb-7">
        <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--marian-blue)] mb-3">
          Últimos 7 dias
        </h2>
        <div className="flex gap-1.5 bg-white border border-[var(--border)] rounded-xl p-4 h-32 shadow-sm">
          {week.map((day) => (
            <div key={day.key} className="flex-1 flex flex-col items-center gap-1.5">
              <div className="flex-1 w-full flex items-end justify-center">
                <div
                  className="w-3/5 min-h-1 rounded-t bg-gradient-to-t from-[var(--gold)] to-[#E8C97A] transition-all"
                  style={{
                    height: `${(day.count / maxActivity) * 100}%`,
                    opacity: day.count > 0 ? 1 : 0.15,
                  }}
                />
              </div>
              <span className="text-[10px] text-[var(--text-muted)] font-medium">{day.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-10">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--marian-blue)]">
            Conquistas
          </h2>
          <span className="text-[11px] font-bold text-[var(--gold-dark)] bg-[var(--accent-soft-gold)] px-2.5 py-0.5 rounded-full">
            {unlockedCount}/{computed.length}
          </span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2.5">
          {computed.map((badge) => (
            <Badge
              key={badge.id}
              icon={badge.icon}
              title={badge.title}
              description={badge.description}
              unlocked={badge.isUnlocked}
            />
          ))}
        </div>
      </section>

      <section className="bg-white border border-[var(--border)] rounded-xl overflow-hidden mb-8 shadow-sm">
        <div className="flex justify-between items-center px-4 py-3.5">
          <span className="text-sm text-[var(--text-secondary)]">Maior sequência de velas</span>
          <span className="text-sm font-semibold">{progress.longestStreak} dias</span>
        </div>
        <div className="flex justify-between items-center px-4 py-3.5 border-t border-[var(--border)]">
          <span className="text-sm text-[var(--text-secondary)]">Peregrino desde</span>
          <span className="text-sm font-semibold capitalize">{formatMonth(progress.startedAt)}</span>
        </div>
      </section>

      <div className="text-center">
        {confirmReset ? (
          <div className="space-y-2">
            <p className="text-xs text-[var(--text-secondary)]">
              Apagar todo o progresso? Esta ação não pode ser desfeita.
            </p>
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => {
                  resetProgress();
                  setConfirmReset(false);
                }}
                className="text-xs font-bold uppercase tracking-wide text-[var(--error)]"
              >
                Sim, recomeçar
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="text-xs font-bold uppercase tracking-wide text-[var(--text-muted)]"
              >
                Cancelar
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => setConfirmReset(true)}
            className="text-[11px] text-[var(--text-muted)] underline underline-offset-2 hover:text-[var(--error)] transition-colors"
          >
            Recomeçar jornada do zero
          </button>
        )}
      </div>
    </main>
  );
}
