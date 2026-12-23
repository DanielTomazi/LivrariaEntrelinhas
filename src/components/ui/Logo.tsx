import styles from './Logo.module.css';

interface LogoProps {
  tone?: 'dark' | 'light';
}

export function Logo({ tone = 'dark' }: LogoProps) {
  return (
    <span className={`${styles.logo} ${styles[tone]}`}>
      <svg className={styles.mark} viewBox="0 0 40 40" aria-hidden="true">
        <rect width="40" height="40" rx="10" />
        <path d="M20 13c-2.6-2-6.4-2.6-11-2.6v16.8c4.6 0 8.4.6 11 2.6 2.6-2 6.4-2.6 11-2.6V10.4c-4.6 0-8.4.6-11 2.6Zm0 0v16.8" />
      </svg>
      <span className={styles.word}>Entrelinhas</span>
    </span>
  );
}
