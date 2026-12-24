import { useState, type FormEvent } from 'react';
import { ArrowRight, AtSign } from 'lucide-react';
import { Link } from 'react-router';
import { Logo } from '@/components/ui/Logo';
import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from '@/components/ui/SocialIcons';
import { categories } from '@/data/books';
import { contactInfo } from '@/data/site';
import { useToast } from '@/features/toast/ToastContext';
import { isValidEmail } from '@/utils/validation';
import styles from './Footer.module.css';

const socials = [
  { label: 'Instagram', icon: InstagramIcon },
  { label: 'Facebook', icon: FacebookIcon },
  { label: 'LinkedIn', icon: LinkedinIcon },
  { label: 'YouTube', icon: YoutubeIcon },
];

const pages = [
  { to: '/', label: 'Início' },
  { to: '/catalogo', label: 'Catálogo' },
  { to: '/favoritos', label: 'Favoritos' },
  { to: '/#sobre', label: 'Nossa história' },
  { to: '/#contato', label: 'Contato' },
];

export function Footer() {
  const { notify } = useToast();
  const [email, setEmail] = useState('');

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!isValidEmail(email)) {
      notify('Informe um e-mail válido para assinar a newsletter.', 'error');
      return;
    }
    notify('Inscrição confirmada! Você receberá nossas indicações semanais.');
    setEmail('');
  };

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.newsletter}>
          <div>
            <h2 className={styles.newsletterTitle}>
              Uma boa leitura <em>toda semana</em> na sua caixa de entrada.
            </h2>
            <p className={styles.newsletterText}>Lançamentos, indicações da curadoria e eventos, sem spam.</p>
          </div>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
              Seu e-mail
            </label>
            <AtSign size={18} className={styles.formIcon} aria-hidden="true" />
            <input
              id="newsletter-email"
              type="email"
              placeholder="seu@email.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
            <button type="submit" className="btn btn--accent">
              Assinar <ArrowRight size={16} />
            </button>
          </form>
        </div>

        <div className={styles.grid}>
          <div className={styles.about}>
            <Logo tone="light" />
            <p>Transformando vidas através da literatura, uma página por vez.</p>
            <ul className={styles.socials}>
              {socials.map(({ label, icon: Icon }) => (
                <li key={label}>
                  <a href="#" aria-label={label} title={label}>
                    <Icon size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.title}>Navegação</h3>
            <ul className={styles.list}>
              {pages.map((page) => (
                <li key={page.to}>
                  <Link to={page.to}>{page.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.title}>Categorias</h3>
            <ul className={styles.list}>
              {categories.map((category) => (
                <li key={category.id}>
                  <Link to={`/catalogo?categoria=${category.id}`}>{category.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className={styles.title}>Contato</h3>
            <ul className={styles.list}>
              <li>
                <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>
              </li>
              <li>
                <a href={contactInfo.phone.href}>{contactInfo.phone.display}</a>
              </li>
              <li className={styles.muted}>
                {contactInfo.address.city}, {contactInfo.address.state}
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Livraria Entrelinhas. Todos os direitos reservados.</p>
          <ul className={styles.legal}>
            <li>
              <a href="#">Privacidade</a>
            </li>
            <li>
              <a href="#">Termos de uso</a>
            </li>
            <li>
              <a href="#">Cookies</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
