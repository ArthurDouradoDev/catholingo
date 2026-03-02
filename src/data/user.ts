export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface UserProfile {
  name: string;
  avatar: string;
  level: number;
  currentXP: number;
  xpToNextLevel: number;
  totalXP: number;
  streak: number;
  longestStreak: number;
  lessonsCompleted: number;
  daysActive: number;
  badges: Badge[];
  weeklyActivity: number[];
}

export const userProfile: UserProfile = {
  name: 'Peregrino',
  avatar: '🙏',
  level: 4,
  currentXP: 185,
  xpToNextLevel: 300,
  totalXP: 685,
  streak: 7,
  longestStreak: 12,
  lessonsCompleted: 3,
  daysActive: 14,
  badges: [
    {
      id: 'first-lesson',
      title: 'Primeiro Passo',
      description: 'Completou sua primeira lição',
      icon: '🌱',
      unlocked: true,
      unlockedAt: '2025-02-20',
    },
    {
      id: 'streak-3',
      title: 'Chama Acesa',
      description: 'Manteve um streak de 3 dias',
      icon: '🕯️',
      unlocked: true,
      unlockedAt: '2025-02-22',
    },
    {
      id: 'streak-7',
      title: 'Fiel Devoto',
      description: 'Manteve um streak de 7 dias',
      icon: '🔥',
      unlocked: true,
      unlockedAt: '2025-02-27',
    },
    {
      id: 'trail-complete',
      title: 'Peregrino',
      description: 'Completou uma trilha inteira',
      icon: '⭐',
      unlocked: false,
    },
    {
      id: 'streak-30',
      title: 'Contemplativo',
      description: 'Manteve um streak de 30 dias',
      icon: '👑',
      unlocked: false,
    },
    {
      id: 'all-trails',
      title: 'Doutor da Fé',
      description: 'Completou todas as trilhas',
      icon: '🏆',
      unlocked: false,
    },
  ],
  weeklyActivity: [2, 1, 3, 2, 0, 1, 3],
};
