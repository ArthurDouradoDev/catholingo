'use client';

// Experiência completa de uma lição:
// leitura (CIC real) -> Conexões Sagradas -> quiz (3 pombas) -> conclusão.

import { useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { getExercisesByLesson } from '@/data/exercises';
import { getLessonById } from '@/data/lessons';
import { getTrailById } from '@/data/trails';
import { getLessonContent } from '@/data/content';
import { useUser } from '@/lib/UserProvider';

const MAX_DOVES = 3;

type Phase = 'reading' | 'connections' | 'quiz' | 'failed' | 'done';

function normalizeAnswer(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim();
}

// Partículas de luz da tela de conclusão (posições determinísticas)
const PARTICLES = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 61) % 96}%`,
  size: 6 + ((i * 7) % 12),
  duration: 2.6 + ((i * 13) % 20) / 10,
  delay: ((i * 17) % 24) / 10,
}));

export default function LessonClient({ lessonId }: { lessonId: string }) {
  const router = useRouter();
  const { completeLesson, progress } = useUser();

  const lesson = getLessonById(lessonId);
  const trail = lesson ? getTrailById(lesson.trailId) : undefined;
  const content = getLessonContent(lessonId);
  const exercises = useMemo(() => getExercisesByLesson(lessonId), [lessonId]);

  const steps = content?.steps ?? [];
  const connections = content?.connections ?? [];
  const totalSegments = steps.length + (connections.length > 0 ? 1 : 0) + exercises.length;

  const [phase, setPhase] = useState<Phase>(steps.length > 0 ? 'reading' : 'quiz');
  const [stepIdx, setStepIdx] = useState(0);
  const [exIdx, setExIdx] = useState(0);
  const [doves, setDoves] = useState(MAX_DOVES);
  const [selected, setSelected] = useState<number | null>(null);
  const [fillAnswer, setFillAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [xpEarned, setXpEarned] = useState(0);
  const [streakAfter, setStreakAfter] = useState(0);
  const completedRef = useRef(false);

  if (!lesson || !trail || exercises.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-8 bg-[var(--bg-cream)]">
        <span className="text-4xl mb-4">📿</span>
        <h2 className="text-xl font-bold mb-2">Lição em preparação</h2>
        <p className="text-sm text-[var(--text-secondary)] mb-8 max-w-xs">
          Esta lição ainda está sendo escrita. Volte em breve!
        </p>
        <button
          onClick={() => router.back()}
          className="btn-3d btn-3d-blue px-10 py-3.5 text-sm uppercase"
        >
          Voltar
        </button>
      </div>
    );
  }

  const segmentDone =
    phase === 'reading'
      ? stepIdx
      : phase === 'connections'
        ? steps.length
        : phase === 'quiz'
          ? steps.length + (connections.length > 0 ? 1 : 0) + exIdx
          : totalSegments;
  const progressPct = Math.round((segmentDone / totalSegments) * 100);

  const exercise = exercises[Math.min(exIdx, exercises.length - 1)];

  function finishLesson(corrects: number) {
    if (completedRef.current) return;
    completedRef.current = true;
    const before = progress.totalXP;
    const next = completeLesson({
      lessonId,
      correct: corrects,
      total: exercises.length,
      xpReward: lesson!.xpReward,
    });
    setXpEarned(next.totalXP - before);
    setStreakAfter(next.streak);
    setPhase('done');
  }

  function checkAnswer() {
    const correct =
      exercise.type === 'fill_blank'
        ? normalizeAnswer(fillAnswer) === normalizeAnswer(String(exercise.correctAnswer))
        : selected === exercise.correctAnswer;

    setIsCorrect(correct);
    setShowResult(true);
    if (correct) setCorrectCount((c) => c + 1);
    else setDoves((d) => d - 1);
  }

  function nextAfterFeedback() {
    const remainingDoves = doves; // já decrementado em checkAnswer
    setShowResult(false);
    setSelected(null);
    setFillAnswer('');

    if (!isCorrect && remainingDoves <= 0) {
      setPhase('failed');
      return;
    }
    if (exIdx + 1 >= exercises.length) {
      finishLesson(correctCount);
      return;
    }
    setExIdx((i) => i + 1);
  }

  function retry() {
    completedRef.current = false;
    setDoves(MAX_DOVES);
    setExIdx(0);
    setCorrectCount(0);
    setSelected(null);
    setFillAnswer('');
    setShowResult(false);
    setPhase(steps.length > 0 ? 'reading' : 'quiz');
    setStepIdx(0);
  }

  // ============ CONCLUSÃO ============
  if (phase === 'done') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--secondary-cream)] p-6 text-center relative overflow-hidden">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className="light-particle"
            style={{
              left: p.left,
              width: p.size,
              height: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}

        <div className="text-6xl mb-6" style={{ animation: 'bounceIn 0.6s ease' }}>
          🕯️
        </div>
        <h2 className="text-2xl font-bold text-[var(--text-charcoal)] mb-1">Lição concluída!</h2>
        <p className="text-[var(--text-secondary)] mb-2">{lesson.title}</p>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--gold-dark)] mb-10">
          Vela acesa: {streakAfter} {streakAfter === 1 ? 'dia' : 'dias'} seguidos
        </p>

        <div className="flex gap-8 mb-12">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-[var(--marian-blue)]">
              {correctCount}/{exercises.length}
            </span>
            <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wide">
              Acertos
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-[var(--gold-dark)]">+{xpEarned}</span>
            <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wide">XP</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-[var(--marian-blue)]">
              {Math.round((correctCount / exercises.length) * 100)}%
            </span>
            <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wide">
              Precisão
            </span>
          </div>
        </div>

        <button
          onClick={() => router.push('/')}
          className="btn-3d btn-3d-gold w-full max-w-sm font-cinzel text-lg py-4"
        >
          CONTINUAR
        </button>
      </div>
    );
  }

  // ============ SEM POMBAS ============
  if (phase === 'failed') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--bg-cream)] p-6 text-center">
        <div className="text-6xl mb-6" style={{ animation: 'bounceIn 0.6s ease' }}>
          🕊️
        </div>
        <h2 className="text-2xl font-bold text-[var(--text-charcoal)] mb-2">As pombas voaram…</h2>
        <p className="text-sm text-[var(--text-secondary)] mb-10 max-w-xs leading-relaxed">
          Não desanime: a perseverança também é uma virtude. Releia o conteúdo e tente outra vez.
        </p>
        <div className="w-full max-w-sm space-y-3">
          <button onClick={retry} className="btn-3d btn-3d-blue w-full font-cinzel text-lg py-4">
            TENTAR NOVAMENTE
          </button>
          <Link
            href="/"
            className="block w-full py-3 text-sm font-bold uppercase tracking-widest text-[var(--text-muted)] hover:text-[var(--text-charcoal)] transition-colors"
          >
            Voltar ao início
          </Link>
        </div>
      </div>
    );
  }

  // Header comum (leitura, conexões e quiz)
  const header = (
    <header className="pt-12 px-6 pb-4 w-full sticky top-0 z-20 bg-gradient-to-b from-[var(--bg-cream)] via-[var(--bg-cream)] to-transparent">
      <div className="flex items-center justify-between mb-3 max-w-md mx-auto">
        <button
          onClick={() => router.push('/')}
          className="text-[var(--text-muted)] hover:text-[var(--text-charcoal)] transition-colors p-2 -ml-2 rounded-full"
          aria-label="Sair da lição"
        >
          <span className="material-symbols-outlined text-2xl">close</span>
        </button>
        <div className="flex items-center gap-1.5" title="Pombas restantes">
          {Array.from({ length: MAX_DOVES }, (_, i) => (
            <span
              key={i}
              className={`text-lg transition-all ${i < doves ? '' : 'grayscale opacity-30 scale-90'}`}
            >
              🕊️
            </span>
          ))}
        </div>
      </div>
      <div className="w-full max-w-md mx-auto bg-[var(--accent-soft-gold)] h-2 rounded-full overflow-hidden">
        <div
          className="bg-[var(--marian-blue)] h-full rounded-full progress-fill-animate shadow-[0_0_10px_rgba(44,95,158,0.35)]"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </header>
  );

  // ============ LEITURA ============
  if (phase === 'reading') {
    const step = steps[stepIdx];
    return (
      <div className="parchment-texture min-h-screen w-full flex flex-col">
        {header}
        <main className="flex-1 px-6 pb-40">
          <div className="max-w-md mx-auto py-4" style={{ animation: 'fadeInUp 0.5s ease' }}>
            <div className="text-center mb-6">
              <span className="inline-block px-3 py-1 rounded-full border border-[var(--accent-soft-gold)] bg-white text-[11px] font-bold tracking-widest uppercase text-[var(--gold-deep)]">
                {trail.title} · Leitura {stepIdx + 1} de {steps.length}
              </span>
            </div>

            <h2 className="font-cinzel text-xl text-center text-[var(--accent-red)] mb-2 font-semibold">
              {step.title}
            </h2>
            {step.intro && (
              <p className="text-center text-sm text-[var(--text-secondary)] italic mb-8 max-w-[300px] mx-auto leading-relaxed">
                {step.intro}
              </p>
            )}

            <div className="space-y-6">
              {step.units.map((unit, i) =>
                unit.type === 'catechism_paragraph' ? (
                  <div key={i}>
                    <span className="inline-block mb-2 text-[11px] font-bold tracking-wider text-[var(--marian-blue)] bg-[var(--marian-blue-soft)] px-2.5 py-0.5 rounded-full">
                      {unit.reference}
                    </span>
                    <p className={`reading-body text-justify hyphens-auto ${i === 0 ? 'drop-cap' : ''}`}>
                      {unit.text}
                    </p>
                  </div>
                ) : (
                  <blockquote
                    key={i}
                    className="border-l-2 border-[var(--gold)] pl-4 py-1 my-2"
                  >
                    <p className="reading-body italic text-[1.02rem]">{unit.text}</p>
                    {(unit.author || unit.reference) && (
                      <footer className="mt-2 text-xs font-bold uppercase tracking-wider text-[var(--gold-deep)]">
                        {[unit.author, unit.reference].filter(Boolean).join(' · ')}
                      </footer>
                    )}
                  </blockquote>
                ),
              )}
            </div>
          </div>
        </main>

        <footer className="fixed bottom-0 w-full p-6 bg-gradient-to-t from-[var(--bg-cream)] via-[var(--bg-cream)] to-transparent z-20">
          <div className="max-w-md mx-auto">
            <button
              onClick={() => {
                if (stepIdx + 1 < steps.length) setStepIdx((i) => i + 1);
                else setPhase(connections.length > 0 ? 'connections' : 'quiz');
                window.scrollTo({ top: 0 });
              }}
              className="btn-3d btn-3d-blue w-full font-cinzel text-lg py-4 tracking-widest"
            >
              CONTINUAR
            </button>
          </div>
        </footer>
      </div>
    );
  }

  // ============ CONEXÕES SAGRADAS ============
  if (phase === 'connections') {
    return (
      <div className="parchment-texture min-h-screen w-full flex flex-col">
        {header}
        <main className="flex-1 px-6 pb-40">
          <div className="max-w-md mx-auto py-6">
            <div className="flex items-center gap-3 mb-2" style={{ animation: 'fadeIn 0.5s ease' }}>
              <div className="h-px bg-[var(--accent-soft-gold)] flex-1" />
              <h2 className="font-cinzel text-sm tracking-[0.2em] text-[var(--gold-deep)] uppercase">
                Conexões Sagradas
              </h2>
              <div className="h-px bg-[var(--accent-soft-gold)] flex-1" />
            </div>
            <p className="text-center text-xs text-[var(--text-secondary)] mb-8">
              A mesma verdade, ecoando na Escritura e nos Santos.
            </p>

            <div className="space-y-4">
              {connections.map((conn, i) => (
                <div
                  key={i}
                  className="bg-white border border-[var(--border)] rounded-2xl p-5 shadow-sm"
                  style={{ animation: `fadeInUp 0.6s ease ${0.15 + i * 0.2}s both` }}
                >
                  <div className="flex items-center gap-2 mb-3">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        conn.type === 'bible_verse'
                          ? 'bg-[var(--marian-blue-soft)]'
                          : 'bg-[var(--accent-soft-gold)]'
                      }`}
                    >
                      <span
                        className={`material-symbols-outlined text-xl ${
                          conn.type === 'bible_verse'
                            ? 'text-[var(--marian-blue)]'
                            : 'text-[var(--gold-deep)]'
                        }`}
                      >
                        {conn.type === 'bible_verse' ? 'auto_stories' : 'history_edu'}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest ${
                        conn.type === 'bible_verse'
                          ? 'text-[var(--marian-blue)]'
                          : 'text-[var(--gold-deep)]'
                      }`}
                    >
                      {conn.type === 'bible_verse' ? 'Palavra de Deus' : 'Voz dos Santos'}
                    </span>
                  </div>
                  <p className="verse-text italic text-[1.05rem] leading-relaxed text-[var(--text-primary)]">
                    “{conn.text}”
                  </p>
                  <p className="mt-3 text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
                    {[conn.author, conn.reference].filter(Boolean).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </main>

        <footer className="fixed bottom-0 w-full p-6 bg-gradient-to-t from-[var(--bg-cream)] via-[var(--bg-cream)] to-transparent z-20">
          <div className="max-w-md mx-auto">
            <button
              onClick={() => {
                setPhase('quiz');
                window.scrollTo({ top: 0 });
              }}
              className="btn-3d btn-3d-blue w-full font-cinzel text-lg py-4 tracking-widest"
            >
              IR PARA OS EXERCÍCIOS
            </button>
          </div>
        </footer>
      </div>
    );
  }

  // ============ QUIZ ============
  const typeLabel: Record<string, string> = {
    multiple_choice: 'Múltipla escolha',
    true_false: 'Verdadeiro ou falso',
    fill_blank: 'Complete',
    reflection: 'Reflexão',
  };

  return (
    <div className="bg-[var(--secondary-cream)] min-h-screen w-full flex flex-col">
      {header}

      <main className="flex-1 px-6 pb-56 max-w-md mx-auto w-full">
        <div className="flex flex-col justify-center mb-6 mt-2" key={exercise.id} style={{ animation: 'fadeInUp 0.4s ease' }}>
          <span className="text-[var(--gold-dark)] uppercase tracking-widest text-xs font-bold mb-4 font-cinzel text-center">
            {trail.title} · {typeLabel[exercise.type]}
          </span>
          <h1 className="text-2xl font-serif text-center leading-relaxed text-[var(--text-charcoal)]">
            {exercise.question}
          </h1>
          {exercise.sourceReference && (
            <p className="text-center text-[11px] text-[var(--text-muted)] mt-3 font-medium tracking-wide">
              {exercise.sourceReference}
            </p>
          )}
          <div className="w-16 h-1 bg-[var(--gold)] mx-auto mt-6 opacity-30 rounded-full" />
        </div>

        <div className="space-y-3.5 w-full">
          {exercise.type === 'fill_blank' ? (
            <input
              type="text"
              value={fillAnswer}
              onChange={(e) => setFillAnswer(e.target.value)}
              placeholder="Digite sua resposta…"
              className="w-full p-4 rounded-2xl border-2 border-[var(--border)] bg-white shadow-sm focus:border-[var(--marian-blue)] outline-none text-lg"
              disabled={showResult}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && fillAnswer.trim() && !showResult) checkAnswer();
              }}
            />
          ) : (
            exercise.options?.map((option, i) => {
              const isSelected = selected === i;
              const isTarget = i === exercise.correctAnswer;

              let btnClass =
                'w-full p-4 rounded-2xl border-2 border-transparent bg-white shadow-sm hover:border-gray-200 transition-all flex items-center group text-left';
              let letterClass =
                'w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center mr-4 text-gray-400 font-medium group-hover:border-[var(--marian-blue)] group-hover:text-[var(--marian-blue)] transition-colors text-sm shrink-0';

              if (showResult) {
                if (isSelected && !isTarget) {
                  btnClass =
                    'w-full p-4 rounded-2xl border-2 border-[var(--error)] bg-[var(--error-bg)] opacity-90 flex items-center text-left';
                  letterClass =
                    'w-8 h-8 rounded-full bg-[var(--error)] text-white flex items-center justify-center mr-4 font-medium text-sm shrink-0';
                } else if (isTarget) {
                  btnClass =
                    'w-full p-4 rounded-2xl border-2 border-[var(--success-border)] bg-[var(--success-bg)] shadow-[0_0_20px_rgba(76,175,80,0.25)] flex items-center text-left';
                  letterClass =
                    'w-8 h-8 rounded-full bg-[var(--success)] text-white flex items-center justify-center mr-4 font-medium text-sm shrink-0';
                } else {
                  btnClass += ' opacity-50';
                }
              } else if (isSelected) {
                btnClass =
                  'w-full p-4 rounded-2xl border-2 border-[var(--marian-blue)] bg-[var(--marian-blue-soft)] shadow-sm transition-all flex items-center text-left';
                letterClass =
                  'w-8 h-8 rounded-full bg-[var(--marian-blue)] text-white flex items-center justify-center mr-4 font-medium text-sm shrink-0';
              }

              return (
                <button
                  key={i}
                  onClick={() => !showResult && setSelected(i)}
                  className={btnClass}
                  disabled={showResult}
                >
                  <div className={letterClass}>
                    {showResult && isTarget ? (
                      <span className="material-symbols-outlined text-sm font-bold">check</span>
                    ) : (
                      String.fromCharCode(65 + i)
                    )}
                  </div>
                  <span
                    className={`font-medium text-base ${
                      showResult && isTarget
                        ? 'text-[var(--success-dark)] font-semibold'
                        : 'text-[var(--text-charcoal)]'
                    }`}
                  >
                    {option}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[var(--secondary-cream)] via-[var(--secondary-cream)] to-transparent pt-8 pb-6 px-6 z-20">
        <div className="max-w-md mx-auto">
          {showResult ? (
            <div
              className={`rounded-2xl p-5 border shadow-lg w-full ${
                isCorrect
                  ? 'bg-[var(--success-bg)] border-[var(--success-border)]'
                  : 'bg-[var(--error-bg)] border-[#E5B5AE]'
              }`}
              style={{ animation: 'slideUp 0.35s ease' }}
            >
              <div className="flex items-start gap-3">
                <div className="bg-white p-1.5 rounded-full shadow-sm shrink-0">
                  <span
                    className={`material-symbols-outlined text-xl ${
                      isCorrect ? 'text-[var(--success)]' : 'text-[var(--error)]'
                    }`}
                    style={{ fontVariationSettings: "'FILL' 1" }}
                  >
                    {isCorrect ? 'favorite' : 'heart_broken'}
                  </span>
                </div>
                <div className="flex-1">
                  <h3
                    className={`font-cinzel font-bold text-lg mb-1 ${
                      isCorrect ? 'text-[var(--success-dark)]' : 'text-[#9C2F1F]'
                    }`}
                  >
                    {isCorrect ? 'A paz esteja contigo!' : 'Ainda não é isso…'}
                  </h3>
                  <p
                    className={`text-sm leading-snug mb-1 ${
                      isCorrect ? 'text-[#388E3C]' : 'text-[#8E2A1E]'
                    }`}
                  >
                    {exercise.explanation}
                  </p>
                  {!isCorrect && (
                    <p className="text-xs font-semibold text-[#8E2A1E] mb-1">
                      {doves > 0
                        ? `Uma pomba voou. Restam ${doves}.`
                        : 'Sua última pomba voou…'}
                    </p>
                  )}
                  <button
                    onClick={nextAfterFeedback}
                    className={`btn-3d w-full py-3 text-sm uppercase tracking-wide mt-2 ${
                      isCorrect ? 'btn-3d-green' : 'btn-3d-red'
                    }`}
                  >
                    Continuar
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <button
              onClick={checkAnswer}
              className="btn-3d btn-3d-blue w-full font-cinzel text-lg py-4 tracking-widest"
              disabled={
                exercise.type === 'fill_blank' ? !fillAnswer.trim() : selected === null
              }
            >
              VERIFICAR
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
