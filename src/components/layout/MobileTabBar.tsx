import { Heart, Home, LayoutGrid, Search, ShoppingBag } from 'lucide-react';
import { NavLink } from 'react-router';
import { useCart } from '@/features/cart/CartContext';
import { useFavorites } from '@/features/favorites/FavoritesContext';
import { useCommandPalette } from '@/features/search/CommandPaletteContext';
import { useScrollDirection } from '@/hooks/useScrollDirection';
import styles from './MobileTabBar.module.css';

/** Barra de navegação inferior exibida apenas no celular. Some ao rolar para baixo. */
export function MobileTabBar() {
  const { count, open: openCart } = useCart();
  const { count: favoritesCount } = useFavorites();
  const { open: openSearch } = useCommandPalette();
  const direction = useScrollDirection();

  const linkClass = ({ isActive }: { isActive: boolean }) => `${styles.item} ${isActive ? styles.active : ''}`;

  return (
    <nav
      className={`${styles.bar} ${direction === 'down' ? styles.hidden : ''}`}
      data-tabbar-hidden={direction === 'down'}
      aria-label="Navegação rápida"
    >
      <NavLink to="/" end className={linkClass}>
        <Home size={21} strokeWidth={1.75} />
        <span>Início</span>
      </NavLink>
      <NavLink to="/catalogo" className={linkClass}>
        <LayoutGrid size={21} strokeWidth={1.75} />
        <span>Catálogo</span>
      </NavLink>
      <button type="button" className={`${styles.item} ${styles.searchItem}`} onClick={openSearch}>
        <span className={styles.searchIcon}>
          <Search size={21} strokeWidth={2} />
        </span>
        <span>Buscar</span>
      </button>
      <NavLink to="/favoritos" className={linkClass}>
        <span className={styles.iconWrap}>
          <Heart size={21} strokeWidth={1.75} />
          {favoritesCount > 0 && <span className={styles.badge}>{favoritesCount}</span>}
        </span>
        <span>Favoritos</span>
      </NavLink>
      <button type="button" className={styles.item} onClick={openCart}>
        <span className={styles.iconWrap}>
          <ShoppingBag size={21} strokeWidth={1.75} />
          {count > 0 && <span className={styles.badge}>{count}</span>}
        </span>
        <span>Sacola</span>
      </button>
    </nav>
  );
}
