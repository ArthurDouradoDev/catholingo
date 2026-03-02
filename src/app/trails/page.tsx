import TrailCard from '@/components/TrailCard';
import { trails } from '@/data/trails';

export default function TrailsPage() {
  const categories = [...new Set(trails.map((t) => t.category))];

  return (
    <main className="page-container">
      <header className="page-header">
        <h1 className="page-title">Trilhas de Aprendizado</h1>
        <p className="page-subtitle">
          Explore os caminhos da fé católica
        </p>
      </header>

      {categories.map((category) => (
        <section key={category} className="home-section">
          <div className="section-header">
            <h2 className="section-title">{category}</h2>
          </div>
          <div className="trails-grid">
            {trails
              .filter((t) => t.category === category)
              .map((trail) => (
                <TrailCard key={trail.id} trail={trail} />
              ))}
          </div>
        </section>
      ))}
    </main>
  );
}
