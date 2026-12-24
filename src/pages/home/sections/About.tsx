import { Compass, Sparkles, Users } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { stats } from '@/data/site';
import { useCountUp } from '@/hooks/useCountUp';
import { useInView } from '@/hooks/useInView';
import { formatNumber } from '@/utils/format';
import styles from './About.module.css';

const pillars = [
  {
    icon: Compass,
    title: 'Curadoria com propósito',
    text: 'Cada título passa por leitores especialistas antes de chegar às nossas prateleiras.',
  },
  {
    icon: Users,
    title: 'Comunidade de leitores',
    text: 'Clubes do livro, encontros e conversas que tornam a leitura uma experiência compartilhada.',
  },
  {
    icon: Sparkles,
    title: 'Sempre em evolução',
    text: 'Buscamos novas formas de encantar quem lê: no balcão, no site ou na sua porta.',
  },
];

function Stat({ value, suffix, label, start }: (typeof stats)[number] & { start: boolean }) {
  const current = useCountUp(value, start);
  return (
    <div className={styles.stat}>
      <span className={styles.statValue}>
        {formatNumber(current)}
        <span className={styles.statSuffix}>{suffix}</span>
      </span>
      <span className={styles.statLabel}>{label}</span>
    </div>
  );
}

export function About() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.4 });

  return (
    <section id="sobre" className={`section ${styles.about}`}>
      <div className="container">
        <div className={styles.intro}>
          <Reveal>
            <span className="eyebrow">Nossa história</span>
            <h2 className={styles.title}>
              Uma paixão transformada em <em>propósito.</em>
            </h2>
          </Reveal>

          <Reveal className={styles.story} delay={120}>
            <p className={styles.lead}>
              Nascemos do sonho de criar um espaço onde cada página vira uma descoberta, onde cada livro é
              uma ponte para novos horizontes.
            </p>
            <p>
              Nossa curadoria vai além da simples seleção: é um ofício que conecta mentes curiosas a
              conhecimentos transformadores, criando experiências únicas de crescimento pessoal e
              intelectual. Somos uma livraria pequena por escolha, para conhecer cada leitor pelo nome.
            </p>
            <p className={styles.signature}>Equipe Entrelinhas</p>
          </Reveal>
        </div>

        <div className={styles.pillars}>
          {pillars.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} className={styles.pillar} delay={index * 100}>
              <span className={styles.pillarNumber}>0{index + 1}</span>
              <Icon size={26} strokeWidth={1.5} className={styles.pillarIcon} />
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>

        <div ref={ref} className={styles.stats}>
          {stats.map((stat) => (
            <Stat key={stat.label} {...stat} start={inView} />
          ))}
        </div>
      </div>
    </section>
  );
}
