import Link from 'next/link';
import { trails } from '@/data/trails';
import { getLessonsByTrail } from '@/data/lessons';
import LessonNode from '@/components/LessonNode';
import ProgressBar from '@/components/ProgressBar';

interface TrailPageProps {
  params: Promise<{ id: string }>;
}

export default async function TrailPage({ params }: TrailPageProps) {
  const { id } = await params;
  const trail = trails.find((t) => t.id === id);

  if (!trail) {
    return (
      <main className="page-container">
        <div className="lesson-empty">
          <span className="lesson-empty-icon">🔍</span>
          <h2>Trilha não encontrada</h2>
          <Link href="/" className="btn btn-primary">
            Voltar ao início
          </Link>
        </div>
      </main>
    );
  }

  const lessons = getLessonsByTrail(id);

  return (
    <main className="page-container">
      <header className="trail-page-header" style={{ borderColor: trail.color }}>
        <Link href="/" className="trail-back">
          ← Voltar
        </Link>
        <div className="trail-page-icon" style={{ backgroundColor: `${trail.color}18` }}>
          <span>{trail.icon}</span>
        </div>
        <h1 className="trail-page-title">{trail.title}</h1>
        <p className="trail-page-desc">{trail.description}</p>
        <div className="trail-page-progress">
          <ProgressBar
            value={trail.completedLessons}
            max={trail.totalLessons}
            color={trail.color}
            showLabel
          />
        </div>
      </header>

      <section className="trail-lessons">
        <div className="trail-path">
          {lessons.map((lesson, index) => (
            <div key={lesson.id} className="trail-path-item">
              {index > 0 && <div className="trail-path-connector" />}
              <LessonNode lesson={lesson} index={index} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
