import { ArrowUp } from 'lucide-react';
import { useScrolled } from '@/hooks/useScrolled';
import styles from './ScrollToTop.module.css';

export function ScrollToTop() {
  const visible = useScrolled(600);

  return (
    <button
      type="button"
      className={`${styles.button} ${visible ? styles.visible : ''}`}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Voltar ao topo"
      tabIndex={visible ? 0 : -1}
    >
      <ArrowUp size={18} />
    </button>
  );
}
