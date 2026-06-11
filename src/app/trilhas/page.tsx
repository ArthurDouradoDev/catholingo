'use client';

import { trails } from '@/data/trails';
import { trailProgress } from '@/lib/derive';
import { useUser } from '@/lib/UserProvider';
import TrailCard from '@/components/TrailCard';

export default function TrailsPage() {
  const { progress, loaded } = useUser();
  const categories = [...new Set(trails.map((t) => t.category))];

  return (
    <main className="max-w-xl mx-auto px-5 pt-12 pb-32">
      <header className="mb-8 text-center">
        <h1 className="text-2xl font-bold serif-title text-[var(--text-charcoal)]">
          Trilhas de Aprendizado
        </h1>
        <p className="text-sm text-[var(--text-secondary)] mt-1">
          Explore os caminhos da fé católica
        </p>
      </header>

      <div className={`transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}>
        {categories.map((category) => (
          <section key={category} className="mb-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--marian-blue)] mb-3">
              {category}
            </h2>
            <div className="grid gap-3 md:grid-cols-2">
              {trails
                .filter((t) => t.category === category)
                .map((trail) => (
                  <TrailCard
                    key={trail.id}
                    trail={trail}
                    progress={trailProgress(trail.id, progress.completedLessons)}
                  />
                ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
