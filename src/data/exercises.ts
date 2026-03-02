export type ExerciseType = 'multiple_choice' | 'true_false' | 'fill_blank' | 'reflection';

export interface Exercise {
  id: string;
  lessonId: string;
  type: ExerciseType;
  question: string;
  sourceReference?: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  order: number;
}

export const exercises: Exercise[] = [
  // Lição: O Espírito Santo (fund-4) — lição disponível para jogar
  {
    id: 'ex-fund4-1',
    lessonId: 'fund-4',
    type: 'multiple_choice',
    question: 'Qual é o evento em que o Espírito Santo desceu sobre os Apóstolos?',
    sourceReference: 'At 2, 1-4',
    options: ['Natal', 'Pentecostes', 'Páscoa', 'Ascensão'],
    correctAnswer: 1,
    explanation: 'Em Pentecostes, o Espírito Santo desceu sobre os Apóstolos em forma de línguas de fogo, dando-lhes coragem para anunciar o Evangelho a todos os povos.',
    order: 1,
  },
  {
    id: 'ex-fund4-2',
    lessonId: 'fund-4',
    type: 'true_false',
    question: 'O Espírito Santo é a terceira pessoa da Santíssima Trindade.',
    sourceReference: 'CIC §685',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 0,
    explanation: 'O Espírito Santo é verdadeiramente Deus, a terceira pessoa da Santíssima Trindade, procedente do Pai e do Filho, e com eles adorado e glorificado.',
    order: 2,
  },
  {
    id: 'ex-fund4-3',
    lessonId: 'fund-4',
    type: 'multiple_choice',
    question: 'Quantos são os dons do Espírito Santo segundo a tradição católica?',
    sourceReference: 'CIC §1831',
    options: ['5', '7', '9', '12'],
    correctAnswer: 1,
    explanation: 'Os sete dons do Espírito Santo são: sabedoria, entendimento, conselho, fortaleza, ciência, piedade e temor de Deus.',
    order: 3,
  },
  {
    id: 'ex-fund4-4',
    lessonId: 'fund-4',
    type: 'fill_blank',
    question: 'O Espírito Santo é chamado de "________" por Jesus no Evangelho de João.',
    sourceReference: 'Jo 14, 26',
    correctAnswer: 'Paráclito',
    explanation: 'Jesus prometeu enviar "outro Paráclito" (Consolador/Advogado) que estaria para sempre com os discípulos, ensinando e recordando todas as coisas.',
    order: 4,
  },
  {
    id: 'ex-fund4-5',
    lessonId: 'fund-4',
    type: 'multiple_choice',
    question: 'Qual destes NÃO é um símbolo tradicional do Espírito Santo?',
    sourceReference: 'CIC §694-701',
    options: ['Pomba', 'Fogo', 'Água', 'Estrela'],
    correctAnswer: 3,
    explanation: 'Os símbolos tradicionais do Espírito Santo incluem: água, unção, fogo, nuvem e luz, selo, mão, dedo e pomba. A estrela não é um símbolo tradicional do Espírito Santo.',
    order: 5,
  },

  // Lição: O que são os Sacramentos? (sacr-1)
  {
    id: 'ex-sacr1-1',
    lessonId: 'sacr-1',
    type: 'multiple_choice',
    question: 'Quantos sacramentos a Igreja Católica reconhece?',
    sourceReference: 'CIC §1210',
    options: ['5', '6', '7', '8'],
    correctAnswer: 2,
    explanation: 'A Igreja Católica reconhece sete sacramentos: Batismo, Confirmação, Eucaristia, Penitência, Unção dos Enfermos, Ordem e Matrimônio.',
    order: 1,
  },
  {
    id: 'ex-sacr1-2',
    lessonId: 'sacr-1',
    type: 'true_false',
    question: 'Os sacramentos foram todos instituídos por Jesus Cristo.',
    sourceReference: 'CIC §1114',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 0,
    explanation: 'Sim, todos os sete sacramentos foram instituídos por Cristo. A Igreja não tem o poder de modificar a substância dos sacramentos.',
    order: 2,
  },
  {
    id: 'ex-sacr1-3',
    lessonId: 'sacr-1',
    type: 'multiple_choice',
    question: 'Qual sacramento é chamado de "fonte e ápice de toda a vida cristã"?',
    sourceReference: 'CIC §1324',
    options: ['O Batismo', 'A Eucaristia', 'A Confirmação', 'A Ordem'],
    correctAnswer: 1,
    explanation: 'A Sagrada Eucaristia é o sacramento que contém o próprio Cristo e é chamada de fonte e ápice de toda a vida cristã.',
    order: 3,
  },
  {
    id: 'ex-sacr1-4',
    lessonId: 'sacr-1',
    type: 'fill_blank',
    question: 'Os sacramentos são sinais ________ da graça invisível.',
    sourceReference: 'CIC §1131',
    correctAnswer: 'visíveis',
    explanation: 'Os sacramentos são sinais visíveis (eficazes) da graça invisível, instituídos por Cristo e confiados à Igreja, pelos quais nos é dispensada a vida divina.',
    order: 4,
  },
  {
    id: 'ex-sacr1-5',
    lessonId: 'sacr-1',
    type: 'multiple_choice',
    question: 'Quais são os três sacramentos de iniciação cristã?',
    sourceReference: 'CIC §1212',
    options: [
      'Batismo, Eucaristia e Ordem',
      'Batismo, Confirmação e Eucaristia',
      'Batismo, Penitência e Eucaristia',
      'Confirmação, Eucaristia e Matrimônio',
    ],
    correctAnswer: 1,
    explanation: 'Os sacramentos de iniciação cristã são Batismo, Confirmação e Eucaristia. Juntos, lançam os fundamentos de toda a vida cristã.',
    order: 5,
  },

  // São Francisco de Assis (sant-1)
  {
    id: 'ex-sant1-1',
    lessonId: 'sant-1',
    type: 'multiple_choice',
    question: 'Em que cidade nasceu São Francisco?',
    options: ['Roma', 'Assis', 'Florença', 'Milão'],
    correctAnswer: 1,
    explanation: 'São Francisco nasceu em Assis, na região da Úmbria, Itália, por volta de 1181/1182.',
    order: 1,
  },
  {
    id: 'ex-sant1-2',
    lessonId: 'sant-1',
    type: 'true_false',
    question: 'São Francisco de Assis fundou a Ordem dos Frades Menores (Franciscanos).',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 0,
    explanation: 'São Francisco fundou a Ordem dos Frades Menores em 1209, baseada em uma vida de pobreza radical, pregação e serviço aos pobres.',
    order: 2,
  },
  {
    id: 'ex-sant1-3',
    lessonId: 'sant-1',
    type: 'multiple_choice',
    question: 'Qual fenômeno místico São Francisco experimentou?',
    options: ['Levitação', 'Estigmas', 'Bilocação', 'Incorrupção'],
    correctAnswer: 1,
    explanation: 'São Francisco recebeu os estigmas (as chagas de Cristo) no Monte Alverne em 1224, sendo o primeiro caso registrado na história da Igreja.',
    order: 3,
  },
  {
    id: 'ex-sant1-4',
    lessonId: 'sant-1',
    type: 'fill_blank',
    question: 'São Francisco compôs o famoso "Cântico do ________".',
    correctAnswer: 'Sol',
    explanation: 'O "Cântico do Sol" (ou "Cântico das Criaturas") é uma das mais belas orações da tradição cristã, onde Francisco louva a Deus por toda a criação.',
    order: 4,
  },
  {
    id: 'ex-sant1-5',
    lessonId: 'sant-1',
    type: 'multiple_choice',
    question: 'Qual Papa aprovou oralmente a primeira regra franciscana?',
    options: ['Inocêncio III', 'Gregório IX', 'Honório III', 'Clemente V'],
    correctAnswer: 0,
    explanation: 'O Papa Inocêncio III aprovou oralmente a regra franciscana em 1209. A aprovação escrita veio depois, com o Papa Honório III em 1223.',
    order: 5,
  },

  // Sermão da Montanha (evang-1)
  {
    id: 'ex-evang1-1',
    lessonId: 'evang-1',
    type: 'multiple_choice',
    question: 'Em qual Evangelho encontramos o Sermão da Montanha?',
    sourceReference: 'Mt 5-7',
    options: ['Marcos', 'Mateus', 'Lucas', 'João'],
    correctAnswer: 1,
    explanation: 'O Sermão da Montanha está nos capítulos 5 a 7 do Evangelho de São Mateus. Lucas tem uma versão mais curta, chamada "Sermão da Planície".',
    order: 1,
  },
  {
    id: 'ex-evang1-2',
    lessonId: 'evang-1',
    type: 'true_false',
    question: '"Bem-aventurados os mansos, porque possuirão a terra" é uma das Bem-aventuranças.',
    sourceReference: 'Mt 5, 5',
    options: ['Verdadeiro', 'Falso'],
    correctAnswer: 0,
    explanation: 'Sim, esta é a terceira Bem-aventurança proclamada por Jesus no Sermão da Montanha (Mt 5,5).',
    order: 2,
  },
  {
    id: 'ex-evang1-3',
    lessonId: 'evang-1',
    type: 'multiple_choice',
    question: 'Quantas Bem-aventuranças Jesus proclamou no Sermão da Montanha?',
    sourceReference: 'Mt 5, 3-12',
    options: ['6', '7', '8', '10'],
    correctAnswer: 2,
    explanation: 'Jesus proclamou oito Bem-aventuranças, cada uma começando com "Bem-aventurados..." e descrevendo disposições do coração que atraem a graça de Deus.',
    order: 3,
  },
  {
    id: 'ex-evang1-4',
    lessonId: 'evang-1',
    type: 'fill_blank',
    question: '"Vós sois o ________ do mundo. Não se pode esconder uma cidade situada sobre um monte."',
    sourceReference: 'Mt 5, 14',
    correctAnswer: 'luz',
    explanation: 'Jesus disse aos discípulos: "Vós sois a luz do mundo", chamando-os a iluminar o caminho para os outros por meio de suas boas obras.',
    order: 4,
  },
  {
    id: 'ex-evang1-5',
    lessonId: 'evang-1',
    type: 'multiple_choice',
    question: 'No Sermão da Montanha, Jesus ensina que devemos orar:',
    sourceReference: 'Mt 6, 5-6',
    options: [
      'Em praças públicas para ser visto',
      'Em segredo, no quarto fechado',
      'Apenas na sinagoga',
      'Somente com palavras decoradas',
    ],
    correctAnswer: 1,
    explanation: 'Jesus ensina a orar em segredo: "Quando orares, entra no teu quarto, fecha a porta e ora ao teu Pai em segredo; e teu Pai, que vê no segredo, te recompensará."',
    order: 5,
  },
];

export function getExercisesByLesson(lessonId: string): Exercise[] {
  return exercises.filter((e) => e.lessonId === lessonId).sort((a, b) => a.order - b.order);
}
