import { userProfile } from '@/data/user';
import ProgressBar from './ProgressBar';

export default function XPBar() {
  const { level, currentXP, xpToNextLevel, totalXP } = userProfile;

  return (
    <div className="xp-bar-container">
      <div className="xp-bar-header">
        <div className="xp-level-badge">
          <span className="xp-level-number">{level}</span>
        </div>
        <div className="xp-bar-info">
          <span className="xp-bar-label">Nível {level}</span>
          <span className="xp-bar-value">{currentXP}/{xpToNextLevel} XP</span>
        </div>
      </div>
      <ProgressBar
        value={currentXP}
        max={xpToNextLevel}
        color="#D4A853"
        height={6}
      />
      <span className="xp-total">{totalXP} XP total</span>
    </div>
  );
}
