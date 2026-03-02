import Link from 'next/link';
import { getLessonsByTrail } from '@/data/lessons';
import { trails } from '@/data/trails';
import { userProfile } from '@/data/user';

export default function Home() {
  const mainTrail = trails[0];
  const lessons = getLessonsByTrail(mainTrail.id);

  const xpProgress = Math.round((userProfile.currentXP / userProfile.xpToNextLevel) * 100);

  return (
    <main className="flex-1 overflow-y-auto no-scrollbar relative bg-[url('https://images.unsplash.com/photo-1529329736209-4089c7d0139b?q=80&w=2600&auto=format&fit=crop&ixlib=rb-4.0.3')] bg-fixed bg-cover min-h-screen">
      <div className="absolute inset-0 bg-[var(--bg-cream)]/95 pointer-events-none"></div>

      <header className="pt-12 pb-4 px-6 bg-[var(--bg-cream)] z-20 sticky top-0 shadow-sm border-b border-[var(--accent-soft-gold)]">
        <div className="flex justify-between items-center mb-4 max-w-md mx-auto">
          <div className="flex items-center space-x-2 bg-white px-3 py-1.5 rounded-full shadow-sm border border-[var(--accent-soft-gold)]">
            <span className="material-symbols-outlined candle-flame text-amber-500 text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              mode_heat
            </span>
            <span className="text-sm font-bold text-[var(--text-charcoal)]">{userProfile.streak} Days</span>
          </div>
          <div className="flex items-center space-x-1">
            <span className="material-symbols-outlined text-[var(--primary-gold)] text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }}>
              diamond
            </span>
            <span className="text-sm font-bold text-[var(--primary-gold-dark)]">{userProfile.totalXP}</span>
          </div>
        </div>

        <div className="space-y-1 max-w-md mx-auto">
          <div className="flex justify-between text-xs font-semibold tracking-wide uppercase text-[var(--text-secondary)]">
            <span>Level {userProfile.level}: {userProfile.name}</span>
            <span>{userProfile.currentXP} / {userProfile.xpToNextLevel} XP</span>
          </div>
          <div className="h-2 w-full bg-[var(--accent-soft-gold)] rounded-full overflow-hidden">
            <div 
              className="h-full bg-[var(--primary-gold)] rounded-full shadow-[0_0_10px_rgba(198,168,124,0.4)] transition-all duration-500" 
              style={{ width: `${xpProgress}%` }}
            ></div>
          </div>
        </div>
      </header>

      <div className="relative z-10 py-8 pb-32 px-6 flex flex-col items-center space-y-8 max-w-md mx-auto">
        <div className="text-center mb-4">
          <h2 className="text-lg font-bold text-[var(--primary-gold-dark)] tracking-widest uppercase">Unit 1</h2>
          <h1 className="text-2xl font-bold serif-title text-[var(--text-charcoal)]">{mainTrail.title}</h1>
          <p className="text-xs text-[var(--text-secondary)] mt-1 max-w-[200px] mx-auto leading-relaxed">
            {mainTrail.description}
          </p>
        </div>

        <div className="relative w-full max-w-[280px] flex flex-col items-center space-y-10">
          <svg className="absolute top-6 left-0 w-full h-[85%] -z-10 pointer-events-none opacity-40" preserveAspectRatio="none" viewBox="0 0 100 400">
            <path d="M50,0 C20,50 20,100 50,130 C80,160 80,210 50,240 C20,270 20,320 50,350" fill="none" stroke="#C6A87C" strokeDasharray="5,5" strokeWidth="2"></path>
          </svg>

          {lessons.map((lesson, idx) => {
            const isCompleted = lesson.status === 'completed';
            const isAvailable = lesson.status === 'available';
            const isLocked = lesson.status === 'locked';
            
            // Adjust repeating margins logic
            const margins = ['mt-0', 'ml-16', 'mr-12 opacity-80', 'ml-8 opacity-70'];
            const marginClass = margins[idx % margins.length];

            const nodeContent = (
              <>
                {isCompleted ? (
                   <div className="w-16 h-16 rounded-full bg-[var(--primary-gold)] shadow-lg shadow-[var(--primary-gold)]/30 flex items-center justify-center border-4 border-white relative overflow-hidden">
                     <span className="text-white text-[32px]">{lesson.icon}</span>
                     <div className="absolute inset-0 bg-black/10 flex items-end justify-center pb-1">
                       <span className="material-symbols-outlined text-white text-sm">check_small</span>
                     </div>
                   </div>
                ) : isAvailable ? (
                  <>
                    <div className="absolute inset-0 bg-[var(--primary-gold)]/20 rounded-full animate-ping"></div>
                    <div className="w-20 h-20 rounded-full bg-white shadow-xl shadow-[var(--primary-gold)]/20 flex items-center justify-center border-[6px] border-[var(--primary-gold)] z-10">
                      <span className="text-[var(--primary-gold-dark)] text-[32px]">{lesson.icon}</span>
                    </div>
                    {/* Tooltip for active node */}
                    <div className="absolute top-full mt-3 bg-[var(--primary-gold)] px-4 py-2 rounded-lg shadow-lg transform -translate-y-1 whitespace-nowrap z-20">
                      <span className="text-sm font-bold text-white uppercase tracking-wide block text-center">{lesson.title}</span>
                      <span className="text-[10px] text-white/80 block text-center font-normal">Lesson {idx + 1} of {mainTrail.totalLessons}</span>
                    </div>
                    <div className="absolute -top-2 -right-2 bg-amber-400 rounded-full p-1 border-2 border-white shadow-sm z-30">
                      <span className="material-symbols-outlined text-white text-[12px] block">star</span>
                    </div>
                  </>
                ) : (
                  <div className="w-16 h-16 rounded-full bg-[#E5E5E5] shadow-inner flex items-center justify-center border-4 border-white">
                    <span className="grayscale opacity-50 text-[30px]">{lesson.icon}</span>
                  </div>
                )}

                {/* Optional title below for non-active nodes */}
                {!isAvailable && (
                  <div className={isCompleted ? 
                    "absolute top-full mt-3 bg-white px-3 py-1.5 rounded-lg shadow-md border border-[var(--accent-soft-gold)] whitespace-nowrap z-20" : 
                    "mt-3 text-center"
                  }>
                    <span className={`text-xs uppercase tracking-wide ${isCompleted ? 'font-bold text-[var(--text-charcoal)]' : 'font-semibold text-gray-400'}`}>
                      {lesson.title}
                    </span>
                  </div>
                )}
              </>
            );

            if (isLocked) {
              return (
                <div key={lesson.id} className={`path-node group relative flex flex-col items-center ${marginClass}`}>
                  {nodeContent}
                </div>
              );
            }

            return (
              <Link 
                key={lesson.id} 
                href={`/lesson/${lesson.id}`} 
                className={`path-node group relative flex flex-col items-center ${marginClass}`}
              >
                {nodeContent}
              </Link>
            );
          })}

          <div className="path-node group relative flex flex-col items-center mt-4">
            <div className="w-14 h-14 rounded-xl bg-white shadow-md flex items-center justify-center border-2 border-[var(--accent-soft-gold)] transform rotate-45">
               <span className="material-symbols-outlined text-[var(--primary-gold)] text-[28px] transform -rotate-45" style={{ fontVariationSettings: "'FILL' 1" }}>
                  redeem
               </span>
            </div>
          </div>
        </div>

        <div className="w-full mt-10">
          <div className="relative bg-white p-6 rounded-2xl shadow-lg border border-[var(--accent-soft-gold)] overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <span className="material-symbols-outlined text-6xl">format_quote</span>
            </div>
            <div className="flex items-center space-x-2 mb-3">
              <div className="h-px flex-1 bg-[var(--primary-gold)] opacity-30"></div>
              <h3 className="text-xs font-bold text-[var(--primary-gold-dark)] uppercase tracking-widest">Daily Bread</h3>
              <div className="h-px flex-1 bg-[var(--primary-gold)] opacity-30"></div>
            </div>
            <p className="verse-text text-xl text-center leading-relaxed text-[var(--text-charcoal)] italic mb-4">
              “I am the light of the world. Whoever follows me will not walk in darkness, but will have the light of life.”
            </p>
            <p className="text-center text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wide">
              John 8:12
            </p>
            <div className="mt-4 flex justify-center">
              <button className="text-[var(--primary-gold-dark)] hover:text-[var(--primary-gold)] transition-colors">
                <span className="material-symbols-outlined text-xl">share</span>
              </button>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
