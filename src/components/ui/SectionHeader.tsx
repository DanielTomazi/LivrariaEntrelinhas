import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import { Reveal } from './Reveal';
import styles from './SectionHeader.module.css';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  link?: { to: string; label: string };
  id?: string;
}

export function SectionHeader({ eyebrow, title, description, link, id }: SectionHeaderProps) {
  return (
    <Reveal className={styles.header}>
      <div className={styles.text}>
        <span className="eyebrow">{eyebrow}</span>
        <h2 id={id}>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {link && (
        <Link to={link.to} className={styles.link}>
          {link.label} <ArrowRight size={16} />
        </Link>
      )}
    </Reveal>
  );
}
