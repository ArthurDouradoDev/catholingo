// Fontes curadas de cada lição. O build (build-lessons.mjs) resolve as
// referências `cic` contra src/data/catechism.json e gera
// src/data/lessonContent.json. Nunca edite o JSON gerado à mão.
//
// Formato de cada unidade de leitura:
//   { cic: 197 }                       -> parágrafo do Catecismo (texto vem do JSON)
//   { cic: 1113, trimFrom: '...' }     -> corta o texto a partir do trecho dado
//   { text, reference, author }        -> unidade curada (santos, história)
//
// `corrections` lista substituições de OCR aplicadas APENAS aos §§ usados aqui.

export const corrections = {
  185: [
    ['àquilo que não cremos', 'àquilo que nós cremos'],
    ['confissão de fé..', 'confissão de fé.'],
  ],
  186: [
    ['tran smitiu', 'transmitiu'],
    ['E assim com a semente', 'E assim como a semente'],
  ],
  194: [
    ['por ser, com razão considerado', 'por ser, com razão, considerado'],
    ['vem do seguinte ato', 'vem do seguinte fato'],
    ['trouxe comum expressão', 'trouxe a comum expressão'],
  ],
  197: [
    ['acolhamos Símbolo de nossa fé que da vida', 'acolhamos o Símbolo de nossa fé que dá a vida'],
    ['o Credo entrar em comunhão', 'o Credo é entrar em comunhão'],
    ['EspíritoS anto É também', 'Espírito Santo. É também'],
    ['do no sso coração', 'do nosso coração'],
  ],
  198: [['é ô o Primeiro e o ultimo"', 'é "o Primeiro e o Último"']],
  268: [['"ELE FAZ TUDO O QUE QUER" (Sl 115,3)', '']],
  270: [['Todo-Poderos o', 'Todo-Poderoso']],
  430: [['salva rá', 'salvará']],
  461: [
    ['o fato de Filho de Deus ter a ssumido', 'o fato de o Filho de Deus ter assumido'],
    ['El e tinha', 'Ele tinha'],
    ['em fi gura de homem', 'em figura de homem'],
  ],
  683: [
    ['‚Jesus é Senhor™', '"Jesus é Senhor"'],
    ['de seu Fi lho', 'de seu Filho'],
    ['no EspíritoS anto Para estar', 'no Espírito Santo. Para estar'],
    ['pelo Espírito Santo É ele', 'pelo Espírito Santo. É ele'],
    ['comu nicada', 'comunicada'],
    ['conduzidos a o Verbo', 'conduzidos ao Verbo'],
    ['Por tanto, sem o Espírito', 'Portanto, sem o Espírito'],
  ],
  687: [
    ['Ora, seu Espírito que o revela nos conhecer Cristo', 'Ora, o Espírito que o revela nos faz conhecer Cristo'],
    ['pelos profe tas', 'pelos profetas'],
    ['nos "desvenda o Cristo "não fala de si mesmo"', 'nos desvenda o Cristo "não fala de si mesmo"'],
  ],
  731: [
    ['pasc ais', 'pascais'],
    ['manifest ado', 'manifestado'],
    ['derrama e m profusão', 'derrama em profusão'],
  ],
  732: [
    ['oReino', 'o Reino', 'all'],
    ['que crêe m nele', 'que crêem nele'],
    ['Por sua vinda e ela não cessa', 'Por sua vinda, que não cessa'],
    ['Vimosa verdadeira Luz', 'Vimos a verdadeira Luz'],
  ],
  751: [
    ['par a a assembléia', 'para a assembléia'],
    ['do Sina i', 'do Sinai'],
    ['Ao denomi nar-se', 'Ao denominar-se'],
    ['ao Se nhor', 'ao Senhor'],
  ],
  775: [
    ['gênero humano ."', 'gênero humano".'],
    ['já co meçou', 'já começou'],
  ],
  779: [['formada de elemento humano', 'formada de um elemento humano']],
  811: [
    ['no Símbolo, co nfessamos', 'no Símbolo, confessamos'],
    ['e apostólica."', 'e apostólica.'],
    ['inseparavelmen te', 'inseparavelmente'],
    ['dá a sua Igreja', 'dá à sua Igreja'],
  ],
  1020: [
    ['selá- lo', 'selá-lo'],
    ['da r-lhe', 'dar-lhe'],
    ['Todo- Poderoso', 'Todo-Poderoso'],
    ['Volta par a junto', 'Volta para junto'],
    ['se apress em a teu encontro', 'se apressem a teu encontro'],
    ['todos os santos .', 'todos os santos.'],
  ],
  1023: [],
  1024: [['os be m-aventurados', 'os bem-aventurados']],
  1030: [['salvação e terna', 'salvação eterna']],
  1113: [['em tomo do', 'em torno do']],
  1116: [['corpo de Cr isto', 'corpo de Cristo']],
  1131: [
    ['instit uídos', 'instituídos'],
    ['sacra- mentos', 'sacramentos'],
    ['realiz am', 'realizam'],
  ],
  1210: [['por Cr isto', 'por Cristo']],
  1212: [['iniciação cristã;', 'iniciação cristã:']],
  1716: [
    ['oReino', 'o Reino', 'all'],
    ['consolados .', 'consolados.'],
    ['rnisericordiosos', 'misericordiosos'],
    ['alcança rão', 'alcançarão'],
    ['os que tem fome', 'os que têm fome'],
    ['vos p erseguirem', 'vos perseguirem'],
    ['(Mt 5,3- 12a)', '(Mt 5,3-12a)'],
  ],
  1717: [['des crevem', 'descrevem']],
  1830: [['dócil pa ra', 'dócil para']],
  1831: [
    ['per tencem', 'pertencem'],
    ['levam ã perfeição', 'levam à perfeição'],
    ['inspirações div inas', 'inspirações divinas'],
    ['terra apl anada', 'terra aplanada'],
    ['são filhos de Deus são filhos de Deus...', 'são filhos de Deus...'],
  ],
};

export const lessonSources = [
  // ---------- Trilha: Fundamentos da Fé ----------
  {
    lessonId: 'fund-1',
    steps: [
      {
        title: 'Dizer "Creio" é aderir',
        intro: 'A fé cristã não é um sentimento vago: desde o início, a Igreja a exprimiu em fórmulas precisas, que unem todos os fiéis na mesma confissão.',
        units: [{ cic: 185 }, { cic: 186 }],
      },
      {
        title: 'O Símbolo dos Apóstolos',
        intro: 'Entre os símbolos da fé, um ocupa lugar único: o antigo credo batismal da Igreja de Roma.',
        units: [{ cic: 194 }, { cic: 197, trimFrom: 'Este Símbolo é o selo espiritual' }],
      },
    ],
    connections: [
      {
        type: 'bible_verse',
        reference: 'Rm 10,9',
        text: 'Se confessares com tua boca que Jesus é Senhor e creres em teu coração que Deus o ressuscitou dos mortos, serás salvo.',
      },
      {
        type: 'saint_quote',
        author: 'Santo Ambrósio',
        reference: 'Explanatio Symboli',
        text: 'Este Símbolo é o selo espiritual, a meditação do nosso coração e o guardião sempre presente; ele é, seguramente, o tesouro da nossa alma.',
      },
    ],
  },
  {
    lessonId: 'fund-2',
    steps: [
      {
        title: 'O Começo e o Fim de tudo',
        intro: 'Tudo no Credo depende do primeiro artigo: creio em Deus Pai.',
        units: [{ cic: 198 }],
      },
      {
        title: 'O Todo-Poderoso que é Pai',
        intro: 'A onipotência de Deus não é força bruta: é poder paternal, que se revela no cuidado e no perdão.',
        units: [{ cic: 268 }, { cic: 270 }],
      },
    ],
    connections: [
      {
        type: 'bible_verse',
        reference: 'Is 49,15',
        text: 'Acaso uma mulher esquece o seu bebê, deixa de amar o filho de suas entranhas? Ainda que ela o esquecesse, eu jamais me esqueceria de ti.',
      },
      {
        type: 'saint_quote',
        author: 'Santo Agostinho',
        reference: 'Confissões, Livro I',
        text: 'Fizeste-nos para Ti, Senhor, e inquieto está o nosso coração enquanto não repousa em Ti.',
      },
    ],
  },
  {
    lessonId: 'fund-3',
    steps: [
      {
        title: 'Deus salva',
        intro: 'Na plenitude do tempo, Deus cumpriu sua promessa: enviou o próprio Filho. O nome dele já anuncia sua missão.',
        units: [{ cic: 422 }, { cic: 430 }],
      },
      {
        title: 'Encarnação e Mistério Pascal',
        intro: 'O Verbo se fez carne, e a Cruz e a Ressurreição estão no centro de tudo o que a Igreja anuncia.',
        units: [{ cic: 461 }, { cic: 571 }],
      },
    ],
    connections: [
      {
        type: 'bible_verse',
        reference: 'Jo 3,16',
        text: 'Deus amou tanto o mundo que entregou o seu Filho único, para que todo o que nele crê não pereça, mas tenha a vida eterna.',
      },
      {
        type: 'saint_quote',
        author: 'São Jerônimo',
        reference: 'Prólogo do Comentário a Isaías',
        text: 'Ignorar as Escrituras é ignorar o próprio Cristo.',
      },
    ],
  },
  {
    lessonId: 'fund-4',
    steps: [
      {
        title: 'Aquele que nos precede',
        intro: 'Ninguém chega a Cristo sozinho: é o Espírito Santo quem desperta a fé em nós, mesmo quando não o percebemos.',
        units: [{ cic: 683 }, { cic: 687 }],
      },
      {
        title: 'Pentecostes',
        intro: 'Cinquenta dias depois da Páscoa, o Espírito é derramado em plenitude, e a Trindade se revela inteira.',
        units: [{ cic: 731 }, { cic: 732 }],
      },
      {
        title: 'Os sete dons',
        intro: 'A vida moral do cristão não é esforço solitário: é sustentada por disposições permanentes que o Espírito infunde.',
        units: [{ cic: 1830 }, { cic: 1831 }],
      },
    ],
    connections: [
      {
        type: 'bible_verse',
        reference: 'Jo 14,26',
        text: 'O Paráclito, o Espírito Santo que o Pai enviará em meu nome, vos ensinará todas as coisas e vos recordará tudo o que eu vos disse.',
      },
      {
        type: 'saint_quote',
        author: 'Sequência de Pentecostes',
        reference: 'Liturgia da Igreja, séc. XIII',
        text: 'Vinde, Espírito Santo, e enviai do céu um raio de vossa luz. Vinde, pai dos pobres; vinde, doador dos dons; vinde, luz dos corações.',
      },
    ],
  },
  {
    lessonId: 'fund-5',
    steps: [
      {
        title: 'A convocação de Deus',
        intro: 'A palavra "Igreja" não nasceu como nome de um prédio, mas de um povo convocado.',
        units: [{ cic: 751 }, { cic: 775 }],
      },
      {
        title: 'Una, santa, católica e apostólica',
        intro: 'Visível e espiritual ao mesmo tempo, a Igreja carrega quatro traços essenciais que confessamos no Credo.',
        units: [{ cic: 779 }, { cic: 811 }],
      },
    ],
    connections: [
      {
        type: 'bible_verse',
        reference: 'Mt 16,18',
        text: 'Tu és Pedro, e sobre esta pedra edificarei a minha Igreja, e as portas do inferno não prevalecerão contra ela.',
      },
      {
        type: 'saint_quote',
        author: 'Santa Joana d’Arc',
        reference: 'Atas do processo, 1431',
        text: 'De Jesus Cristo e da Igreja, penso que é tudo um, e que não se deve criar problema com isso.',
      },
    ],
  },
  {
    lessonId: 'fund-6',
    steps: [
      {
        title: 'A morte como encontro',
        intro: 'Para o cristão, a morte não é um muro: é uma porta. A própria liturgia o diz, com doce segurança.',
        units: [{ cic: 1020, trimFrom: 'I. O Juízo Particular' }],
      },
      {
        title: 'Céu e Purgatório',
        intro: 'Os que morrem na graça de Deus vivem para sempre com Cristo; alguns precisam antes de uma purificação final.',
        units: [
          { cic: 1023, trimFrom: 'Com nossa autoridade apostólica' },
          { cic: 1024 },
          { cic: 1030 },
        ],
      },
    ],
    connections: [
      {
        type: 'bible_verse',
        reference: '1Cor 2,9',
        text: 'O que os olhos não viram, os ouvidos não ouviram e o coração humano jamais imaginou, foi isso que Deus preparou para aqueles que o amam.',
      },
      {
        type: 'saint_quote',
        author: 'Santa Teresinha do Menino Jesus',
        reference: 'Últimas palavras, 1897',
        text: 'Eu não morro: entro na vida.',
      },
    ],
  },

  // ---------- Trilha: Os Sacramentos ----------
  {
    lessonId: 'sacr-1',
    steps: [
      {
        title: 'Sete sinais que dão a vida',
        intro: 'Toda a vida litúrgica da Igreja gravita em torno de sete sacramentos, instituídos por Cristo.',
        units: [{ cic: 1113, trimFrom: 'No presente artigo' }, { cic: 1116, trimFrom: 'II. Os sacramentos da Igreja' }],
      },
      {
        title: 'Sinais eficazes da graça',
        intro: 'Os sacramentos não apenas simbolizam: realizam o que significam, acompanhando cada etapa da vida cristã.',
        units: [{ cic: 1131 }, { cic: 1210 }, { cic: 1212 }],
      },
    ],
    connections: [
      {
        type: 'bible_verse',
        reference: 'Jo 19,34',
        text: 'Um dos soldados abriu-lhe o lado com a lança e, imediatamente, saiu sangue e água.',
      },
      {
        type: 'saint_quote',
        author: 'Santo Agostinho',
        reference: 'Tratados sobre o Evangelho de João, 80,3',
        text: 'Junta-se a palavra ao elemento, e nasce o sacramento.',
      },
    ],
  },

  // ---------- Trilha: Vida dos Santos ----------
  {
    lessonId: 'sant-1',
    steps: [
      {
        title: 'O filho do comerciante',
        units: [
          {
            text: 'Francisco nasceu em Assis, na Úmbria, por volta de 1182, filho de um rico comerciante de tecidos. Jovem festeiro e sonhador, queria ser cavaleiro, até que a doença, a prisão e um encontro com um leproso viraram sua vida do avesso. Diante do crucifixo da capela de São Damião, ouviu o chamado: "Francisco, vai e reconstrói a minha Igreja". Renunciou publicamente à herança paterna, devolvendo ao pai até as roupas do corpo, e desposou a "Senhora Pobreza".',
            reference: 'História da Igreja',
            author: null,
          },
        ],
      },
      {
        title: 'O Evangelho sem reservas',
        units: [
          {
            text: 'Em 1209, com onze companheiros, Francisco obteve do Papa Inocêncio III a aprovação oral de sua regra de vida: viver o Evangelho em pobreza radical, pregando a paz. Nascia a Ordem dos Frades Menores. Dois anos antes de morrer, no Monte Alverne, recebeu os estigmas, as chagas de Cristo, primeiro caso registrado na história da Igreja. Morreu em 1226, cantando, deitado sobre a terra nua.',
            reference: 'História da Igreja',
            author: null,
          },
          {
            text: 'Louvado sejas, meu Senhor, com todas as tuas criaturas, especialmente o senhor irmão Sol, que clareia o dia e com sua luz nos alumia. Louvado sejas, meu Senhor, pela irmã Lua e as estrelas, que no céu formaste claras, preciosas e belas.',
            reference: 'Cântico das Criaturas',
            author: 'São Francisco de Assis',
          },
        ],
      },
    ],
    connections: [
      {
        type: 'bible_verse',
        reference: 'Mt 19,21',
        text: 'Se queres ser perfeito, vai, vende os teus bens, dá o dinheiro aos pobres e terás um tesouro no céu. Depois, vem e segue-me!',
      },
      {
        type: 'saint_quote',
        author: 'São Francisco de Assis',
        reference: 'Testamento, 1226',
        text: 'O Senhor me deu irmãos, e ninguém me mostrava o que eu devia fazer; mas o Altíssimo mesmo me revelou que eu devia viver segundo a forma do santo Evangelho.',
      },
    ],
  },

  // ---------- Trilha: Evangelho no Dia a Dia ----------
  {
    lessonId: 'evang-1',
    steps: [
      {
        title: 'No cerne da pregação de Jesus',
        intro: 'Subindo a montanha como novo Moisés, Jesus proclama oito bem-aventuranças, o retrato do Reino.',
        units: [{ cic: 1716 }],
      },
      {
        title: 'O retrato de Cristo',
        intro: 'As bem-aventuranças não são regras externas: descrevem o próprio rosto de Jesus e a vocação de quem o segue.',
        units: [{ cic: 1717, trimFrom: 'II. O desejo de felicidade' }],
      },
    ],
    connections: [
      {
        type: 'bible_verse',
        reference: 'Mt 5,14',
        text: 'Vós sois a luz do mundo. Não se pode esconder uma cidade situada sobre um monte.',
      },
      {
        type: 'saint_quote',
        author: 'Santa Teresa de Ávila',
        reference: 'Poesias',
        text: 'Nada te perturbe, nada te espante. Tudo passa; Deus não muda. A paciência tudo alcança. Quem a Deus tem, nada lhe falta: só Deus basta.',
      },
    ],
  },
];
