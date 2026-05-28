'use client';

import { useState } from 'react';
import { SITE } from '@/lib/site';
import { buildWhatsAppLink, GENERAL_INQUIRY_MESSAGE } from '@/lib/whatsapp';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const INITIAL: FormState = { name: '', email: '', phone: '', message: '' };

export function ContactForm() {
  const [data, setData] = useState<FormState>(INITIAL);
  const [status, setStatus] = useState<FormStatus>('idle');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const update =
    <K extends keyof FormState>(key: K) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setData((prev) => ({ ...prev, [key]: e.target.value }));

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        const payload = await res.json().catch(() => ({}));
        throw new Error(payload.error ?? 'Submission failed');
      }
      setStatus('success');
      setData(INITIAL);
    } catch (err) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong.');
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative bg-paper-0 py-24 sm:py-28"
    >
      <div className="container-em grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left: copy + contact details */}
        <div className="lg:col-span-5">
          <p className="eyebrow">Get in touch</p>
          <h2 id="contact-heading" className="mt-4 section-title text-balance">
            Let&apos;s find your{' '}
            <span className="text-brand-shine">next car</span>
          </h2>
          <p className="mt-5 text-lg leading-[1.55] text-ink-700">
            Tell us what you&apos;re looking for and our team will respond
            within 1 business hour. For the fastest reply, message us on
            WhatsApp.
          </p>

          <ul className="mt-10 space-y-3">
            <ContactItem
              icon={<PhoneIcon />}
              label="Call the showroom"
              value={SITE.phoneDisplay}
              href={`tel:${SITE.phoneIntl}`}
              accent
            />
            <ContactItem
              icon={<WhatsAppIcon />}
              label="WhatsApp"
              value={SITE.phoneDisplay}
              href={buildWhatsAppLink(GENERAL_INQUIRY_MESSAGE)}
            />
            <ContactItem
              icon={<MailIcon />}
              label="Email"
              value={SITE.email}
              href={`mailto:${SITE.email}`}
            />
            <ContactItem
              icon={<PinIcon />}
              label="Visit us"
              value={SITE.address}
            />
            <ContactItem
              icon={<ClockIcon />}
              label="Opening hours"
              value={SITE.hours}
            />
          </ul>
        </div>

        {/* Right: form */}
        <div className="lg:col-span-7">
          <form
            onSubmit={onSubmit}
            noValidate
            className="card-surface p-7 sm:p-9"
            aria-describedby={status === 'error' ? 'form-error' : undefined}
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field
                id="name"
                label="Full name"
                required
                value={data.name}
                onChange={update('name')}
                placeholder="Kwame Mensah"
                autoComplete="name"
              />
              <Field
                id="phone"
                label="Phone"
                required
                type="tel"
                value={data.phone}
                onChange={update('phone')}
                placeholder="0XX XXX XXXX"
                autoComplete="tel"
              />
              <div className="sm:col-span-2">
                <Field
                  id="email"
                  label="Email"
                  type="email"
                  value={data.email}
                  onChange={update('email')}
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="message" className="field-label">
                  How can we help?
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  value={data.message}
                  onChange={update('message')}
                  rows={5}
                  className="field resize-y"
                  placeholder="I'm looking for a 2020 Toyota Camry, automatic..."
                />
              </div>
            </div>

            <div className="mt-8 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-ink-500">
                By submitting you agree to be contacted by {SITE.name}.
              </p>
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-primary"
              >
                {status === 'submitting' ? 'Sending...' : 'Send message'}
              </button>
            </div>

            {status === 'success' && (
              <div
                role="status"
                className="mt-6 flex items-start gap-3 rounded-xl border border-brand-200 bg-brand-50 p-4 text-sm text-ink-900 animate-fade-in"
              >
                <span className="mt-0.5 grid h-6 w-6 flex-none place-items-center rounded-full bg-red-gradient text-white shadow-brand-sm">
                  <svg
                    viewBox="0 0 20 20"
                    className="h-4 w-4"
                    fill="currentColor"
                    aria-hidden
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.07 7.13a1 1 0 0 1-1.42.006L3.29 8.91a1 1 0 1 1 1.42-1.408l3.225 3.252 6.36-6.41a1 1 0 0 1 1.41-.054Z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
                <div>
                  <p className="font-bold">
                    Thank you — we received your message.
                  </p>
                  <p className="mt-0.5 text-ink-700">
                    Our team will be in touch within 1 business hour. For
                    immediate assistance, call {SITE.phoneDisplay}.
                  </p>
                </div>
              </div>
            )}

            {status === 'error' && (
              <div
                id="form-error"
                role="alert"
                className="mt-6 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900"
              >
                Sorry, something went wrong. {errorMsg} Please call{' '}
                <a
                  href={`tel:${SITE.phoneIntl}`}
                  className="font-bold underline"
                >
                  {SITE.phoneDisplay}
                </a>{' '}
                or message us on WhatsApp.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

interface FieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
  autoComplete?: string;
}

function Field({
  id,
  label,
  value,
  onChange,
  type = 'text',
  required,
  placeholder,
  autoComplete,
}: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
        {required && <span className="ml-1 text-brand-500">*</span>}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="field"
        aria-required={required || undefined}
      />
    </div>
  );
}

interface ContactItemProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  accent?: boolean;
}

function ContactItem({ icon, label, value, href, accent }: ContactItemProps) {
  const content = (
    <div className="flex items-start gap-4 rounded-2xl border border-ink-100 bg-paper-0 p-4 transition group-hover:-translate-y-0.5 group-hover:border-brand-500/40 group-hover:shadow-card">
      <span
        className={`grid h-11 w-11 flex-none place-items-center rounded-xl ${
          accent
            ? 'bg-red-gradient text-white shadow-brand-sm'
            : 'bg-paper-100 text-ink-900 ring-1 ring-inset ring-ink-200'
        }`}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-500">
          {label}
        </p>
        <p
          className={`mt-0.5 break-words ${
            accent
              ? 'font-display text-2xl font-extrabold text-brand-shine'
              : 'text-base font-semibold text-ink-900'
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );
  if (href) {
    return (
      <li className="group">
        <a
          href={href}
          target={href.startsWith('http') ? '_blank' : undefined}
          rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
          className="block"
        >
          {content}
        </a>
      </li>
    );
  }
  return <li>{content}</li>;
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 5.5a2.5 2.5 0 0 1 2.5-2.5h2a1 1 0 0 1 .97.757l1 4a1 1 0 0 1-.5 1.16l-1.6.9a13 13 0 0 0 6.32 6.32l.9-1.6a1 1 0 0 1 1.16-.5l4 1a1 1 0 0 1 .757.97v2a2.5 2.5 0 0 1-2.5 2.5C9.85 21 3 14.15 3 5.5Z"
      />
    </svg>
  );
}
function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M19.05 4.91A10 10 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91a9.9 9.9 0 0 0 1.32 4.95L2 22l5.29-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.89-7.01Z" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3.5 7.5a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-9Zm.5 0 8 6 8-6"
      />
    </svg>
  );
}
function PinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 22s-7-6.2-7-12a7 7 0 1 1 14 0c0 5.8-7 12-7 12Z"
      />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}
function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 7v5l3 2" />
    </svg>
  );
}
