'use client';

import { useState, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getExercisesByLesson, type Exercise } from '@/data/exercises';
import { getLessonById } from '@/data/lessons';
import { trails } from '@/data/trails';

interface LessonClientProps {
  lessonId: string;
}

export default function LessonClient({ lessonId }: LessonClientProps) {
  const router = useRouter();
  const lesson = getLessonById(lessonId);
  const exercises = getExercisesByLesson(lessonId);
  const trail = trails.find(t => t.id === lesson?.trailId) || trails[0]; // fallback to first

  const [showContent, setShowContent] = useState(!!(lesson?.content && lesson.content.length > 0));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [fillAnswer, setFillAnswer] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [xpEarned, setXpEarned] = useState(0);
  
  // Mounted check to prevent hydration mismatch since we might depend on window height or similar
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const currentExercise = exercises[currentIndex];

  const startExercises = useCallback(() => {
    setShowContent(false);
  }, []);

  const checkAnswer = useCallback(() => {
    if (!currentExercise) return;

    let correct = false;

    if (currentExercise.type === 'fill_blank') {
      correct =
        fillAnswer.trim().toLowerCase() ===
        (currentExercise.correctAnswer as string).toLowerCase();
    } else {
      correct = selectedAnswer === currentExercise.correctAnswer;
    }

    setIsCorrect(correct);
    setShowResult(true);
    if (correct) {
      setScore((s) => s + 1);
    }
  }, [currentExercise, selectedAnswer, fillAnswer]);

  const nextExercise = useCallback(() => {
    setShowResult(false);
    setSelectedAnswer(null);
    setFillAnswer('');

    if (currentIndex + 1 >= exercises.length) {
      const totalXP = Math.round(
        (score / exercises.length) * (lesson?.xpReward || 25)
      );
      setXpEarned(totalXP);
      setIsComplete(true);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, exercises.length, score, lesson?.xpReward]);

  if (!mounted) return null;

  if (!lesson || exercises.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-screen text-center p-8 bg-white">
        <span className="text-4xl mb-4">📭</span>
        <h2 className="text-xl font-bold mb-6">Lição não encontrada</h2>
        <button onClick={() => router.back()} className="gold-gradient-btn text-white px-8 py-3 rounded-xl font-bold">
          Voltar
        </button>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-screen bg-[var(--secondary-cream)] p-6 text-center">
        <div className="text-6xl mb-6 animate-[bounceIn_0.6s_ease]">🎉</div>
        <h2 className="text-2xl font-bold text-[var(--text-charcoal)] mb-2">Lição Concluída!</h2>
        <p className="text-[var(--text-secondary)] mb-8">{lesson.title}</p>

        <div className="flex gap-6 mb-12">
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-[var(--primary-gold-dark)]">{score}/{exercises.length}</span>
            <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wide">Acertos</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-[var(--primary-gold-dark)]">+{xpEarned}</span>
            <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wide">XP</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-bold text-[var(--primary-gold-dark)]">{Math.round((score / exercises.length) * 100)}%</span>
            <span className="text-xs text-[var(--text-secondary)] uppercase tracking-wide">Precisão</span>
          </div>
        </div>

        <button
          onClick={() => router.back()}
          className="gold-gradient-btn w-full max-w-sm text-white font-cinzel font-semibold text-lg py-4 rounded-2xl shadow-lg active:translate-y-0.5 transition-transform"
        >
          CONTINUAR
        </button>
      </div>
    );
  }

  // ============== READING VIEW (idea.md_2) ==============
  if (showContent && lesson.content) {
    return (
      <div className="parchment-texture min-h-screen w-full flex flex-col justify-between overflow-hidden antialiased selection:bg-[#E8DCC5] selection:text-[#2C2420]">
        
        <header className="pt-12 px-6 pb-4 w-full relative z-10 bg-gradient-to-b from-[#FDFBF7] to-transparent">
          <div className="flex items-center justify-between mb-4 max-w-md mx-auto">
            <button onClick={() => router.back()} className="text-[#5D5550] hover:text-[#2C2420] transition-colors p-2 -ml-2 rounded-full active:bg-[#F0EAE0]">
              <span className="material-symbols-outlined text-2xl">close</span>
            </button>
            <div className="flex items-center gap-1">
              <span className="material-symbols-outlined text-[#C6A87C] text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
              <span className="text-xs font-bold text-[#C6A87C] tracking-wide">12</span>
            </div>
          </div>
          <div className="w-full max-w-md mx-auto bg-[#EAE5D9] h-1.5 rounded-full overflow-hidden">
            <div className="bg-[#C6A87C] h-full w-[20%] rounded-full shadow-[0_0_10px_rgba(198,168,124,0.4)]"></div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto px-6 pb-24 scroll-smooth">
          <div className="max-w-md mx-auto h-full flex flex-col justify-center py-6">
            
            <div className="text-center mb-6 animate-[fadeIn_0.6s_ease-out_forwards]">
              <span className="inline-block px-3 py-1 rounded-full border border-[#D9CDB8] bg-[#F7F3EB] text-[11px] font-bold tracking-widest uppercase text-[#8B6E4E]">
                {trail.title}
              </span>
            </div>

            <article className="relative mb-10 animate-[fadeIn_0.8s_ease-out_0.2s_forwards]">
              <div className="absolute -top-6 -left-4 text-9xl font-cinzel text-[#F0E6D2] -z-10 select-none opacity-50">
                {lesson.order}
              </div>
              <h2 className="font-cinzel text-xl text-center text-[#8B2E2E] mb-6 font-semibold">
                {lesson.title}
              </h2>
              <div className="font-serif-text text-[1.15rem] leading-[1.8] text-[#2C2420] text-justify hyphens-auto">
                {lesson.content.map((paragraph, index) => {
                  // Simulate paragraph formatting (e.g. quotes vs normal text)
                  if (paragraph.startsWith('"')) {
                    return (
                        <div key={index} className="pl-4 border-l-2 border-[#C6A87C] italic text-[#5D5550] text-[1.05rem] my-4">
                            {paragraph}
                        </div>
                    );
                  }
                  return (
                    <p key={index} className="mb-4">
                      {index === 0 && <span className="text-[#8B2E2E] font-bold text-lg mr-1 ml-1">§{lesson.order}</span>}
                      {paragraph}
                    </p>
                  );
                })}
              </div>
            </article>

            <section className="animate-[fadeIn_0.8s_ease-out_0.4s_forwards]">
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px bg-[#EAE5D9] flex-1"></div>
                <h3 className="font-cinzel text-xs tracking-[0.2em] text-[#8B6E4E] uppercase">Connections</h3>
                <div className="h-px bg-[#EAE5D9] flex-1"></div>
              </div>
              <div className="flex flex-wrap gap-3 justify-center">
                <button className="group flex items-center gap-3 bg-white border border-[#EAE5D9] pl-2 pr-4 py-2 rounded-xl shadow-sm hover:shadow-md hover:border-[#C6A87C] transition-all duration-300 w-full active:scale-[0.98]">
                  <div className="w-10 h-10 rounded-full bg-[#F5F0E6] flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[#8B2E2E] text-xl">history_edu</span>
                  </div>
                  <div className="text-left flex-1">
                    <p className="text-[10px] uppercase tracking-wider text-[#8B6E4E] font-bold mb-0.5">Context</p>
                    <p className="text-sm text-[#2C2420] font-serif-text line-clamp-1">Historical Reference</p>
                  </div>
                  <span className="material-symbols-outlined text-[#D9CDB8] group-hover:text-[#C6A87C] text-lg transition-colors">arrow_forward_ios</span>
                </button>
              </div>
            </section>
          </div>
        </main>

        <footer className="fixed bottom-0 w-full p-6 bg-gradient-to-t from-[#FDFBF7] via-[#FDFBF7] to-transparent z-20">
          <div className="max-w-md mx-auto">
            <button 
              onClick={startExercises}
              className="w-full gold-gradient-btn text-white font-cinzel font-semibold text-lg py-4 rounded-2xl shadow-lg relative overflow-hidden group active:translate-y-0.5 transition-all"
            >
              <span className="relative z-10 tracking-widest">CONTINUE</span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </button>
          </div>
        </footer>
      </div>
    );
  }

  // ============== QUIZ VIEW (idea.md_3) ==============
  const progressPercent = ((currentIndex + 1) / exercises.length) * 100;

  return (
    <div className="bg-[var(--secondary-cream)] h-screen w-full flex flex-col items-center selection:bg-[#D4AF37] selection:text-white relative">
      <div className="w-full h-full max-w-md bg-[var(--secondary-cream)] flex flex-col relative px-6 pt-12 pb-8 overflow-y-auto no-scrollbar">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8 w-full sticky top-0 bg-[var(--secondary-cream)] z-10 py-2">
          <button onClick={() => router.back()} className="flex items-center cursor-pointer text-gray-400 hover:text-[#2C2C2C] transition-colors p-2 -ml-2">
            <span className="material-symbols-outlined text-3xl">close</span>
          </button>
          <div className="flex-1 mx-4 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-[#D4AF37] rounded-full transition-all duration-300" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <div className="flex items-center gap-1.5 text-[#D4AF37]">
            <span className="font-cinzel font-bold text-lg">12</span>
            <span className="material-symbols-outlined text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>mode_heat</span>
          </div>
        </div>

        {/* Question Area */}
        <div className="flex flex-col justify-center mb-6 mt-4">
          <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold mb-4 font-cinzel text-center">
            {trail.title} • {currentExercise.type.replace('_', ' ')}
          </span>
          <h1 className="text-2xl md:text-3xl font-serif text-center leading-relaxed text-[#2C2C2C]">
            {currentExercise.question}
          </h1>
          <div className="w-16 h-1 bg-[#D4AF37] mx-auto mt-8 opacity-30 rounded-full"></div>
        </div>

        {/* Options / Input */}
        <div className="space-y-4 w-full mb-32">
          {currentExercise.type === 'fill_blank' ? (
            <input
              type="text"
              value={fillAnswer}
              onChange={(e) => setFillAnswer(e.target.value)}
              placeholder="Digite sua resposta..."
              className="w-full p-4 rounded-2xl border-2 border-gray-200 bg-white shadow-sm focus:border-[#D4AF37] outline-none text-lg"
              disabled={showResult}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && fillAnswer.trim() && !showResult) {
                  checkAnswer();
                }
              }}
            />
          ) : (
            currentExercise.options?.map((option, i) => {
              const isSelected = selectedAnswer === i;
              const isCorrectTarget = i === currentExercise.correctAnswer;
              
              let btnClass = "w-full p-4 rounded-2xl border-2 border-transparent bg-white shadow-sm hover:border-gray-200 transition-all flex items-center group text-left";
              let labelClass = "w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center mr-4 text-gray-400 font-medium group-hover:border-[#D4AF37] group-hover:text-[#D4AF37] transition-colors text-sm";
              
              if (showResult) {
                if (isSelected && !isCorrectTarget) {
                  btnClass = "w-full p-4 rounded-2xl border-2 border-[var(--error)] bg-[var(--error-bg)] opacity-80 flex items-center text-left";
                  labelClass = "w-8 h-8 rounded-full bg-[var(--error)] text-white flex items-center justify-center mr-4 font-medium text-sm border border-[var(--error)]";
                } else if (isCorrectTarget) {
                  btnClass = "w-full p-4 rounded-2xl border-2 correct-answer-glow relative overflow-hidden transition-all flex items-center text-left";
                  labelClass = "w-8 h-8 rounded-full bg-[#4CAF50] text-white flex items-center justify-center mr-4 font-medium text-sm border border-[#4CAF50]";
                } else {
                  btnClass += " opacity-60"; // fade out others
                }
              } else if (isSelected) {
                btnClass = "w-full p-4 rounded-2xl border-2 border-[#D4AF37] bg-[#FFF9E6] shadow-sm transition-all flex items-center text-left";
                labelClass = "w-8 h-8 rounded-full bg-[#D4AF37] text-white flex items-center justify-center mr-4 font-medium text-sm";
              }

              return (
                <button
                  key={i}
                  onClick={() => !showResult && setSelectedAnswer(i)}
                  className={btnClass}
                  disabled={showResult}
                >
                  <div className={labelClass}>
                    {(showResult && isCorrectTarget) ? <span className="material-symbols-outlined text-sm font-bold">check</span> : String.fromCharCode(65 + i)}
                  </div>
                  <span className={`font-medium text-lg ${showResult && isCorrectTarget ? 'text-[#1b5e20] font-semibold' : 'text-[#2C2C2C]'}`}>
                    {option}
                  </span>
                  {showResult && isCorrectTarget && (
                    <div className="absolute right-0 top-0 h-full w-12 bg-gradient-to-l from-white/20 to-transparent pointer-events-none"></div>
                  )}
                </button>
              );
            })
          )}
        </div>

        {/* Footer actions */}
        <div className="fixed bottom-0 left-0 right-0 bg-gradient-to-t from-[var(--secondary-cream)] via-[var(--secondary-cream)] to-transparent pt-8 pb-6 px-6 z-20">
          <div className="max-w-md mx-auto relative">
            {showResult ? (
              <div className={`rounded-2xl p-5 border shadow-lg animate-[fadeIn_0.5s_ease-out] w-full ${isCorrect ? 'bg-[#E8F5E9] border-[#A5D6A7]' : 'bg-[var(--error-bg)] border-[#ef9a9a]'}`}>
                <div className="flex items-start gap-3">
                  <div className="bg-white p-1.5 rounded-full shadow-sm shrink-0">
                    <span className={`material-symbols-outlined text-xl ${isCorrect ? 'text-[#4CAF50]' : 'text-[var(--error)]'}`}>
                      {isCorrect ? 'favorite' : 'close'}
                    </span>
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-cinzel font-bold text-lg mb-1 ${isCorrect ? 'text-[#2E7D32]' : 'text-[#c62828]'}`}>
                      {isCorrect ? 'Peace be with you' : 'Not quite right'}
                    </h3>
                    <p className={`text-sm leading-snug mb-3 ${isCorrect ? 'text-[#388E3C]' : 'text-[#b71c1c]'}`}>
                      {currentExercise.explanation}
                    </p>
                    <button 
                      onClick={nextExercise}
                      className={`w-full py-3 text-white rounded-xl font-medium tracking-wide shadow-md transition-colors text-sm uppercase ${isCorrect ? 'bg-[#2E7D32] hover:bg-[#1B5E20]' : 'bg-[#c62828] hover:bg-[#b71c1c]'}`}
                    >
                      Continue
                    </button>
                  </div>
                </div>
              </div>
            ) : (
               <button
                  onClick={checkAnswer}
                  className="w-full gold-gradient-btn text-white font-cinzel font-semibold text-lg py-4 rounded-2xl shadow-lg relative overflow-hidden group active:translate-y-0.5 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={
                    currentExercise.type === 'fill_blank'
                      ? !fillAnswer.trim()
                      : selectedAnswer === null
                  }
                >
                  <span className="relative z-10 tracking-widest">VERIFICAR</span>
                </button>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
