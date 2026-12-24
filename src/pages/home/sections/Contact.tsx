import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Clock, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { useToast } from '@/features/toast/ToastContext';
import { contactInfo, contactSubjects } from '@/data/site';
import styles from './Contact.module.css';

const MAX_MESSAGE = 500;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Fields = { name: string; email: string; subject: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

const initialFields: Fields = { name: '', email: '', subject: '', message: '' };

function validate(fields: Fields): Errors {
  const errors: Errors = {};
  if (fields.name.trim().length < 2) errors.name = 'Informe seu nome.';
  if (!fields.email.trim()) errors.email = 'Informe seu e-mail.';
  else if (!EMAIL_PATTERN.test(fields.email.trim())) errors.email = 'E-mail inválido.';
  if (!fields.subject) errors.subject = 'Escolha um assunto.';
  if (fields.message.trim().length < 10) errors.message = 'A mensagem deve ter pelo menos 10 caracteres.';
  return errors;
}

export function Contact() {
  const [fields, setFields] = useState<Fields>(initialFields);
  const [touched, setTouched] = useState<Partial<Record<keyof Fields, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const { notify } = useToast();

  const errors = validate(fields);
  const visibleError = (field: keyof Fields) => (touched[field] ? errors[field] : undefined);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFields((current) => ({ ...current, [name]: value }));
  };

  const handleBlur = (event: { target: { name: string } }) => {
    setTouched((current) => ({ ...current, [event.target.name]: true }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setTouched({ name: true, email: true, subject: true, message: true });
    if (Object.keys(errors).length > 0) return;

    setSubmitting(true);
    // Simula o envio. Substitua por uma chamada real à API quando houver backend.
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setSubmitting(false);
    setFields(initialFields);
    setTouched({});
    notify('Mensagem enviada! Responderemos em até 2 horas úteis.');
  };

  const fieldProps = (field: keyof Fields) => ({
    id: field,
    name: field,
    value: fields[field],
    onChange: handleChange,
    onBlur: handleBlur,
    'aria-invalid': Boolean(visibleError(field)),
    'aria-describedby': visibleError(field) ? `${field}-erro` : undefined,
  });

  const errorFor = (field: keyof Fields) =>
    visibleError(field) && (
      <span id={`${field}-erro`} className={styles.error}>
        {visibleError(field)}
      </span>
    );

  const methods = [
    {
      icon: MapPin,
      title: 'Endereço',
      content: (
        <address>
          {contactInfo.address.street}
          <br />
          {contactInfo.address.city}, {contactInfo.address.state} · {contactInfo.address.zip}
        </address>
      ),
    },
    {
      icon: Phone,
      title: 'Telefone e WhatsApp',
      content: <a href={contactInfo.phone.href}>{contactInfo.phone.display}</a>,
    },
    {
      icon: Mail,
      title: 'E-mail',
      content: <a href={`mailto:${contactInfo.email}`}>{contactInfo.email}</a>,
    },
    {
      icon: Clock,
      title: 'Horário',
      content: contactInfo.hours.map((line) => <span key={line}>{line}</span>),
    },
  ];

  return (
    <section id="contato" className={`section ${styles.contact}`}>
      <div className={`container ${styles.layout}`}>
        <Reveal className={styles.info}>
          <div className="section-head">
            <span className="eyebrow">Contato</span>
            <h2>
              Vamos conversar sobre <em>livros?</em>
            </h2>
            <p>Nossa equipe está pronta para ajudar você a encontrar sua próxima grande leitura.</p>
          </div>

          <ul className={styles.methods}>
            {methods.map(({ icon: Icon, title, content }) => (
              <li key={title} className={styles.method}>
                <span className={styles.methodIcon}>
                  <Icon size={18} strokeWidth={1.75} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <div className={styles.methodContent}>{content}</div>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <form className={styles.form} onSubmit={handleSubmit} noValidate>
            <h3 className={styles.formTitle}>Envie sua mensagem</h3>

            <div className={styles.row}>
              <div className={styles.field}>
                <label htmlFor="name">Nome</label>
                <input type="text" autoComplete="name" placeholder="Como podemos te chamar?" {...fieldProps('name')} />
                {errorFor('name')}
              </div>
              <div className={styles.field}>
                <label htmlFor="email">E-mail</label>
                <input type="email" autoComplete="email" placeholder="seu@email.com" {...fieldProps('email')} />
                {errorFor('email')}
              </div>
            </div>

            <div className={styles.field}>
              <label htmlFor="subject">Assunto</label>
              <select {...fieldProps('subject')}>
                <option value="" disabled>
                  Sobre o que você gostaria de falar?
                </option>
                {contactSubjects.map((subject) => (
                  <option key={subject.value} value={subject.value}>
                    {subject.label}
                  </option>
                ))}
              </select>
              {errorFor('subject')}
            </div>

            <div className={styles.field}>
              <div className={styles.labelRow}>
                <label htmlFor="message">Mensagem</label>
                <span className={fields.message.length > MAX_MESSAGE * 0.9 ? styles.counterWarn : styles.counter}>
                  {fields.message.length}/{MAX_MESSAGE}
                </span>
              </div>
              <textarea
                rows={5}
                maxLength={MAX_MESSAGE}
                placeholder="Conte-nos mais sobre o que você procura..."
                {...fieldProps('message')}
              />
              {errorFor('message')}
            </div>

            <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
              {submitting ? (
                <>
                  <Loader2 size={18} className={styles.spin} /> Enviando...
                </>
              ) : (
                <>
                  Enviar mensagem <Send size={16} />
                </>
              )}
            </button>
            <p className={styles.privacy}>Seus dados são usados apenas para responder ao seu contato.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
