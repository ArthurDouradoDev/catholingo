// Versículos do "Pão Diário" da Home: rotaciona pelo dia do ano.

export interface DailyVerse {
  text: string;
  reference: string;
}

export const dailyVerses: DailyVerse[] = [
  { text: 'Eu sou a luz do mundo. Quem me segue não andará nas trevas, mas terá a luz da vida.', reference: 'Jo 8,12' },
  { text: 'Vinde a mim, todos vós que estais cansados e sobrecarregados, e eu vos aliviarei.', reference: 'Mt 11,28' },
  { text: 'O Senhor é meu pastor: nada me faltará.', reference: 'Sl 23,1' },
  { text: 'Tudo posso naquele que me fortalece.', reference: 'Fl 4,13' },
  { text: 'A tua palavra é lâmpada para os meus pés e luz para o meu caminho.', reference: 'Sl 119,105' },
  { text: 'Buscai em primeiro lugar o Reino de Deus e a sua justiça, e todas estas coisas vos serão acrescentadas.', reference: 'Mt 6,33' },
  { text: 'Não se perturbe o vosso coração. Credes em Deus, crede também em mim.', reference: 'Jo 14,1' },
  { text: 'Eu estou convosco todos os dias, até a consumação dos séculos.', reference: 'Mt 28,20' },
  { text: 'Permanecei em mim, e eu permanecerei em vós. Como o ramo não pode dar fruto por si mesmo, se não permanecer na videira, assim também vós.', reference: 'Jo 15,4' },
  { text: 'O amor é paciente, o amor é bondoso. Não inveja, não se vangloria, não se orgulha.', reference: '1Cor 13,4' },
  { text: 'Alegrai-vos sempre no Senhor. Repito: alegrai-vos!', reference: 'Fl 4,4' },
  { text: 'Ainda que eu atravesse o vale da sombra da morte, não temerei mal algum, porque tu estás comigo.', reference: 'Sl 23,4' },
  { text: 'Sede praticantes da Palavra, e não simples ouvintes.', reference: 'Tg 1,22' },
  { text: 'A fé é a garantia dos bens que se esperam, a prova das realidades que não se veem.', reference: 'Hb 11,1' },
];

export function verseForDate(d: Date): DailyVerse {
  const start = Date.UTC(d.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) - start) / 86_400_000);
  return dailyVerses[dayOfYear % dailyVerses.length];
}
