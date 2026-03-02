import { userProfile } from '@/data/user';

export default function StreakCard() {
  const { streak, longestStreak } = userProfile;

  return (
    <div className="streak-card">
      <div className="streak-flame">
        <span className="streak-flame-icon">🕯️</span>
        <div className="streak-number">{streak}</div>
      </div>
      <div className="streak-info">
        <h3 className="streak-title">Dias de Oração</h3>
        <p className="streak-subtitle">
          Recorde: {longestStreak} dias
        </p>
      </div>
      <div className="streak-days">
        {['S', 'T', 'Q', 'Q', 'S', 'S', 'D'].map((day, i) => (
          <div
            key={i}
            className={`streak-day ${i < streak % 7 || streak >= 7 ? 'streak-day-active' : ''}`}
          >
            <span className="streak-day-label">{day}</span>
            {(i < streak % 7 || streak >= 7) && <span className="streak-day-check">✓</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
