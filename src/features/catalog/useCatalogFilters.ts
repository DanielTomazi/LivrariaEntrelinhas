import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { categories, priceBounds } from '@/data/books';
import type { CategoryId, SortOption, ViewMode } from '@/types';
import type { CatalogFilters } from './filterBooks';

const SORTS: SortOption[] = ['relevance', 'bestsellers', 'price-asc', 'price-desc', 'title', 'newest'];
const isCategory = (value: string): value is CategoryId => categories.some((category) => category.id === value);

/** Lê e escreve os filtros do catálogo na URL (ex.: /catalogo?categoria=ficcao&ordem=price-asc). */
export function useCatalogFilters() {
  const [params, setParams] = useSearchParams();

  const filters = useMemo<CatalogFilters>(() => {
    const min = Number(params.get('min'));
    const max = Number(params.get('max'));
    const sort = params.get('ordem') as SortOption;
    return {
      query: params.get('q') ?? '',
      categories: params.getAll('categoria').filter(isCategory),
      price: params.has('min') || params.has('max') ? [min || priceBounds.min, max || priceBounds.max] : null,
      minRating: Number(params.get('nota')) || 0,
      onSale: params.get('promocao') === '1',
      sort: SORTS.includes(sort) ? sort : 'relevance',
    };
  }, [params]);

  const view: ViewMode = params.get('visualizacao') === 'lista' ? 'list' : 'grid';

  const update = useCallback(
    (mutate: (next: URLSearchParams) => void) => {
      setParams(
        (current) => {
          const next = new URLSearchParams(current);
          mutate(next);
          return next;
        },
        { replace: true, preventScrollReset: true },
      );
    },
    [setParams],
  );

  const actions = useMemo(
    () => ({
      setQuery: (query: string) => update((next) => (query ? next.set('q', query) : next.delete('q'))),
      toggleCategory: (id: CategoryId) =>
        update((next) => {
          const current = next.getAll('categoria');
          next.delete('categoria');
          const values = current.includes(id) ? current.filter((value) => value !== id) : [...current, id];
          values.forEach((value) => next.append('categoria', value));
        }),
      setPrice: ([min, max]: [number, number]) =>
        update((next) => {
          if (min <= priceBounds.min && max >= priceBounds.max) {
            next.delete('min');
            next.delete('max');
          } else {
            next.set('min', String(min));
            next.set('max', String(max));
          }
        }),
      setMinRating: (rating: number) => update((next) => (rating ? next.set('nota', String(rating)) : next.delete('nota'))),
      setOnSale: (onSale: boolean) => update((next) => (onSale ? next.set('promocao', '1') : next.delete('promocao'))),
      setSort: (sort: SortOption) => update((next) => (sort === 'relevance' ? next.delete('ordem') : next.set('ordem', sort))),
      setView: (mode: ViewMode) => update((next) => (mode === 'list' ? next.set('visualizacao', 'lista') : next.delete('visualizacao'))),
      clear: () =>
        update((next) => {
          ['q', 'categoria', 'min', 'max', 'nota', 'promocao'].forEach((key) => next.delete(key));
        }),
    }),
    [update],
  );

  const activeCount =
    filters.categories.length + (filters.price ? 1 : 0) + (filters.minRating ? 1 : 0) + (filters.onSale ? 1 : 0) + (filters.query ? 1 : 0);

  return { filters, view, activeCount, ...actions };
}
