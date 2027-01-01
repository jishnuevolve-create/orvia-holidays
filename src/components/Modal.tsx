import { X } from 'lucide-react';
import { useEffect, useRef, type ReactNode } from 'react';

type Props = { label: string; onClose: () => void; className?: string; children: ReactNode };

/** Native modal dialog: the browser handles focus trapping and Escape. Mount it to open. */
export function Modal({ label, onClose, className = '', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current!;
    const opener = document.activeElement;
    if (!dialog.open) dialog.showModal();
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = '';
      dialog.close();
      // React has already removed the dialog here, so the browser cannot return focus itself.
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      data-lenis-prevent
      ref={ref}
      aria-label={label}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className={`max-h-[92dvh] max-w-[94vw] overflow-auto rounded-3xl bg-white p-0 text-brand shadow-lift ${className}`}
    >
      {children}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-white/95 text-brand shadow-soft transition-colors hover:bg-sky"
      >
        <X aria-hidden size={20} />
      </button>
    </dialog>
  );
}
