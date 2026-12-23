import { useCallback, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { Logo } from '@/components/ui/Logo';
import { useCart } from '@/context/CartContext';
import { navLinks } from '@/data/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useEscapeKey } from '@/hooks/useEscapeKey';
import { useScrolled } from '@/hooks/useScrolled';
import { useScrollLock } from '@/hooks/useScrollLock';
import styles from './Header.module.css';

const sectionIds = navLinks.map((link) => link.id);

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrolled = useScrolled();
  const active = useActiveSection(sectionIds);
  const { count, open: openCart } = useCart();

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  useEscapeKey(closeMenu, menuOpen);
  useScrollLock(menuOpen);

  return (
    <header className={`${styles.header} ${scrolled || menuOpen ? styles.scrolled : ''}`}>
      <div className={`container ${styles.inner}`}>
        <a href="#inicio" className={styles.brand} aria-label="Entrelinhas, página inicial" onClick={closeMenu}>
          <Logo />
        </a>

        <nav
          id="menu-principal"
          className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`}
          aria-label="Navegação principal"
        >
          <ul className={styles.links}>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`${styles.link} ${active === link.id ? styles.active : ''}`}
                  aria-current={active === link.id ? 'true' : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.cart}
            onClick={() => {
              closeMenu();
              openCart();
            }}
            aria-label={`Abrir sacola (${count} ${count === 1 ? 'item' : 'itens'})`}
          >
            <ShoppingBag size={20} strokeWidth={1.75} />
            {count > 0 && <span className={styles.badge}>{count}</span>}
          </button>

          <button
            type="button"
            className={styles.toggle}
            onClick={() => setMenuOpen((value) => !value)}
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  );
}
