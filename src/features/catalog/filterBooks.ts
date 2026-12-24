import type { Book, CategoryId, SortOption } from '@/types';
import { normalize } from '@/utils/format';

export interface CatalogFilters {
  query: string;
  categories: CategoryId[];
  price: [number, number] | null;
  minRating: number;
  onSale: boolean;
  sort: SortOption;
}

const sorters: Record<SortOption, (a: Book, b: Book) => number> = {
  relevance: (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || b.rating - a.rating,
  bestsellers: (a, b) => b.reviewsCount - a.reviewsCount,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  title: (a, b) => a.title.localeCompare(b.title, 'pt-BR'),
  newest: (a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)) || b.year - a.year,
};

/** Pontua o quanto um livro corresponde à busca (0 = não corresponde). */
export function matchScore(book: Book, query: string): number {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return 1;

  const title = normalize(book.title);
  const author = normalize(book.author);
  const extra = normalize(`${book.subtitle ?? ''} ${book.publisher} ${book.tags.join(' ')}`);

  let score = 0;
  for (const term of terms) {
    if (title.startsWith(term)) score += 6;
    else if (title.includes(term)) score += 4;
    else if (author.includes(term)) score += 3;
    else if (extra.includes(term)) score += 1;
    else return 0;
  }
  return score;
}

/** Aplica busca, filtros e ordenação. Função pura, coberta por testes. */
export function filterBooks(books: Book[], filters: CatalogFilters): Book[] {
  const result = books.filter((book) => {
    if (filters.categories.length > 0 && !filters.categories.includes(book.category)) return false;
    if (filters.price && (book.price < filters.price[0] || book.price > filters.price[1])) return false;
    if (book.rating < filters.minRating) return false;
    if (filters.onSale && !book.originalPrice) return false;
    return matchScore(book, filters.query) > 0;
  });

  if (filters.query.trim() && filters.sort === 'relevance') {
    return result.sort((a, b) => matchScore(b, filters.query) - matchScore(a, filters.query));
  }
  return result.sort(sorters[filters.sort]);
}
