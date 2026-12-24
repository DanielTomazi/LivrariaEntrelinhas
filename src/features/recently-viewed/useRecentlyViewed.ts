import { useCallback, useSyncExternalStore } from 'react';

const STORAGE_KEY = 'entrelinhas:recently-viewed';
const LIMIT = 8;
const listeners = new Set<() => void>();

let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]');
    cache = Array.isArray(stored) ? stored : [];
  } catch {
    cache = [];
  }
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Lista dos últimos livros visitados, compartilhada entre componentes e salva no navegador. */
export function useRecentlyViewed() {
  const ids = useSyncExternalStore(subscribe, read, () => []);

  const track = useCallback((id: string) => {
    const next = [id, ...read().filter((item) => item !== id)].slice(0, LIMIT);
    cache = next;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    listeners.forEach((listener) => listener());
  }, []);

  return { ids, track };
}
