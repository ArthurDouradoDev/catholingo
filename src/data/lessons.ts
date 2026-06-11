// Catálogo estático das lições. O status (concluída/disponível/bloqueada) é
// derivado do progresso do usuário em src/lib/game.ts, nunca gravado aqui.
// O conteúdo de leitura vem de lessonContent.json (gerado por scripts/build-lessons.mjs).

export interface Lesson {
  id: string;
  trailId: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  xpReward: number;
}

export const lessons: Lesson[] = [
  // Fundamentos da Fé
  {
    id: 'fund-1',
    trailId: 'fundamentos-da-fe',
    title: 'O Credo Apostólico',
    description: 'Por que a Igreja resume a fé em um Símbolo e o que significa dizer "Creio".',
    icon: '📿',
    order: 1,
    xpReward: 25,
  },
  {
    id: 'fund-2',
    trailId: 'fundamentos-da-fe',
    title: 'Deus Pai Todo-Poderoso',
    description: 'O primeiro artigo do Credo: a onipotência paternal de Deus.',
    icon: '🌟',
    order: 2,
    xpReward: 30,
  },
  {
    id: 'fund-3',
    trailId: 'fundamentos-da-fe',
    title: 'Jesus Cristo, Filho Único',
    description: 'O nome de Jesus, a Encarnação e o Mistério Pascal.',
    icon: '✝️',
    order: 3,
    xpReward: 30,
  },
  {
    id: 'fund-4',
    trailId: 'fundamentos-da-fe',
    title: 'O Espírito Santo',
    description: 'A terceira Pessoa da Trindade, Pentecostes e os sete dons.',
    icon: '🕊️',
    order: 4,
    xpReward: 30,
  },
  {
    id: 'fund-5',
    trailId: 'fundamentos-da-fe',
    title: 'A Santa Igreja Católica',
    description: 'A convocação de Deus: una, santa, católica e apostólica.',
    icon: '⛪',
    order: 5,
    xpReward: 35,
  },
  {
    id: 'fund-6',
    trailId: 'fundamentos-da-fe',
    title: 'A Vida Eterna',
    description: 'As últimas coisas: morte, juízo, Céu e Purgatório.',
    icon: '🌅',
    order: 6,
    xpReward: 35,
  },

  // Sacramentos
  {
    id: 'sacr-1',
    trailId: 'sacramentos',
    title: 'O que são os Sacramentos?',
    description: 'Introdução aos sinais visíveis e eficazes da graça invisível.',
    icon: '💧',
    order: 1,
    xpReward: 25,
  },
  {
    id: 'sacr-2',
    trailId: 'sacramentos',
    title: 'O Batismo',
    description: 'O sacramento da iniciação cristã e o novo nascimento.',
    icon: '🌊',
    order: 2,
    xpReward: 30,
  },
  {
    id: 'sacr-3',
    trailId: 'sacramentos',
    title: 'A Eucaristia',
    description: 'O corpo e sangue de Cristo: fonte e ápice da vida cristã.',
    icon: '🍞',
    order: 3,
    xpReward: 35,
  },
  {
    id: 'sacr-4',
    trailId: 'sacramentos',
    title: 'A Confirmação',
    description: 'O sacramento que nos fortalece com os dons do Espírito Santo.',
    icon: '🔥',
    order: 4,
    xpReward: 30,
  },
  {
    id: 'sacr-5',
    trailId: 'sacramentos',
    title: 'A Confissão',
    description: 'O sacramento da reconciliação e do perdão divino.',
    icon: '🙏',
    order: 5,
    xpReward: 30,
  },
  {
    id: 'sacr-6',
    trailId: 'sacramentos',
    title: 'O Matrimônio',
    description: 'O sacramento do amor conjugal como reflexo do amor de Cristo.',
    icon: '💍',
    order: 6,
    xpReward: 30,
  },
  {
    id: 'sacr-7',
    trailId: 'sacramentos',
    title: 'A Ordem',
    description: 'O sacramento do serviço ministerial na Igreja.',
    icon: '📜',
    order: 7,
    xpReward: 35,
  },

  // Vida dos Santos
  {
    id: 'sant-1',
    trailId: 'vida-dos-santos',
    title: 'São Francisco de Assis',
    description: 'O poverello de Assis e sua radical pobreza evangélica.',
    icon: '🐦',
    order: 1,
    xpReward: 25,
  },
  {
    id: 'sant-2',
    trailId: 'vida-dos-santos',
    title: 'Santa Teresinha de Lisieux',
    description: 'O "caminho pequeno" da Doutora do Amor.',
    icon: '🌹',
    order: 2,
    xpReward: 25,
  },
  {
    id: 'sant-3',
    trailId: 'vida-dos-santos',
    title: 'Santo Agostinho',
    description: 'De pecador a Doutor da Igreja: a conversão de Agostinho.',
    icon: '📚',
    order: 3,
    xpReward: 30,
  },
  {
    id: 'sant-4',
    trailId: 'vida-dos-santos',
    title: 'São Tomás de Aquino',
    description: 'O "Boi Mudo" que revolucionou a teologia cristã.',
    icon: '🎓',
    order: 4,
    xpReward: 30,
  },
  {
    id: 'sant-5',
    trailId: 'vida-dos-santos',
    title: 'Santa Teresa de Ávila',
    description: 'A mística de Ávila e sua experiência de oração.',
    icon: '🔥',
    order: 5,
    xpReward: 35,
  },

  // Evangelho no Dia a Dia
  {
    id: 'evang-1',
    trailId: 'evangelho-diario',
    title: 'O Sermão da Montanha',
    description: 'As Bem-aventuranças e a vida segundo o Evangelho.',
    icon: '⛰️',
    order: 1,
    xpReward: 25,
  },
  {
    id: 'evang-2',
    trailId: 'evangelho-diario',
    title: 'As Parábolas de Jesus',
    description: 'Histórias que revelam os mistérios do Reino de Deus.',
    icon: '🌱',
    order: 2,
    xpReward: 25,
  },
  {
    id: 'evang-3',
    trailId: 'evangelho-diario',
    title: 'Os Milagres',
    description: 'Os sinais de Jesus e o que revelam sobre sua natureza divina.',
    icon: '💫',
    order: 3,
    xpReward: 30,
  },
  {
    id: 'evang-4',
    trailId: 'evangelho-diario',
    title: 'O Mandamento do Amor',
    description: 'Amar a Deus e ao próximo: o coração do Evangelho.',
    icon: '❤️',
    order: 4,
    xpReward: 30,
  },
  {
    id: 'evang-5',
    trailId: 'evangelho-diario',
    title: 'A Oração do Pai Nosso',
    description: 'A oração que Jesus nos ensinou, verso a verso.',
    icon: '🙏',
    order: 5,
    xpReward: 35,
  },
];

export function getLessonsByTrail(trailId: string): Lesson[] {
  return lessons.filter((l) => l.trailId === trailId).sort((a, b) => a.order - b.order);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return lessons.find((l) => l.id === lessonId);
}
