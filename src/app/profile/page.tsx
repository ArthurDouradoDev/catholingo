import Badge from '@/components/Badge';
import { userProfile } from '@/data/user';

export default function ProfilePage() {
  const {
    name,
    avatar,
    level,
    totalXP,
    streak,
    longestStreak,
    lessonsCompleted,
    daysActive,
    badges,
    weeklyActivity,
  } = userProfile;

  const dayLabels = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
  const maxActivity = Math.max(...weeklyActivity, 1);

  return (
    <main className="page-container">
      <header className="profile-header">
        <div className="profile-avatar">
          <span className="profile-avatar-emoji">{avatar}</span>
        </div>
        <h1 className="profile-name">{name}</h1>
        <span className="profile-level">Nível {level}</span>
      </header>

      <section className="profile-stats">
        <div className="stat-card">
          <span className="stat-value">{totalXP}</span>
          <span className="stat-label">XP Total</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{streak} 🕯️</span>
          <span className="stat-label">Streak</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{lessonsCompleted}</span>
          <span className="stat-label">Lições</span>
        </div>
        <div className="stat-card">
          <span className="stat-value">{daysActive}</span>
          <span className="stat-label">Dias Ativos</span>
        </div>
      </section>

      <section className="home-section">
        <div className="section-header">
          <h2 className="section-title">Atividade Semanal</h2>
        </div>
        <div className="activity-chart">
          {weeklyActivity.map((activity, i) => (
            <div key={i} className="activity-bar-container">
              <div className="activity-bar-wrapper">
                <div
                  className="activity-bar"
                  style={{
                    height: `${(activity / maxActivity) * 100}%`,
                    opacity: activity > 0 ? 1 : 0.2,
                  }}
                />
              </div>
              <span className="activity-label">{dayLabels[i]}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="section-header">
          <h2 className="section-title">Conquistas</h2>
          <span className="section-badge">
            {badges.filter((b) => b.unlocked).length}/{badges.length}
          </span>
        </div>
        <div className="badges-grid">
          {badges.map((badge) => (
            <Badge key={badge.id} badge={badge} />
          ))}
        </div>
      </section>

      <section className="home-section">
        <div className="profile-extra-stats">
          <div className="extra-stat">
            <span className="extra-stat-label">Maior Streak</span>
            <span className="extra-stat-value">{longestStreak} dias</span>
          </div>
          <div className="extra-stat">
            <span className="extra-stat-label">Membro desde</span>
            <span className="extra-stat-value">Fev 2025</span>
          </div>
        </div>
      </section>
    </main>
  );
}
