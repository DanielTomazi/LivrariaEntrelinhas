import { useCallback, useDeferredValue, useMemo, useState } from 'react';
import { BookX, Search, X } from 'lucide-react';
import { BookCard } from '@/components/catalog/BookCard';
import { BookDetails } from '@/components/catalog/BookDetails';
import { Dialog } from '@/components/ui/Dialog';
import { Reveal } from '@/components/ui/Reveal';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { books, categories } from '@/data/books';
import type { Book, CategoryId, SortOption } from '@/types';
import { normalize } from '@/utils/format';
import styles from './Catalog.module.css';

type Filter = CategoryId | 'all';

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'relevance', label: 'Mais relevantes' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'title', label: 'Ordem alfabética' },
];

const sorters: Record<SortOption, (a: Book, b: Book) => number> = {
  relevance: (a, b) => b.rating - a.rating,
  'price-asc': (a, b) => a.price - b.price,
  'price-desc': (a, b) => b.price - a.price,
  title: (a, b) => a.title.localeCompare(b.title, 'pt-BR'),
};

export function Catalog() {
  const [filter, setFilter] = useState<Filter>('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortOption>('relevance');
  const [selected, setSelected] = useState<Book | null>(null);
  const deferredQuery = useDeferredValue(query);

  const { add } = useCart();
  const { notify } = useToast();

  const counts = useMemo(() => {
    const result: Record<string, number> = { all: books.length };
    books.forEach((book) => {
      result[book.category] = (result[book.category] ?? 0) + 1;
    });
    return result;
  }, []);

  const visibleBooks = useMemo(() => {
    const term = normalize(deferredQuery);
    return books
      .filter((book) => filter === 'all' || book.category === filter)
      .filter((book) => !term || normalize(`${book.title} ${book.author}`).includes(term))
      .sort(sorters[sort]);
  }, [filter, deferredQuery, sort]);

  const handleAdd = useCallback(
    (book: Book) => {
      add(book);
      notify(`“${book.title}” foi adicionado à sua sacola.`);
    },
    [add, notify],
  );

  const resetFilters = () => {
    setFilter('all');
    setQuery('');
  };

  const filters: { id: Filter; label: string }[] = [{ id: 'all', label: 'Todos' }, ...categories];

  return (
    <section id="catalogo" className="section">
      <div className="container">
        <Reveal className={styles.head}>
          <div className="section-head">
            <span className="eyebrow">Catálogo</span>
            <h2>
              Leituras escolhidas <em>a dedo</em>
            </h2>
            <p>Conhecimento, entretenimento e transformação pessoal em cada página.</p>
          </div>
        </Reveal>

        <div className={styles.toolbar}>
          <div className={styles.filters} role="group" aria-label="Filtrar por categoria">
            {filters.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.chip} ${filter === item.id ? styles.chipActive : ''}`}
                aria-pressed={filter === item.id}
                onClick={() => setFilter(item.id)}
              >
                {item.label}
                <span className={styles.count}>{counts[item.id] ?? 0}</span>
              </button>
            ))}
          </div>

          <div className={styles.controls}>
            <label className={styles.search}>
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Buscar por título ou autor</span>
              <input
                type="search"
                placeholder="Buscar título ou autor"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              {query && (
                <button type="button" onClick={() => setQuery('')} aria-label="Limpar busca">
                  <X size={16} />
                </button>
              )}
            </label>

            <label className={styles.sort}>
              <span className="sr-only">Ordenar por</span>
              <select value={sort} onChange={(event) => setSort(event.target.value as SortOption)}>
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className={styles.results} aria-live="polite">
          {visibleBooks.length} {visibleBooks.length === 1 ? 'livro encontrado' : 'livros encontrados'}
        </p>

        {visibleBooks.length > 0 ? (
          <div className={styles.grid}>
            {visibleBooks.map((book, index) => (
              <Reveal key={book.id} delay={(index % 3) * 90}>
                <BookCard book={book} onSelect={setSelected} onAdd={handleAdd} />
              </Reveal>
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <BookX size={36} strokeWidth={1.4} />
            <h3>Nenhum livro encontrado</h3>
            <p>Tente buscar por outro termo ou explorar outra categoria.</p>
            <button type="button" className="btn btn--ghost" onClick={resetFilters}>
              Limpar filtros
            </button>
          </div>
        )}
      </div>

      <Dialog open={selected !== null} onClose={() => setSelected(null)} label={selected?.title ?? 'Detalhes do livro'}>
        {selected && (
          <BookDetails
            book={selected}
            onAdd={(book) => {
              handleAdd(book);
              setSelected(null);
            }}
          />
        )}
      </Dialog>
    </section>
  );
}
