import { createContext, use, useCallback, useMemo, useState, type ReactNode } from 'react';
import { scrollToId } from './scroll.ts';

export type Prefill = { service?: string; destination?: string; travelDate?: string; travellers?: string };
type Value = { prefill: Prefill & { key: number }; openEnquiry: (prefill?: Prefill) => void };

const EnquiryContext = createContext<Value | null>(null);

/** Lets any button on the page open the enquiry form with fields already chosen. */
export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [prefill, setPrefill] = useState<Value['prefill']>({ key: 0 });
  const openEnquiry = useCallback((next: Prefill = {}) => {
    setPrefill((p) => ({ ...next, key: p.key + 1 }));
    scrollToId('contact');
    // Move focus with the reader, so keyboard users land in the form too.
    document.getElementById('enquiry-heading')?.focus({ preventScroll: true });
  }, []);
  const value = useMemo(() => ({ prefill, openEnquiry }), [prefill, openEnquiry]);
  return <EnquiryContext value={value}>{children}</EnquiryContext>;
}

export function useEnquiry() {
  const value = use(EnquiryContext);
  if (!value) throw new Error('useEnquiry must be used inside EnquiryProvider');
  return value;
}
