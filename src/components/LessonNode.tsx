import Link from 'next/link';
import type { Lesson } from '@/data/lessons';

interface LessonNodeProps {
  lesson: Lesson;
  index: number;
}

export default function LessonNode({ lesson, index }: LessonNodeProps) {
  const isLocked = lesson.status === 'locked';
  const isCompleted = lesson.status === 'completed';
  const isAvailable = lesson.status === 'available';

  const nodeContent = (
    <div
      className={`lesson-node ${
        isCompleted
          ? 'lesson-node-completed'
          : isAvailable
          ? 'lesson-node-available'
          : 'lesson-node-locked'
      }`}
      style={{
        marginLeft: index % 2 === 0 ? '0' : '60px',
        animationDelay: `${index * 0.1}s`,
      }}
    >
      <div className="lesson-node-circle">
        {isCompleted ? (
          <span className="lesson-node-check">✓</span>
        ) : isLocked ? (
          <span className="lesson-node-lock">🔒</span>
        ) : (
          <span className="lesson-node-icon">{lesson.icon}</span>
        )}
      </div>
      <div className="lesson-node-info">
        <h4 className="lesson-node-title">{lesson.title}</h4>
        <p className="lesson-node-desc">{lesson.description}</p>
        {!isLocked && (
          <span className="lesson-node-xp">+{lesson.xpReward} XP</span>
        )}
      </div>
    </div>
  );

  if (isLocked) {
    return nodeContent;
  }

  return (
    <Link href={`/lesson/${lesson.id}`} className="lesson-node-link">
      {nodeContent}
    </Link>
  );
}
