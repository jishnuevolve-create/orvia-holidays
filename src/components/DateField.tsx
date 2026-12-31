import { CalendarDays } from 'lucide-react';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { toISODate } from '../../shared/enquiry.ts';

const Calendar = lazy(() => import('./Calendar.tsx'));

type Props = {
  id: string; value: string; onChange: (iso: string) => void; label: string; placeholder: string;
  required?: boolean; invalid?: boolean; describedBy?: string;
  /** Unboxed, with the calendar opening upwards, for the hero's trip bar. */
  bare?: boolean;
};

export const parseISO = (iso: string) => new Date(`${iso}T00:00:00`);

export function DateField({ id, value, onChange, label, placeholder, required, invalid, describedBy, bare }: Props) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => !root.current?.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const shown = value && parseISO(value).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  return (
    <div
      ref={root}
      className="relative"
      onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
    >
      <button
        ref={trigger}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={`${label}${required ? ', required' : ''}: ${shown || 'no date chosen'}`}
        aria-invalid={invalid || undefined}
        aria-describedby={describedBy}
        onClick={() => setOpen(!open)}
        className={bare ? 'block w-full text-left' : 'field flex items-center justify-between gap-2 text-left'}
      >
        <span className={shown ? '' : 'font-normal'}>{shown || placeholder}</span>
        {!bare && <CalendarDays aria-hidden size={18} className="shrink-0 text-brand" />}
      </button>
      {open && (
        <div role="dialog" aria-label={label} data-lenis-prevent className={`absolute left-0 z-20 ${bare ? 'bottom-full mb-6' : 'top-full mt-2'} min-h-80 min-w-[18.5rem] rounded-2xl bg-white p-3 text-brand shadow-lift ring-1 ring-brand/10`}>
          <Suspense fallback={<p className="p-4 text-sm text-brand">Loading calendar…</p>}>
            <Calendar
              selected={value ? parseISO(value) : undefined}
              onSelect={(date) => {
                onChange(date ? toISODate(date) : '');
                setOpen(false);
                trigger.current?.focus();
              }}
            />
          </Suspense>
        </div>
      )}
    </div>
  );
}
