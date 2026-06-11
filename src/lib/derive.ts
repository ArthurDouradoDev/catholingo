// Derivações de progresso por trilha (puro, sem I/O).

import { trails, type Trail } from '@/data/trails';
import { getLessonsByTrail, type Lesson } from '@/data/lessons';
import { playableLessonIds } from '@/data/content';

export interface TrailProgress {
  completedCount: number;
  playableCount: number;
  totalCount: number;
  isComplete: boolean;
}

export function trailProgress(trailId: string, completed: string[]): TrailProgress {
  const all = getLessonsByTrail(trailId);
  const playable = all.filter((l) => playableLessonIds.has(l.id));
  const done = playable.filter((l) => completed.includes(l.id));
  return {
    completedCount: done.length,
    playableCount: playable.length,
    totalCount: all.length,
    isComplete: playable.length > 0 && done.length === playable.length,
  };
}

export function trailsCompletedCount(completed: string[]): number {
  return trails.filter((t) => trailProgress(t.id, completed).isComplete).length;
}

/** Primeira trilha com lição jogável pendente; se todas completas, a primeira. */
export function findActiveTrail(completed: string[]): Trail {
  return trails.find((t) => !trailProgress(t.id, completed).isComplete) ?? trails[0];
}

/** Próxima lição disponível na trilha ativa (para o card "Continuar"). */
export function findNextLesson(completed: string[]): { trail: Trail; lesson: Lesson } | null {
  for (const trail of trails) {
    const playable = getLessonsByTrail(trail.id).filter((l) => playableLessonIds.has(l.id));
    const next = playable.find((l) => !completed.includes(l.id));
    if (next) return { trail, lesson: next };
  }
  return null;
}
