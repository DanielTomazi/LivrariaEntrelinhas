import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
import { useScrollLock } from '@/hooks/useScrollLock';
import styles from './Dialog.module.css';

interface DialogProps {
  open: boolean;
  onClose: () => void;
  label: string;
  /** center: modal centralizado · right/left: gaveta lateral · palette: busca no topo */
  variant?: 'center' | 'right' | 'left' | 'palette';
  showClose?: boolean;
  children: ReactNode;
}

/**
 * Diálogo acessível baseado no elemento nativo <dialog>:
 * foco preso, fechamento com Esc e clique no fundo.
 */
export function Dialog({ open, onClose, label, variant = 'center', showClose = true, children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useScrollLock(open);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      // O navegador foca o primeiro botão (fechar); o foco vai para o próprio diálogo
      // para não exibir o anel de foco nele, mantendo a navegação por Tab a partir dali
      if (document.activeElement === closeRef.current) dialog.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      tabIndex={-1}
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
        {showClose && (
          <button ref={closeRef} type="button" className={styles.close} onClick={onClose} aria-label="Fechar">
            <X size={20} />
          </button>
        )}
        {open && children}
      </div>
    </dialog>
  );
}
