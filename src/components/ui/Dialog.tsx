import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useScrollLock } from '@/hooks/useScrollLock';
import styles from './Dialog.module.css';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  label: string;
  variant?: 'center' | 'drawer';
  children: ReactNode;
}

/**
 * Diálogo acessível baseado no elemento nativo <dialog>:
 * foco preso, fechamento com Esc e clique no fundo.
 */
export function Dialog({ open, onClose, label, variant = 'center', children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  useScrollLock(open);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`${styles.dialog} ${styles[variant]}`}
      aria-label={label}
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={styles.body}>
        <button type="button" className={styles.close} onClick={onClose} aria-label="Fechar">
          <X size={20} />
        </button>
        {open && children}
      </div>
    </dialog>
  );
}
