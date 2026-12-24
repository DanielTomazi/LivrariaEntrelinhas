import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookX, LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Dialog } from '@/components/ui/Dialog';
import { EmptyState } from '@/components/ui/EmptyState';
import { books, categoryLabel } from '@/data/books';
import { BookCard } from '@/features/books/components/BookCard';
import { filterBooks } from '@/features/catalog/filterBooks';
import { useCatalogFilters } from '@/features/catalog/useCatalogFilters';
import type { SortOption } from '@/types';
import { formatPrice } from '@/utils/format';
import { FiltersPanel } from './FiltersPanel';
import styles from './CatalogPage.module.css';

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Mais relevantes' },
  { value: 'bestsellers', label: 'Mais vendidos' },
  { value: 'newest', label: 'Novidades' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'title', label: 'Ordem alfabética' },
];

export default function CatalogPage() {
  const catalog = useCatalogFilters();
  const { filters, view, activeCount } = catalog;
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [search, setSearch] = useState(filters.query);
  const deferredFilters = useDeferredValue(filters);

  // Mantém o campo de busca em sincronia quando a URL muda por fora (ex.: busca rápida)
  const [syncedQuery, setSyncedQuery] = useState(filters.query);
  if (filters.query !== syncedQuery) {
    setSyncedQuery(filters.query);
    if (search.trim() !== filters.query) setSearch(filters.query);
  }

  // Atualiza a URL 250 ms depois que o usuário para de digitar (debounce)
  useEffect(() => {
    if (search === filters.query) return;
    const timer = window.setTimeout(() => catalog.setQuery(search.trim()), 250);
    return () => window.clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search]);

  const results = useMemo(() => filterBooks(books, deferredFilters), [deferredFilters]);

  const chips = [
    ...filters.categories.map((id) => ({ key: id, label: categoryLabel(id), remove: () => catalog.toggleCategory(id) })),
    ...(filters.query ? [{ key: 'q', label: `“${filters.query}”`, remove: () => catalog.setQuery('') }] : []),
    ...(filters.price
      ? [{ key: 'price', label: `${formatPrice(filters.price[0])} a ${formatPrice(filters.price[1])}`, remove: () => catalog.setPrice([0, Infinity]) }]
      : []),
    ...(filters.minRating ? [{ key: 'nota', label: `Nota ${filters.minRating.toLocaleString('pt-BR')}+`, remove: () => catalog.setMinRating(0) }] : []),
    ...(filters.onSale ? [{ key: 'promo', label: 'Em promoção', remove: () => catalog.setOnSale(false) }] : []),
  ];

  const pageTitle = filters.categories.length === 1 ? categoryLabel(filters.categories[0]) : 'Catálogo';

  return (
    <div className={styles.page}>
      <title>{`${pageTitle} | Livraria Entrelinhas`}</title>

      <header className={styles.hero}>
        <div className="container">
          <Breadcrumbs items={[{ label: 'Início', to: '/' }, { label: 'Catálogo' }]} />
          <h1 className={styles.title}>
            {pageTitle}
            <span className={styles.total}>{results.length}</span>
          </h1>
          <p className={styles.subtitle}>Explore o acervo com filtros combinados. O endereço da página guarda sua busca, então dá para compartilhar o link.</p>
        </div>
      </header>

      <div className={`container ${styles.layout}`}>
        <aside className={styles.sidebar} aria-label="Filtros do catálogo">
          <FiltersPanel catalog={catalog} />
        </aside>

        <div className={styles.content}>
          <div className={styles.toolbar}>
            <label className={styles.search}>
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Buscar no catálogo</span>
              <input type="search" placeholder="Buscar título, autor ou tema" value={search} onChange={(event) => setSearch(event.target.value)} />
              {search && (
                <button type="button" onClick={() => setSearch('')} aria-label="Limpar busca">
                  <X size={16} />
                </button>
              )}
            </label>

            <button type="button" className={styles.filterButton} onClick={() => setFiltersOpen(true)}>
              <SlidersHorizontal size={17} />
              Filtros
              {activeCount > 0 && <span className={styles.filterCount}>{activeCount}</span>}
            </button>

            <label className={styles.sort}>
              <span className="sr-only">Ordenar por</span>
              <select value={filters.sort} onChange={(event) => catalog.setSort(event.target.value as SortOption)}>
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>

            <div className={styles.views} role="group" aria-label="Modo de visualização">
              <button type="button" aria-pressed={view === 'grid'} onClick={() => catalog.setView('grid')} aria-label="Ver em grade">
                <LayoutGrid size={17} />
              </button>
              <button type="button" aria-pressed={view === 'list'} onClick={() => catalog.setView('list')} aria-label="Ver em lista">
                <List size={18} />
              </button>
            </div>
          </div>

          {chips.length > 0 && (
            <ul className={styles.chips} aria-label="Filtros ativos">
              {chips.map((chip) => (
                <li key={chip.key}>
                  <button type="button" onClick={chip.remove} aria-label={`Remover filtro ${chip.label}`}>
                    {chip.label} <X size={13} />
                  </button>
                </li>
              ))}
              <li>
                <button type="button" className={styles.clearChips} onClick={catalog.clear}>
                  Limpar filtros
                </button>
              </li>
            </ul>
          )}

          <p className={styles.count} aria-live="polite">
            {results.length} {results.length === 1 ? 'livro encontrado' : 'livros encontrados'}
          </p>

          {results.length > 0 ? (
            <motion.ul layout className={`${styles.results} ${styles[view]}`}>
              <AnimatePresence mode="popLayout" initial={false}>
                {results.map((book, index) => (
                  <motion.li
                    key={book.id}
                    layout
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <BookCard book={book} layout={view} priority={index < 3} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>
          ) : (
            <EmptyState
              icon={BookX}
              title="Nenhum livro encontrado"
              description="Tente outro termo de busca ou remova alguns filtros para ver mais resultados."
              action={
                <button type="button" className="btn btn--ghost" onClick={catalog.clear}>
                  Limpar filtros
                </button>
              }
            />
          )}
        </div>
      </div>

      <Dialog open={filtersOpen} onClose={() => setFiltersOpen(false)} label="Filtros" variant="left">
        <div className={styles.sheet}>
          <FiltersPanel catalog={catalog} />
          <button type="button" className="btn btn--primary btn--block" onClick={() => setFiltersOpen(false)}>
            Ver {results.length} {results.length === 1 ? 'resultado' : 'resultados'}
          </button>
        </div>
      </Dialog>
    </div>
  );
}
