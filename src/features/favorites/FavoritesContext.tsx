import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

const STORAGE_KEY = 'entrelinhas:favorites';

interface FavoritesContextValue {
  ids: string[];
  count: number;
  has: (id: string) => boolean;
  /** Alterna o favorito e retorna `true` se o livro passou a ser favorito. */
  toggle: (id: string) => boolean;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

function load(): string[] {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    return Array.isArray(stored) ? stored.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>(load);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  }, [ids]);

  const has = useCallback((id: string) => ids.includes(id), [ids]);

  const toggle = useCallback(
    (id: string) => {
      const willAdd = !ids.includes(id);
      setIds((current) => (current.includes(id) ? current.filter((item) => item !== id) : [id, ...current]));
      return willAdd;
    },
    [ids],
  );

  const value = useMemo(() => ({ ids, count: ids.length, has, toggle }), [ids, has, toggle]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) throw new Error('useFavorites deve ser usado dentro de <FavoritesProvider>.');
  return context;
}
