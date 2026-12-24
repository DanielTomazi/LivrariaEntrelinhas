import { useEffect, useRef, useState } from 'react';
import { Heart, Menu, Search, ShoppingBag } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router';
import { Dialog } from '@/components/ui/Dialog';
import { Kbd } from '@/components/ui/Kbd';
import { Logo } from '@/components/ui/Logo';
import { useCart } from '@/features/cart/CartContext';
import { useFavorites } from '@/features/favorites/FavoritesContext';
import { useCommandPalette } from '@/features/search/CommandPaletteContext';
import { ThemeToggle } from '@/features/theme/ThemeToggle';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrolled } from '@/hooks/useScrolled';
import styles from './Header.module.css';

const homeSections = ['inicio', 'sobre', 'contato'] as const;

const links = [
  { to: '/', label: 'Início', section: 'inicio' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/#sobre', label: 'Sobre', section: 'sobre' },
  { to: '/#contato', label: 'Contato', section: 'contato' },
];

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled(8);
  const { pathname } = useLocation();
  const activeSection = useActiveSection(homeSections);
  const { count, open: openCart } = useCart();
  const { count: favoritesCount } = useFavorites();
  const { open: openSearch } = useCommandPalette();

  // Pequena animação no ícone da sacola sempre que um item é adicionado
  const [bump, setBump] = useState(false);
  const previous = useRef(count);
  useEffect(() => {
    if (count > previous.current) {
      setBump(true);
      const timer = window.setTimeout(() => setBump(false), 500);
      previous.current = count;
      return () => window.clearTimeout(timer);
    }
    previous.current = count;
  }, [count]);

  const isActive = (link: (typeof links)[number]) => {
    if (link.to === '/catalogo') return pathname.startsWith('/catalogo') || pathname.startsWith('/livro');
    return pathname === '/' && activeSection === link.section;
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <Link to="/" className={styles.brand} aria-label="Entrelinhas, página inicial">
          <Logo />
        </Link>

        <nav className={styles.nav} aria-label="Navegação principal">
          <ul className={styles.links}>
            {links.map((link) => (
              <li key={link.to}>
                <Link
                  to={link.to}
                  className={`${styles.link} ${isActive(link) ? styles.active : ''}`}
                  aria-current={isActive(link) ? 'page' : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button type="button" className={styles.search} onClick={openSearch} aria-label="Buscar livros">
            <Search size={17} />
            <span className={styles.searchText}>Buscar livros...</span>
            <span className={styles.shortcut} aria-hidden="true">
              <Kbd>{isMac ? '⌘' : 'Ctrl'}</Kbd>
              <Kbd>K</Kbd>
            </span>
          </button>

          <ThemeToggle />

          <NavLink to="/favoritos" className={`${styles.icon} ${styles.desktopOnly}`} aria-label={`Favoritos (${favoritesCount})`}>
            <Heart size={20} strokeWidth={1.75} />
            {favoritesCount > 0 && <span className={styles.badge}>{favoritesCount}</span>}
          </NavLink>

          <button
            type="button"
            className={`${styles.icon} ${styles.desktopOnly} ${bump ? styles.bump : ''}`}
            onClick={openCart}
            aria-label={`Abrir sacola (${count} ${count === 1 ? 'item' : 'itens'})`}
          >
            <ShoppingBag size={20} strokeWidth={1.75} />
            {count > 0 && <span className={styles.badge}>{count}</span>}
          </button>

          <button
            type="button"
            className={`${styles.icon} ${styles.menuButton}`}
            onClick={() => setMenuOpen(true)}
            aria-label="Abrir menu"
            aria-haspopup="dialog"
          >
            <Menu size={22} />
          </button>
        </div>
      </div>

      <Dialog open={menuOpen} onClose={() => setMenuOpen(false)} label="Menu" variant="right">
        <nav className={styles.drawer} aria-label="Menu principal">
          <Logo />
          <ul>
            {[...links, { to: '/favoritos', label: 'Favoritos' }].map((link) => (
              <li key={link.to}>
                <Link to={link.to} onClick={() => setMenuOpen(false)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className={styles.drawerNote}>
            Precisa de ajuda? Escreva para <a href="mailto:contato@entrelinhas.com.br">contato@entrelinhas.com.br</a>
          </p>
        </nav>
      </Dialog>
    </header>
  );
}
