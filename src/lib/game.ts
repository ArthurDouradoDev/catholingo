// Lógica pura do jogo: níveis, streak (velas), conquistas e status das lições.
// Nenhum I/O aqui: datas entram como string "YYYY-MM-DD" para manter tudo testável.

import type { Lesson } from '@/data/lessons';

export interface Progress {
  totalXP: number;
  completedLessons: string[];
  perfectLessons: string[];
  streak: number;
  longestStreak: number;
  lastActiveDate: string | null; // YYYY-MM-DD
  dailyActivity: Record<string, number>; // YYYY-MM-DD -> lições concluídas no dia
  startedAt: string | null;
}

export const EMPTY_PROGRESS: Progress = {
  totalXP: 0,
  completedLessons: [],
  perfectLessons: [],
  streak: 0,
  longestStreak: 0,
  lastActiveDate: null,
  dailyActivity: {},
  startedAt: null,
};

// ---------- Níveis ----------

export interface LevelInfo {
  level: number;
  title: string;
  minXP: number;
  nextXP: number | null;
}

const LEVELS: { title: string; minXP: number }[] = [
  { title: 'Catecúmeno', minXP: 0 },
  { title: 'Neófito', minXP: 80 },
  { title: 'Discípulo', minXP: 200 },
  { title: 'Peregrino', minXP: 380 },
  { title: 'Servo Fiel', minXP: 620 },
  { title: 'Catequista', minXP: 920 },
  { title: 'Doutor da Fé', minXP: 1300 },
];

export function levelForXP(xp: number): LevelInfo {
  let idx = 0;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXP) idx = i;
  }
  const next = LEVELS[idx + 1];
  return {
    level: idx + 1,
    title: LEVELS[idx].title,
    minXP: LEVELS[idx].minXP,
    nextXP: next ? next.minXP : null,
  };
}

// ---------- Datas / streak ----------

export function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function dayDiff(a: string, b: string): number {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86_400_000);
}

/** Streak exibida: zera se o último dia ativo for anterior a ontem. */
export function displayStreak(p: Progress, today: string): number {
  if (!p.lastActiveDate) return 0;
  return dayDiff(p.lastActiveDate, today) > 1 ? 0 : p.streak;
}

/** A vela de hoje já foi acesa? */
export function litToday(p: Progress, today: string): boolean {
  return p.lastActiveDate === today;
}

// ---------- Conclusão de lição ----------

export interface LessonResult {
  lessonId: string;
  correct: number;
  total: number;
  xpReward: number;
}

export function xpForResult(r: LessonResult): number {
  const base = Math.round((r.correct / r.total) * r.xpReward);
  const perfectBonus = r.correct === r.total ? 10 : 0;
  return base + perfectBonus;
}

export function applyLessonResult(p: Progress, r: LessonResult, today: string): Progress {
  const firstTime = !p.completedLessons.includes(r.lessonId);
  const xp = firstTime ? xpForResult(r) : Math.round(xpForResult(r) / 2); // revisão vale metade

  let streak = p.streak;
  if (p.lastActiveDate !== today) {
    const continued = p.lastActiveDate !== null && dayDiff(p.lastActiveDate, today) === 1;
    streak = continued ? p.streak + 1 : 1;
  }

  return {
    totalXP: p.totalXP + xp,
    completedLessons: firstTime ? [...p.completedLessons, r.lessonId] : p.completedLessons,
    perfectLessons:
      r.correct === r.total && !p.perfectLessons.includes(r.lessonId)
        ? [...p.perfectLessons, r.lessonId]
        : p.perfectLessons,
    streak,
    longestStreak: Math.max(p.longestStreak, streak),
    lastActiveDate: today,
    dailyActivity: { ...p.dailyActivity, [today]: (p.dailyActivity[today] ?? 0) + 1 },
    startedAt: p.startedAt ?? today,
  };
}

// ---------- Status das lições ----------

export type LessonStatus = 'completed' | 'available' | 'locked' | 'soon';

/**
 * Deriva o status de cada lição da trilha: lições são liberadas em ordem,
 * conforme as anteriores são concluídas. Lições sem conteúdo jogável ficam
 * como "soon" (em breve), sem travar a sequência.
 */
export function deriveStatuses(
  trailLessons: Lesson[],
  completed: string[],
  playable: Set<string>,
): Map<string, LessonStatus> {
  const result = new Map<string, LessonStatus>();
  let gate = true; // a próxima lição jogável ainda está liberada?
  for (const lesson of trailLessons) {
    if (!playable.has(lesson.id)) {
      result.set(lesson.id, 'soon');
      continue;
    }
    if (completed.includes(lesson.id)) {
      result.set(lesson.id, 'completed');
    } else if (gate) {
      result.set(lesson.id, 'available');
      gate = false;
    } else {
      result.set(lesson.id, 'locked');
    }
  }
  return result;
}

// ---------- Conquistas ----------

export interface BadgeDef {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: (p: Progress, ctx: BadgeContext) => boolean;
}

export interface BadgeContext {
  trailsCompleted: number;
  totalTrails: number;
  today: string;
}

export const BADGES: BadgeDef[] = [
  {
    id: 'first-lesson',
    title: 'Primeiro Passo',
    description: 'Conclua sua primeira lição',
    icon: '🌱',
    unlocked: (p) => p.completedLessons.length >= 1,
  },
  {
    id: 'perfect-lesson',
    title: 'Sem Tropeços',
    description: 'Conclua uma lição sem errar nenhuma questão',
    icon: '🕊️',
    unlocked: (p) => p.perfectLessons.length >= 1,
  },
  {
    id: 'streak-3',
    title: 'Chama Acesa',
    description: 'Mantenha a vela acesa por 3 dias seguidos',
    icon: '🕯️',
    unlocked: (p) => p.longestStreak >= 3,
  },
  {
    id: 'streak-7',
    title: 'Fiel Devoto',
    description: 'Mantenha a vela acesa por 7 dias seguidos',
    icon: '🔥',
    unlocked: (p) => p.longestStreak >= 7,
  },
  {
    id: 'lessons-5',
    title: 'Estudante da Fé',
    description: 'Conclua 5 lições',
    icon: '📖',
    unlocked: (p) => p.completedLessons.length >= 5,
  },
  {
    id: 'trail-complete',
    title: 'Peregrino',
    description: 'Conclua uma trilha inteira',
    icon: '⭐',
    unlocked: (_p, ctx) => ctx.trailsCompleted >= 1,
  },
  {
    id: 'xp-500',
    title: 'Luz no Caminho',
    description: 'Acumule 500 XP',
    icon: '✨',
    unlocked: (p) => p.totalXP >= 500,
  },
  {
    id: 'streak-30',
    title: 'Contemplativo',
    description: 'Mantenha a vela acesa por 30 dias seguidos',
    icon: '👑',
    unlocked: (p) => p.longestStreak >= 30,
  },
];
