import { Quote } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { testimonials } from '@/data/site';
import styles from './Testimonials.module.css';

const initials = (name: string) =>
  name
    .split(' ')
    .map((part) => part[0])
    .slice(0, 2)
    .join('');

export function Testimonials() {
  return (
    <section className="section" aria-labelledby="depoimentos-titulo">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">Depoimentos</span>
          <h2 id="depoimentos-titulo">
            O que dizem nossos <em>leitores</em>
          </h2>
        </Reveal>

        <div className={styles.grid}>
          {testimonials.map((item, index) => (
            <Reveal key={item.name} as="figure" className={styles.card} delay={index * 100}>
              <Quote size={28} className={styles.icon} aria-hidden="true" />
              <blockquote>
                <p>{item.quote}</p>
              </blockquote>
              <figcaption className={styles.author}>
                <span className={styles.avatar} aria-hidden="true">
                  {initials(item.name)}
                </span>
                <span>
                  <strong>{item.name}</strong>
                  <span>{item.role}</span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
