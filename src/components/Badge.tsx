import type { Badge as BadgeType } from '@/data/user';

interface BadgeProps {
  badge: BadgeType;
}

export default function Badge({ badge }: BadgeProps) {
  return (
    <div className={`badge ${badge.unlocked ? 'badge-unlocked' : 'badge-locked'}`}>
      <div className="badge-icon-container">
        <span className="badge-icon">{badge.icon}</span>
      </div>
      <div className="badge-info">
        <span className="badge-title">{badge.title}</span>
        <span className="badge-desc">{badge.description}</span>
      </div>
    </div>
  );
}
