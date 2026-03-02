export interface Trail {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  totalLessons: number;
  completedLessons: number;
  category: string;
}

export const trails: Trail[] = [
  {
    id: 'fundamentos-da-fe',
    title: 'Fundamentos da Fé',
    description: 'Descubra os pilares essenciais da fé católica através do Credo e do Catecismo.',
    icon: '⛪',
    color: '#D4A853',
    totalLessons: 6,
    completedLessons: 3,
    category: 'Doutrina',
  },
  {
    id: 'sacramentos',
    title: 'Os Sacramentos',
    description: 'Aprofunde-se nos sete sacramentos e sua importância na vida cristã.',
    icon: '🕊️',
    color: '#7C8C5D',
    totalLessons: 7,
    completedLessons: 0,
    category: 'Liturgia',
  },
  {
    id: 'vida-dos-santos',
    title: 'Vida dos Santos',
    description: 'Conheça a história inspiradora dos santos e suas lições para o mundo atual.',
    icon: '✨',
    color: '#B8860B',
    totalLessons: 5,
    completedLessons: 0,
    category: 'Hagiografia',
  },
  {
    id: 'evangelho-diario',
    title: 'Evangelho no Dia a Dia',
    description: 'Reflexões práticas sobre como viver o Evangelho em cada momento.',
    icon: '📖',
    color: '#8B4513',
    totalLessons: 5,
    completedLessons: 0,
    category: 'Espiritualidade',
  },
];
