import type { InputHTMLAttributes, ReactNode } from 'react';
import styles from './Field.module.css';

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  error?: string;
  hint?: ReactNode;
  adornment?: ReactNode;
}

/** Campo de formulário com rótulo, mensagem de erro e ícone opcional. */
export function Field({ label, name, error, hint, adornment, className = '', ...input }: FieldProps) {
  const describedBy = error ? `${name}-erro` : hint ? `${name}-dica` : undefined;
  return (
    <div className={`${styles.field} ${className}`}>
      <label htmlFor={name}>{label}</label>
      <div className={styles.control}>
        <input id={name} name={name} aria-invalid={Boolean(error)} aria-describedby={describedBy} {...input} />
        {adornment && <span className={styles.adornment}>{adornment}</span>}
      </div>
      {error ? (
        <span id={`${name}-erro`} className={styles.error}>
          {error}
        </span>
      ) : (
        hint && (
          <span id={`${name}-dica`} className={styles.hint}>
            {hint}
          </span>
        )
      )}
    </div>
  );
}
