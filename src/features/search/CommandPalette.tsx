import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { ArrowRight, BookOpen, Clock, CornerDownLeft, Heart, LayoutGrid, Moon, Search, ShoppingBag, Tag, X } from 'lucide-react';
import { useNavigate } from 'react-router';
import { Dialog } from '@/components/ui/Dialog';
import { Kbd } from '@/components/ui/Kbd';
import { books, categories } from '@/data/books';
import { BookCover } from '@/features/books/components/BookCover';
import { useCart } from '@/features/cart/CartContext';
import { matchScore } from '@/features/catalog/filterBooks';
import { useTheme } from '@/features/theme/ThemeContext';
import { formatPrice, normalize } from '@/utils/format';
import { useCommandPalette } from './CommandPaletteContext';
import { Highlight } from './Highlight';
import styles from './CommandPalette.module.css';

const RECENT_KEY = 'entrelinhas:recent-searches';

interface Item {
  id: string;
  group: string;
  label: string;
  hint?: string;
  icon?: ReactNode;
  thumb?: ReactNode;
  run: () => void;
}

const loadRecent = (): string[] => {
  try {
    return JSON.parse(localStorage.getItem(RECENT_KEY) ?? '[]');
  } catch {
    return [];
  }
};

export function CommandPalette() {
  const { isOpen, close } = useCommandPalette();
  return (
    <Dialog open={isOpen} onClose={close} label="Buscar livros" variant="palette" showClose={false}>
      <PaletteContent onClose={close} />
    </Dialog>
  );
}

function PaletteContent({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [recent, setRecent] = useState<string[]>(loadRecent);
  const navigate = useNavigate();
  const { open: openCart } = useCart();
  const { toggle: toggleTheme, theme } = useTheme();
  const listRef = useRef<HTMLDivElement>(null);
  const listId = useId();

  const saveRecent = (term: string) => {
    const next = [term, ...recent.filter((item) => item !== term)].slice(0, 5);
    setRecent(next);
    localStorage.setItem(RECENT_KEY, JSON.stringify(next));
  };

  const go = (path: string) => {
    onClose();
    navigate(path);
  };

  const items = useMemo<Item[]>(() => {
    const term = query.trim();
    const actions: Item[] = [
      { id: 'a-catalogo', group: 'Ações', label: 'Explorar o catálogo completo', icon: <LayoutGrid size={17} />, run: () => go('/catalogo') },
      { id: 'a-favoritos', group: 'Ações', label: 'Ver meus favoritos', icon: <Heart size={17} />, run: () => go('/favoritos') },
      {
        id: 'a-sacola',
        group: 'Ações',
        label: 'Abrir a sacola',
        icon: <ShoppingBag size={17} />,
        run: () => {
          onClose();
          openCart();
        },
      },
      {
        id: 'a-tema',
        group: 'Ações',
        label: theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro',
        icon: <Moon size={17} />,
        run: () => {
          onClose();
          toggleTheme();
        },
      },
    ];

    const categoryItems: Item[] = categories.map((category) => ({
      id: `c-${category.id}`,
      group: 'Categorias',
      label: category.label,
      hint: category.description,
      icon: <Tag size={17} />,
      run: () => go(`/catalogo?categoria=${category.id}`),
    }));

    if (!term) {
      const recentItems: Item[] = recent.map((item) => ({
        id: `r-${item}`,
        group: 'Buscas recentes',
        label: item,
        icon: <Clock size={17} />,
        run: () => setQuery(item),
      }));
      return [...recentItems, ...actions, ...categoryItems];
    }

    const bookItems: Item[] = books
      .map((book) => ({ book, score: matchScore(book, term) }))
      .filter(({ score }) => score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map(({ book }) => ({
        id: `b-${book.id}`,
        group: 'Livros',
        label: book.title,
        hint: `${book.author} · ${formatPrice(book.price)}`,
        thumb: <BookCover book={book} className={styles.thumb} />,
        run: () => {
          saveRecent(term);
          go(`/livro/${book.id}`);
        },
      }));

    const filterByLabel = (item: Item) => normalize(item.label).includes(normalize(term));
    const seeAll: Item = {
      id: 'see-all',
      group: 'Livros',
      label: `Ver todos os resultados para “${term}”`,
      icon: <ArrowRight size={17} />,
      run: () => {
        saveRecent(term);
        go(`/catalogo?q=${encodeURIComponent(term)}`);
      },
    };

    return [...bookItems, seeAll, ...categoryItems.filter(filterByLabel), ...actions.filter(filterByLabel)];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query, recent, theme]);

  const [activeFor, setActiveFor] = useState(query);
  if (activeFor !== query) {
    setActiveFor(query);
    setActive(0);
  }

  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActive((index) => (index + 1) % items.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActive((index) => (index - 1 + items.length) % items.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      items[active]?.run();
    }
  };

  const groups = items.reduce<Record<string, { item: Item; index: number }[]>>((acc, item, index) => {
    (acc[item.group] ??= []).push({ item, index });
    return acc;
  }, {});

  return (
    <div className={styles.palette}>
      <div className={styles.search}>
        <Search size={20} aria-hidden="true" />
        <input
          autoFocus
          role="combobox"
          aria-expanded="true"
          aria-controls={listId}
          aria-activedescendant={items[active] ? `${listId}-${items[active].id}` : undefined}
          aria-autocomplete="list"
          placeholder="Buscar por título, autor, editora ou tema..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={onKeyDown}
        />
        {query ? (
          <button type="button" className={styles.clear} onClick={() => setQuery('')} aria-label="Limpar busca">
            <X size={16} />
          </button>
        ) : (
          <button type="button" className={styles.esc} onClick={onClose} aria-label="Fechar busca">
            <Kbd>Esc</Kbd>
          </button>
        )}
      </div>

      <div ref={listRef} id={listId} role="listbox" className={styles.results} aria-label="Resultados">
        {items.length === 1 && query && (
          <p className={styles.empty}>
            <BookOpen size={20} /> Nenhum livro encontrado para “{query}”.
          </p>
        )}
        {Object.entries(groups).map(([group, entries]) => (
          <div key={group} role="group" aria-label={group}>
            <p className={styles.group}>{group}</p>
            {entries.map(({ item, index }) => (
              <div
                key={item.id}
                id={`${listId}-${item.id}`}
                role="option"
                aria-selected={index === active}
                data-index={index}
                className={`${styles.item} ${index === active ? styles.active : ''}`}
                onMouseMove={() => setActive(index)}
                onClick={item.run}
              >
                {item.thumb ?? <span className={styles.icon}>{item.icon}</span>}
                <span className={styles.text}>
                  <span className={styles.label}>
                    <Highlight text={item.label} query={item.group === 'Livros' ? query : ''} />
                  </span>
                  {item.hint && <span className={styles.hint}>{item.hint}</span>}
                </span>
                {index === active && <CornerDownLeft size={15} className={styles.enter} aria-hidden="true" />}
              </div>
            ))}
          </div>
        ))}
      </div>

      <footer className={styles.footer}>
        <span>
          <Kbd>↑</Kbd> <Kbd>↓</Kbd> navegar
        </span>
        <span>
          <Kbd>Enter</Kbd> abrir
        </span>
        <span>
          <Kbd>Esc</Kbd> fechar
        </span>
      </footer>
    </div>
  );
}
