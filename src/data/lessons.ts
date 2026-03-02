export interface Lesson {
  id: string;
  trailId: string;
  title: string;
  description: string;
  content?: string[]; // Array of paragraphs for the explanatory content
  icon: string;
  order: number;
  status: 'completed' | 'available' | 'locked';
  xpReward: number;
}

export const lessons: Lesson[] = [
  // Fundamentos da Fé
  {
    id: 'fund-1',
    trailId: 'fundamentos-da-fe',
    title: 'O Credo Apostólico',
    description: 'Compreenda cada artigo do Credo e seu significado profundo.',
    icon: '📿',
    order: 1,
    status: 'completed',
    xpReward: 25,
  },
  {
    id: 'fund-2',
    trailId: 'fundamentos-da-fe',
    title: 'Deus Pai Todo-Poderoso',
    description: 'A natureza de Deus e seus atributos segundo a tradição católica.',
    icon: '🌟',
    order: 2,
    status: 'completed',
    xpReward: 30,
  },
  {
    id: 'fund-3',
    trailId: 'fundamentos-da-fe',
    title: 'Jesus Cristo, Filho Único',
    description: 'A Encarnação, vida e mistério pascal de Jesus Cristo.',
    icon: '✝️',
    order: 3,
    status: 'completed',
    xpReward: 30,
  },
  {
    id: 'fund-4',
    trailId: 'fundamentos-da-fe',
    title: 'O Espírito Santo',
    description: 'A terceira pessoa da Santíssima Trindade e sua ação na Igreja.',
    content: [
      'A crença no Espírito Santo professada no Credo não é um acréscimo posterior à fé da Igreja, mas pertence ao núcleo central da revelação cristã. O Espírito Santo é a Terceira Pessoa da Santíssima Trindade, consubstancial ao Pai e ao Filho.',
      'No Antigo Testamento, a promessa do Espírito Santo já era anunciada pelos profetas. No entanto, é no Novo Testamento que sua ação se revela plenamente. Jesus promete enviar o "Paráclito" (Consolador, Advogado), que ensinará os discípulos e recordará tudo o que Ele disse (cf. Jo 14,26).',
      'Essa promessa cumpriu-se de forma retumbante no dia de Pentecostes. Encontrando-se reunidos os Apóstolos com Maria no Cenáculo, o Espírito Santo desceu sobre eles sob a forma de línguas de fogo. Esse evento marca o início público da missão da Igreja.',
      'A ação do Espírito Santo na vida do cristão é multiforme: Ele habita em nós pelo Batismo, tornando-nos templos vivos; Ele nos concede os Seus sete dons (Sabedoria, Entendimento, Conselho, Fortaleza, Ciência, Piedade e Temor de Deus); e Ele guia a Igreja como verdadeira "alma" do corpo eclesial.',
      'Por isso, na liturgia e na vida pessoal, o cristão é frequentemente convidado a invocar: "Vinde, Espírito Santo, enchei os corações dos vossos fiéis e acendei neles o fogo do vosso amor."'
    ],
    icon: '🕊️',
    order: 4,
    status: 'available',
    xpReward: 30,
  },
  {
    id: 'fund-5',
    trailId: 'fundamentos-da-fe',
    title: 'A Santa Igreja Católica',
    description: 'A fundação, estrutura e missão da Igreja no mundo.',
    icon: '⛪',
    order: 5,
    status: 'locked',
    xpReward: 35,
  },
  {
    id: 'fund-6',
    trailId: 'fundamentos-da-fe',
    title: 'A Vida Eterna',
    description: 'As últimas coisas: morte, juízo, céu e purgatório.',
    icon: '🌅',
    order: 6,
    status: 'locked',
    xpReward: 35,
  },

  // Sacramentos
  {
    id: 'sacr-1',
    trailId: 'sacramentos',
    title: 'O que são os Sacramentos?',
    description: 'Introdução aos sinais visíveis da graça invisível.',
    content: [
      'Os sacramentos são o centro da vida litúrgica e espiritual da Igreja Católica. São definidos pela teologia clássica como "sinais visíveis e eficazes da graça invisível, instituídos por Jesus Cristo e confiados à Sua Igreja".',
      'Esses sinais não são meros símbolos representativos ou recordações de eventos passados. A eficácia sacramental significa que eles realmente transmitem a graça que significam (ex opere operato). A água do batismo, por exemplo, não apenas simboliza a purificação, mas realiza efetivamente a purificação da alma e o novo nascimento em Cristo.',
      'A Bíblia mostra que Jesus usou elementos físicos para realizar ações espirituais: o lodo para curar o cego, a água viva prometida à samaritana, o pão multiplicado. Seguindo esse princípio da encarnação (o divino tocando o humano através da matéria), os sacramentos utilizam elementos materiais (água, pão, vinho, óleo) e palavras acompanhantes (a forma) para comunicar a salvação.',
      'A Igreja reconhece o número de sete sacramentos, que abrangem todas as etapas importantes da vida humana, dando-lhes a semelhança com o percurso da vida natural: os de Iniciação (Batismo, Confirmação, Eucaristia), os de Cura ou Penais (Reconciliação, Unção dos Enfermos) e os de Serviço à Comunhão (Ordem, Matrimônio).',
      'Por fim, é crucial entender que é sempre Cristo mesmo quem atua nos sacramentos por meio do ministro. Quando o padre diz "Eu te batizo" ou "Eu te absolvo", é o próprio Jesus quem está batizando e absolvendo.'
    ],
    icon: '💧',
    order: 1,
    status: 'available',
    xpReward: 25,
  },
  {
    id: 'sacr-2',
    trailId: 'sacramentos',
    title: 'O Batismo',
    description: 'O sacramento da iniciação cristã e o novo nascimento.',
    icon: '🌊',
    order: 2,
    status: 'locked',
    xpReward: 30,
  },
  {
    id: 'sacr-3',
    trailId: 'sacramentos',
    title: 'A Eucaristia',
    description: 'O corpo e sangue de Cristo: fonte e ápice da vida cristã.',
    icon: '🍞',
    order: 3,
    status: 'locked',
    xpReward: 35,
  },
  {
    id: 'sacr-4',
    trailId: 'sacramentos',
    title: 'A Confirmação',
    description: 'O sacramento que nos fortalece com os dons do Espírito Santo.',
    icon: '🔥',
    order: 4,
    status: 'locked',
    xpReward: 30,
  },
  {
    id: 'sacr-5',
    trailId: 'sacramentos',
    title: 'A Confissão',
    description: 'O sacramento da reconciliação e do perdão divino.',
    icon: '🙏',
    order: 5,
    status: 'locked',
    xpReward: 30,
  },
  {
    id: 'sacr-6',
    trailId: 'sacramentos',
    title: 'O Matrimônio',
    description: 'O sacramento do amor conjugal como reflexo do amor de Cristo.',
    icon: '💍',
    order: 6,
    status: 'locked',
    xpReward: 30,
  },
  {
    id: 'sacr-7',
    trailId: 'sacramentos',
    title: 'A Ordem',
    description: 'O sacramento do serviço ministerial na Igreja.',
    icon: '📜',
    order: 7,
    status: 'locked',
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
    status: 'available',
    xpReward: 25,
  },
  {
    id: 'sant-2',
    trailId: 'vida-dos-santos',
    title: 'Santa Teresa de Lisieux',
    description: 'O "caminho pequeno" da Doutora do Amor.',
    icon: '🌹',
    order: 2,
    status: 'locked',
    xpReward: 25,
  },
  {
    id: 'sant-3',
    trailId: 'vida-dos-santos',
    title: 'Santo Agostinho',
    description: 'De pecador a Doutor da Igreja: a conversão de Agostinho.',
    icon: '📚',
    order: 3,
    status: 'locked',
    xpReward: 30,
  },
  {
    id: 'sant-4',
    trailId: 'vida-dos-santos',
    title: 'São Tomás de Aquino',
    description: 'O "Boi Mudo" que revolucionou a teologia cristã.',
    icon: '🎓',
    order: 4,
    status: 'locked',
    xpReward: 30,
  },
  {
    id: 'sant-5',
    trailId: 'vida-dos-santos',
    title: 'Santa Teresinha de Jesus',
    description: 'A mística de Ávila e sua experiência de oração.',
    icon: '🔥',
    order: 5,
    status: 'locked',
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
    status: 'available',
    xpReward: 25,
  },
  {
    id: 'evang-2',
    trailId: 'evangelho-diario',
    title: 'As Parábolas de Jesus',
    description: 'Histórias que revelam os mistérios do Reino de Deus.',
    icon: '🌱',
    order: 2,
    status: 'locked',
    xpReward: 25,
  },
  {
    id: 'evang-3',
    trailId: 'evangelho-diario',
    title: 'Os Milagres',
    description: 'Os sinais de Jesus e o que revelam sobre sua natureza divina.',
    icon: '💫',
    order: 3,
    status: 'locked',
    xpReward: 30,
  },
  {
    id: 'evang-4',
    trailId: 'evangelho-diario',
    title: 'O Mandamento do Amor',
    description: 'Amar a Deus e ao próximo: o coração do Evangelho.',
    icon: '❤️',
    order: 4,
    status: 'locked',
    xpReward: 30,
  },
  {
    id: 'evang-5',
    trailId: 'evangelho-diario',
    title: 'A Oração do Pai Nosso',
    description: 'A oração que Jesus nos ensinou, verso a verso.',
    icon: '🙏',
    order: 5,
    status: 'locked',
    xpReward: 35,
  },
];

export function getLessonsByTrail(trailId: string): Lesson[] {
  return lessons.filter((l) => l.trailId === trailId).sort((a, b) => a.order - b.order);
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return lessons.find((l) => l.id === lessonId);
}
