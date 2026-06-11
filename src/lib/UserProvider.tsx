'use client';

// Estado do usuário persistido em localStorage (MVP sem backend), exposto via
// useSyncExternalStore: no servidor rende EMPTY_PROGRESS e, no cliente, o
// snapshot real após a hidratação (sem mismatch nem setState em effect).

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import {
  EMPTY_PROGRESS,
  applyLessonResult,
  displayStreak,
  levelForXP,
  litToday,
  toDateKey,
  type LessonResult,
  type LevelInfo,
  type Progress,
} from '@/lib/game';

const STORAGE_KEY = 'catholingo-progress-v1';

// ---------- store externo (módulo) ----------

let cached: Progress | null = null;
const listeners = new Set<() => void>();

function load(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    return { ...EMPTY_PROGRESS, ...JSON.parse(raw) };
  } catch {
    return EMPTY_PROGRESS;
  }
}

function subscribe(onChange: () => void): () => void {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

function getSnapshot(): Progress {
  if (cached === null) cached = load();
  return cached;
}

function getServerSnapshot(): Progress {
  return EMPTY_PROGRESS;
}

function setStore(next: Progress) {
  cached = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // armazenamento indisponível: o estado segue em memória
  }
  listeners.forEach((l) => l());
}

// ---------- contexto ----------

interface UserContextValue {
  progress: Progress;
  loaded: boolean;
  todayKey: string;
  streak: number;
  candleLit: boolean;
  level: LevelInfo;
  completeLesson: (result: LessonResult) => Progress;
  resetProgress: () => void;
}

const UserContext = createContext<UserContextValue | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const progress = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const loaded = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  const completeLesson = useCallback((result: LessonResult) => {
    const next = applyLessonResult(getSnapshot(), result, toDateKey(new Date()));
    setStore(next);
    return next;
  }, []);

  const resetProgress = useCallback(() => setStore(EMPTY_PROGRESS), []);

  const value = useMemo<UserContextValue>(() => {
    const todayKey = toDateKey(new Date());
    return {
      progress,
      loaded,
      todayKey,
      streak: displayStreak(progress, todayKey),
      candleLit: litToday(progress, todayKey),
      level: levelForXP(progress.totalXP),
      completeLesson,
      resetProgress,
    };
  }, [progress, loaded, completeLesson, resetProgress]);

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error('useUser deve ser usado dentro de <UserProvider>');
  return ctx;
}
