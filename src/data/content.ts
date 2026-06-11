// Acessor tipado do conteúdo de leitura gerado por scripts/build-lessons.mjs.
// Uma lição é "jogável" quando tem conteúdo de leitura E exercícios.

import lessonContent from '@/data/lessonContent.json';
import { exercises } from '@/data/exercises';

export interface ContentUnit {
  type: 'catechism_paragraph' | 'saint_quote' | 'historical_fact';
  reference: string | null;
  text: string;
  author: string | null;
}

export interface ReadingStep {
  title: string;
  intro: string | null;
  units: ContentUnit[];
}

export interface Connection {
  type: 'bible_verse' | 'saint_quote';
  reference?: string;
  author?: string;
  text: string;
}

export interface LessonContent {
  steps: ReadingStep[];
  connections: Connection[];
}

const content = lessonContent as Record<string, LessonContent>;

export function getLessonContent(lessonId: string): LessonContent | undefined {
  return content[lessonId];
}

/** IDs das lições com leitura e exercícios (prontas para jogar). */
export const playableLessonIds: Set<string> = new Set(
  Object.keys(content).filter((id) => exercises.some((e) => e.lessonId === id)),
);
