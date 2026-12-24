import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeContext';
import styles from './ThemeToggle.module.css';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      className={styles.toggle}
      onClick={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        toggle({ x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
      }}
      aria-label={isDark ? 'Ativar tema claro' : 'Ativar tema escuro'}
      title={isDark ? 'Tema claro' : 'Tema escuro'}
    >
      <span className={`${styles.icon} ${isDark ? styles.hidden : ''}`}>
        <Moon size={19} strokeWidth={1.75} />
      </span>
      <span className={`${styles.icon} ${isDark ? '' : styles.hidden}`}>
        <Sun size={19} strokeWidth={1.75} />
      </span>
    </button>
  );
}
