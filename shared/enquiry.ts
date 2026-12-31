/** The enquiry contract, used by both the form and the server. */

export const SERVICES = [
  'International Holiday Packages',
  'Domestic Holiday Packages',
  'Honeymoon Packages',
  'Family Holidays',
  'Group Tours',
  'Customised Travel Planning',
] as const;

/** Offered as preferences only; the team confirms the actual time. */
export const TIME_SLOTS = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00',
] as const;

export const FIELDS = [
  'name', 'dialCode', 'phone', 'email', 'destination', 'service', 'travellers',
  'travelDate', 'appointmentDate', 'appointmentTime', 'message',
] as const;

export type Field = (typeof FIELDS)[number];
export type Enquiry = Record<Field, string>;
export type FieldErrors = Partial<Record<Field, string>>;

export const EMPTY_ENQUIRY: Enquiry = {
  name: '', dialCode: '+91', phone: '', email: '', destination: '', service: '', travellers: '2',
  travelDate: '', appointmentDate: '', appointmentTime: '', message: '',
};

const MAX: Partial<Record<Field, number>> = { name: 100, email: 254, destination: 120, message: 2000 };

export function toISODate(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

function isRealDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/** Full number in +<digits> form. A number typed with its own + ignores the selected code. */
export function fullPhone(e: Pick<Enquiry, 'dialCode' | 'phone'>): string {
  const digits = e.phone.replace(/\D/g, '');
  if (e.phone.trim().startsWith('+')) return `+${digits}`;
  return `${e.dialCode}${digits.replace(/^0+/, '')}`;
}

function phoneError(e: Enquiry): string | undefined {
  if (!e.phone.trim()) return 'Enter your phone number.';
  if (!/^[+\d\s().-]+$/.test(e.phone)) return 'Use digits only, with an optional + at the start.';
  if (!e.phone.trim().startsWith('+') && !/^\+\d{1,4}$/.test(e.dialCode)) return 'Choose a country code.';
  const full = fullPhone(e);
  if (full.startsWith('+91')) {
    return /^\+91[6-9]\d{9}$/.test(full) ? undefined : 'Enter a 10-digit Indian mobile number.';
  }
  return /^\+[1-9]\d{7,14}$/.test(full) ? undefined : 'Check the number. It looks too short or too long.';
}

/** `today` is the earliest acceptable date, as YYYY-MM-DD. */
export function validateEnquiry(e: Enquiry, today: string): FieldErrors {
  const errors: FieldErrors = {};
  const set = (field: Field, message: string | undefined) => {
    if (message) errors[field] = message;
  };

  set('name', e.name.trim().length < 2 ? 'Enter your full name.' : undefined);
  set('phone', phoneError(e));
  set('email', /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>.]{2,}$/.test(e.email.trim())
    ? undefined : 'Enter a valid email, like name@example.com.');
  set('destination', e.destination.trim() ? undefined : 'Tell us where you would like to go, or write “Not sure yet”.');
  set('service', (SERVICES as readonly string[]).includes(e.service) ? undefined : 'Choose a travel service.');
  const travellers = Number(e.travellers);
  set('travellers', /^\d+$/.test(e.travellers) && travellers >= 1 && travellers <= 500
    ? undefined : 'Enter a number from 1 to 500.');
  if (e.travelDate) {
    set('travelDate', !isRealDate(e.travelDate) || e.travelDate < today ? 'Choose a date that is not in the past.' : undefined);
  }
  set('appointmentDate', !e.appointmentDate ? 'Choose a date for your consultation.'
    : !isRealDate(e.appointmentDate) || e.appointmentDate < today ? 'Choose a date that is not in the past.' : undefined);
  set('appointmentTime', (TIME_SLOTS as readonly string[]).includes(e.appointmentTime)
    ? undefined : 'Choose a time for your consultation.');

  for (const [field, max] of Object.entries(MAX) as [Field, number][]) {
    if (e[field].length > max) errors[field] = `Keep this under ${max} characters.`;
  }
  return errors;
}
