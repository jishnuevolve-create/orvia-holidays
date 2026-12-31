import { AlertCircle, CheckCircle2, LoaderCircle } from 'lucide-react';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { EMPTY_ENQUIRY, FIELDS, SERVICES, TIME_SLOTS, toISODate, validateEnquiry, type Enquiry, type Field, type FieldErrors } from '../../shared/enquiry.ts';
import { Button } from '../components/Button.tsx';
import { DateField } from '../components/DateField.tsx';
import { destinations, dialCodes } from '../content/site.ts';
import { useEnquiry } from '../lib/enquiry-context.tsx';
import { submitEnquiry } from '../lib/submit-enquiry.ts';

const formatTime = (slot: string) => {
  const hour = Number(slot.slice(0, 2));
  return `${hour % 12 || 12}:${slot.slice(3)} ${hour < 12 ? 'am' : 'pm'}`;
};

/** Times still ahead of us, when the chosen day is today. */
function availableSlots(date: string) {
  const now = new Date();
  return date === toISODate(now) ? TIME_SLOTS.filter((s) => Number(s.slice(0, 2)) > now.getHours()) : TIME_SLOTS;
}

function check(values: Enquiry): FieldErrors {
  const errors = validateEnquiry(values, toISODate(new Date()));
  if (!errors.appointmentDate && !errors.appointmentTime && !(availableSlots(values.appointmentDate) as readonly string[]).includes(values.appointmentTime)) {
    errors.appointmentTime = 'That time has passed. Choose a later time or another day.';
  }
  return errors;
}

function Row({ field, label, error, required, hint, className = '', children }: {
  field: Field; label: string; error?: string; required?: boolean; hint?: string; className?: string; children: ReactNode;
}) {
  return (
    <div className={`min-w-0 ${className}`}>
      <label htmlFor={`f-${field}`} className="mb-1.5 block text-sm font-semibold text-deep">
        {label}{required ? <span aria-hidden className="text-danger"> *</span> : <span className="font-normal text-muted"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`f-${field}-note`} className="mt-1.5 flex gap-1.5 text-sm font-semibold text-danger"><AlertCircle aria-hidden size={16} className="mt-0.5 shrink-0" />{error}</p>
      ) : hint ? (
        <p id={`f-${field}-note`} className="mt-1.5 text-sm text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

function Confirmation({ onReset }: { onReset: () => void }) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    // The form was much taller than this panel, so bring the message back into view.
    heading.current?.scrollIntoView({ block: 'center' });
    heading.current?.focus({ preventScroll: true });
  }, []);
  return (
    <div className="grid min-h-[34rem] place-items-center py-10 text-center">
      <div>
        <CheckCircle2 aria-hidden size={64} strokeWidth={1.3} className="mx-auto text-brand" />
        <h3 ref={heading} tabIndex={-1} className="mt-6 text-3xl outline-none md:text-4xl">Thank You for Choosing ORVIA!</h3>
        <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-muted">
          Your travel consultation request has been received. Our team will get in touch with you shortly.
        </p>
        <p className="mx-auto mt-4 max-w-md text-muted">Your preferred date and time are a request until our team confirms them.</p>
        <Button variant="outline" className="mt-8" onClick={onReset}>Send another request</Button>
      </div>
    </div>
  );
}

export function EnquiryForm() {
  const { prefill } = useEnquiry();
  const [values, setValues] = useState<Enquiry>(EMPTY_ENQUIRY);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [failure, setFailure] = useState('');
  const honeypot = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!prefill.key) return;
    const { key: _key, ...given } = prefill;
    const chosen = Object.entries(given).filter(([, value]) => value);
    setValues((v) => ({ ...v, ...Object.fromEntries(chosen) }));
    setErrors((e) => ({ ...e, ...Object.fromEntries(chosen.map(([field]) => [field, undefined])) }));
    setStatus((s) => (s === 'sent' ? 'idle' : s));
  }, [prefill]);

  const set = (field: Field, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => ({ ...e, [field]: undefined, ...(field === 'dialCode' && { phone: undefined }) }));
  };
  const validateOnBlur = (field: Field) => values[field] && setErrors((e) => ({ ...e, [field]: check(values)[field] }));

  const showErrors = (next: FieldErrors) => {
    setErrors(next);
    const first = FIELDS.find((f) => next[f]);
    if (first) document.getElementById(`f-${first}`)?.focus();
  };

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (status === 'sending') return;
    setFailure('');
    const found = check(values);
    if (Object.values(found).some(Boolean)) return showErrors(found);

    setStatus('sending');
    const result = await submitEnquiry(values, honeypot.current?.value ?? '');
    if (result.ok) {
      setValues(EMPTY_ENQUIRY);
      setStatus('sent');
      return;
    }
    setStatus('idle');
    setFailure(result.message);
    if (result.errors) showErrors(result.errors);
  }

  if (status === 'sent') return <Confirmation onReset={() => setStatus('idle')} />;

  /** Props shared by every plain input, select and textarea. */
  const bind = (field: Field, hasHint = false) => ({
    id: `f-${field}`,
    name: field,
    value: values[field],
    onChange: (e: { target: { value: string } }) => set(field, e.target.value),
    onBlur: () => validateOnBlur(field),
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] || hasHint ? `f-${field}-note` : undefined,
    className: 'field',
  });
  const legend = 'mb-4 font-display text-2xl leading-none text-deep';
  const slots = availableSlots(values.appointmentDate);

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby="enquiry-heading">
      <p className="mb-6 text-sm text-muted">Fields marked <span className="text-danger">*</span> are required.</p>

      <fieldset className="grid min-w-0 grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
        <legend className={legend}>Your details</legend>
        <Row field="name" label="Full Name" required error={errors.name} className="sm:col-span-2">
          <input {...bind('name')} required autoComplete="name" maxLength={100} />
        </Row>
        <Row field="phone" label="Phone Number" required error={errors.phone} hint="Country not listed? Type the full number starting with +.">
          <div className="flex gap-2">
            <select
              aria-label="Country code"
              className="field w-[6.6rem]! shrink-0 pr-7! pl-3! [background-position:right_0.6rem_center]!"
              // Canada and the USA share +1, so the option is matched by country rather than code.
              value={dialCodes.find(([, code]) => code === values.dialCode)?.[0]}
              onChange={(e) => set('dialCode', dialCodes.find(([c]) => c === e.target.value)![1])}
            >
              {dialCodes.map(([country, code]) => <option key={country} value={country}>{code} {country}</option>)}
            </select>
            <input {...bind('phone', true)} required type="tel" autoComplete="tel-national" maxLength={24} />
          </div>
        </Row>
        <Row field="email" label="Email Address" required error={errors.email}>
          <input {...bind('email')} required type="email" autoComplete="email" maxLength={254} />
        </Row>
      </fieldset>

      <fieldset className="mt-9 grid min-w-0 grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
        <legend className={legend}>Your trip</legend>
        <Row field="destination" label="Preferred Destination" required error={errors.destination}>
          <input {...bind('destination')} required list="destination-ideas" placeholder="A country, city or idea" maxLength={120} />
          <datalist id="destination-ideas">{destinations.map((d) => <option key={d.name} value={d.name} />)}</datalist>
        </Row>
        <Row field="service" label="Travel Service" required error={errors.service}>
          <select {...bind('service')} required>
            <option value="">Choose a service</option>
            {SERVICES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </Row>
        <Row field="travellers" label="Number of Travellers" required error={errors.travellers}>
          <input {...bind('travellers')} required type="number" inputMode="numeric" min={1} max={500} />
        </Row>
        <Row field="travelDate" label="Preferred Travel Date" error={errors.travelDate}>
          <DateField id="f-travelDate" label="Preferred Travel Date" placeholder="Choose a date" value={values.travelDate} onChange={(v) => set('travelDate', v)}
            invalid={!!errors.travelDate} describedBy={errors.travelDate && 'f-travelDate-note'} />
        </Row>
      </fieldset>

      <fieldset className="mt-9 grid min-w-0 grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
        <legend className={legend}>Your consultation</legend>
        <Row field="appointmentDate" label="Preferred Appointment Date" required error={errors.appointmentDate}>
          <DateField id="f-appointmentDate" label="Preferred Appointment Date" placeholder="Choose a date" required value={values.appointmentDate}
            onChange={(v) => set('appointmentDate', v)} invalid={!!errors.appointmentDate} describedBy={errors.appointmentDate && 'f-appointmentDate-note'} />
        </Row>
        <Row field="appointmentTime" label="Preferred Appointment Time" required error={errors.appointmentTime}
          hint={slots.length ? 'In your local time.' : 'No times left today. Choose another day.'}>
          <select {...bind('appointmentTime', true)} required>
            <option value="">Choose a time</option>
            {slots.map((s) => <option key={s} value={s}>{formatTime(s)}</option>)}
          </select>
        </Row>
        <Row field="message" label="Additional Requirements / Message" error={errors.message} className="sm:col-span-2">
          <textarea {...bind('message')} rows={4} maxLength={2000} placeholder="Occasion, budget range, must-sees, dietary or access needs" />
        </Row>
      </fieldset>

      <div aria-hidden className="absolute -left-[9999px]">
        <label>Leave this empty<input ref={honeypot} name="website" tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div role="alert">
        {failure && (
          <p className="mt-6 flex gap-2.5 rounded-xl border-2 border-danger bg-sky p-4 font-medium text-danger"><AlertCircle aria-hidden size={20} className="mt-0.5 shrink-0" />{failure}</p>
        )}
      </div>
      <Button type="submit" arrow={status === 'idle'} disabled={status === 'sending'} className="mt-7 min-h-14 w-full text-base">
        {status === 'sending' ? <><LoaderCircle aria-hidden size={20} className="animate-spin" /> Sending your request…</> : 'Book My Travel Consultation'}
      </Button>
      <p className="mt-3 text-center text-sm text-muted">We only use these details to respond to your enquiry.</p>
    </form>
  );
}
