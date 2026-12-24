import type { Book } from '@/types';

export interface Review {
  name: string;
  date: string;
  rating: number;
  title: string;
  text: string;
}

const pool: Omit<Review, 'rating'>[] = [
  { name: 'Mariana A.', date: '12 nov. 2026', title: 'Leitura indispensável', text: 'Comprei por indicação da equipe da livraria e não me arrependi. Li em poucos dias e já estou recomendando para todo mundo.' },
  { name: 'Rafael C.', date: '28 out. 2026', title: 'Chegou impecável', text: 'Entrega rápida, livro muito bem embalado e em perfeito estado. A edição é bonita e confortável de ler.' },
  { name: 'Beatriz L.', date: '03 out. 2026', title: 'Superou as expectativas', text: 'Já tinha ouvido falar muito, mas a experiência de leitura foi ainda melhor. Daqueles livros que ficam com a gente.' },
  { name: 'João P.', date: '17 set. 2026', title: 'Ótimo presente', text: 'Dei de presente e a pessoa amou. O atendimento da Entrelinhas ajudou muito na escolha.' },
  { name: 'Camila R.', date: '02 set. 2026', title: 'Vale cada página', text: 'Texto envolvente do começo ao fim. Já entrou para a minha lista de favoritos da vida.' },
  { name: 'Lucas M.', date: '21 ago. 2026', title: 'Recomendo', text: 'Conteúdo excelente. Só achei o ritmo um pouco mais lento em alguns trechos, mas nada que atrapalhe.' },
];

const hash = (value: string) => [...value].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) >>> 0, 7);

/** Seleciona avaliações de exemplo de forma determinística para cada livro. */
export function getReviews(book: Book): Review[] {
  const start = hash(book.id) % pool.length;
  return Array.from({ length: 3 }, (_, index) => {
    const review = pool[(start + index) % pool.length];
    return { ...review, rating: index === 2 && book.rating < 4.8 ? 4 : 5 };
  });
}

/** Distribuição aproximada das notas (5 a 1 estrelas) a partir da média. */
export function ratingDistribution(rating: number): number[] {
  const five = Math.round(Math.min(95, (rating - 3.6) * 70));
  const four = Math.round((100 - five) * 0.7);
  const three = Math.round((100 - five - four) * 0.65);
  const two = Math.round((100 - five - four - three) * 0.6);
  return [five, four, three, two, Math.max(0, 100 - five - four - three - two)];
}
