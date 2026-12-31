/**
 * Company details. Anything left as null shows a marked placeholder on the site,
 * so fill these in before launch.
 */
export const company: {
  name: string;
  legalName: string;
  logo: { color: string; white: string; width: number; height: number };
  phone: string | null;
  email: string | null;
  address: string | null;
  whatsapp: string | null;
  social: Record<'Instagram' | 'Facebook' | 'YouTube' | 'LinkedIn', string | null>;
} = {
  name: 'ORVIA Holidays',
  legalName: 'ORVIA Holidays Pvt. Ltd.',
  logo: { color: `${import.meta.env.BASE_URL}brand/orvia-logo.svg`, white: `${import.meta.env.BASE_URL}brand/orvia-logo-white.svg`, width: 780, height: 348 },
  phone: null,
  email: null,
  address: null,
  /** Digits only, with country code and no plus sign. */
  whatsapp: null,
  social: { Instagram: null, Facebook: null, YouTube: null, LinkedIn: null },
};

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'services', label: 'Our Services' },
  { id: 'why', label: 'Why Choose Us' },
  { id: 'contact', label: 'Contact' },
] as const;
