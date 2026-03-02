import Link from 'next/link';
import type { Trail } from '@/data/trails';
import ProgressBar from './ProgressBar';

interface TrailCardProps {
  trail: Trail;
}

export default function TrailCard({ trail }: TrailCardProps) {
  const progress = trail.completedLessons / trail.totalLessons;
  const isStarted = trail.completedLessons > 0;

  return (
    <Link href={`/trail/${trail.id}`} className="trail-card">
      <div className="trail-card-header">
        <div
          className="trail-card-icon"
          style={{ backgroundColor: `${trail.color}18` }}
        >
          <span>{trail.icon}</span>
        </div>
        <span className="trail-card-category" style={{ color: trail.color }}>
          {trail.category}
        </span>
      </div>
      <h3 className="trail-card-title">{trail.title}</h3>
      <p className="trail-card-description">{trail.description}</p>
      <div className="trail-card-footer">
        <ProgressBar
          value={trail.completedLessons}
          max={trail.totalLessons}
          color={trail.color}
        />
        <span className="trail-card-progress-text">
          {isStarted
            ? `${trail.completedLessons}/${trail.totalLessons} lições`
            : `${trail.totalLessons} lições`}
        </span>
      </div>
    </Link>
  );
}
