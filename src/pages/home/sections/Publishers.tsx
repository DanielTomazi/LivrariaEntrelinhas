import styles from './Publishers.module.css';

const publishers = ['Companhia das Letras', 'Rocco', 'Aleph', 'Intrínseca', 'Suma', 'Alta Books', 'Novatec', 'Bookman', 'L&PM', 'Objetiva'];

/** Faixa com as editoras do acervo, rolando infinitamente nos dois sentidos. */
export function Publishers() {
  const items = [...publishers, ...publishers];
  return (
    <section className={styles.section} aria-label="Editoras parceiras">
      <p className={styles.label}>Editoras que você encontra aqui</p>
      <ul className="sr-only">
        {publishers.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
      <div className={styles.marquee} aria-hidden="true">
        <div className={styles.track}>
          {items.map((name, index) => (
            <span key={index} className={styles.item}>
              {name}
              <span className={styles.star}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
