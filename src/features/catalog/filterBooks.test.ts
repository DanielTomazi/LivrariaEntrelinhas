import { describe, expect, it } from 'vitest';
import { books } from '@/data/books';
import { filterBooks, matchScore, type CatalogFilters } from './filterBooks';

const base: CatalogFilters = { query: '', categories: [], price: null, minRating: 0, onSale: false, sort: 'relevance' };

describe('matchScore', () => {
  const duna = books.find((book) => book.id === 'duna')!;

  it('ignora acentos e maiúsculas', () => {
    expect(matchScore(duna, 'DUNA')).toBeGreaterThan(0);
    expect(matchScore(books.find((book) => book.id === 'a-hora-da-estrela')!, 'clarice lispector')).toBeGreaterThan(0);
  });

  it('dá mais peso ao título do que ao autor', () => {
    expect(matchScore(duna, 'duna')).toBeGreaterThan(matchScore(duna, 'herbert'));
  });

  it('retorna 0 quando algum termo não corresponde', () => {
    expect(matchScore(duna, 'duna inexistente')).toBe(0);
  });
});

describe('filterBooks', () => {
  it('sem filtros, retorna todos os livros', () => {
    expect(filterBooks(books, base)).toHaveLength(books.length);
  });

  it('filtra por categoria', () => {
    const result = filterBooks(books, { ...base, categories: ['tecnologia'] });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((book) => book.category === 'tecnologia')).toBe(true);
  });

  it('combina faixa de preço, nota mínima e promoção', () => {
    const result = filterBooks(books, { ...base, price: [30, 80], minRating: 4.5, onSale: true });
    for (const book of result) {
      expect(book.price).toBeGreaterThanOrEqual(30);
      expect(book.price).toBeLessThanOrEqual(80);
      expect(book.rating).toBeGreaterThanOrEqual(4.5);
      expect(book.originalPrice).toBeDefined();
    }
  });

  it('ordena por preço crescente', () => {
    const prices = filterBooks(books, { ...base, sort: 'price-asc' }).map((book) => book.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it('não altera o array original', () => {
    const copy = [...books];
    filterBooks(copy, { ...base, sort: 'title' });
    expect(copy.map((book) => book.id)).toEqual(books.map((book) => book.id));
  });
});
