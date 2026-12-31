import { useState, type ReactNode } from 'react';
import { SERVICES } from '../../shared/enquiry.ts';
import { BrandIcon } from '../components/BrandIcons.tsx';
import { Logo } from '../components/Logo.tsx';
import { Modal } from '../components/Modal.tsx';
import { company, NAV } from '../config/company.ts';
import { useEnquiry } from '../lib/enquiry-context.tsx';

const link = 'inline-block py-1.5 text-left text-white/85 transition-colors hover:text-white hover:underline underline-offset-4';

function Placeholder({ children }: { children: ReactNode }) {
  return <span className="inline-block rounded-md border border-dashed border-white/40 px-2 py-1 text-sm text-white/80">[{children}]</span>;
}

const legal = {
  'Privacy Policy': 'Add ORVIA’s approved privacy policy here before launch. It should cover the details the consultation form collects (name, phone number, email address and travel plans), why they are needed, how long they are kept, who they are shared with, and how to ask for them to be deleted.',
  'Terms and Conditions': 'Add ORVIA’s approved terms and conditions here before launch. They should cover bookings, payments, cancellations, refunds, travel documents and liability.',
};

function Column({ title, children }: { title: string; children: ReactNode }) {
  return <div><h2 className="mb-3 text-xl text-white">{title}</h2>{children}</div>;
}

export function Footer() {
  const { openEnquiry } = useEnquiry();
  const [doc, setDoc] = useState<keyof typeof legal | null>(null);
  return (
    <footer className="sheet z-10 -mt-14 bg-abyss pt-20 text-white">
      <div className="shell grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1.2fr_1.2fr]">
        <div>
          <Logo onDark className="h-24" />
          <p className="mt-5 max-w-[20rem] leading-relaxed text-white/85">Holiday destinations, personalised travel planning, and memorable journeys.</p>
          <ul className="mt-6 flex gap-2.5">
            {(Object.entries(company.social) as [keyof typeof company.social, string | null][]).map(([name, url]) => (
              <li key={name}>
                {url ? (
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`ORVIA on ${name}`} className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-brand"><BrandIcon name={name} /></a>
                ) : (
                  <span role="img" aria-label={`${name} link to be added`} title={`${name} link to be added`} className="grid size-11 place-items-center rounded-full border border-dashed border-white/40 text-white/70"><BrandIcon name={name} /></span>
                )}
              </li>
            ))}
          </ul>
        </div>
        <Column title="Explore">
          <ul>{NAV.map((n) => <li key={n.id}><a href={`#${n.id}`} className={link}>{n.label}</a></li>)}</ul>
        </Column>
        <Column title="Travel services">
          <ul>{SERVICES.map((s) => <li key={s}><button type="button" className={link} onClick={() => openEnquiry({ service: s })}>{s}</button></li>)}</ul>
        </Column>
        <Column title="Contact">
          <ul className="space-y-3">
            <li>{company.phone ? <a className={link} href={`tel:${company.phone.replace(/[^+\d]/g, '')}`}>{company.phone}</a> : <Placeholder>Phone number to be added</Placeholder>}</li>
            <li>{company.email ? <a className={link} href={`mailto:${company.email}`}>{company.email}</a> : <Placeholder>Email address to be added</Placeholder>}</li>
            <li>{company.address ? <address className="text-white/85 not-italic">{company.address}</address> : <Placeholder>Office address to be added</Placeholder>}</li>
          </ul>
        </Column>
      </div>
      <div className="shell mt-14">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 border-t border-white/15 py-6 pr-16 text-sm">
          <p className="text-white/85">© 2026 ORVIA Holidays Pvt. Ltd. All Rights Reserved.</p>
          <div className="flex gap-6">
            {(Object.keys(legal) as (keyof typeof legal)[]).map((name) => <button key={name} type="button" className={link} onClick={() => setDoc(name)}>{name}</button>)}
          </div>
        </div>
      </div>
      {doc && (
        <Modal label={doc} onClose={() => setDoc(null)} className="w-[40rem]">
          <div className="p-8 md:p-10">
            <h2 className="pr-12 text-3xl">{doc}</h2>
            <p className="mt-5 rounded-xl border border-dashed border-brand/50 bg-sky p-4 leading-relaxed text-ink"><strong>[Placeholder]</strong> {legal[doc]}</p>
          </div>
        </Modal>
      )}
    </footer>
  );
}
