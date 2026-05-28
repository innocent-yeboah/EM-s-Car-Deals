import Image from 'next/image';
import { SITE } from '@/lib/site';
import { buildWhatsAppLink, GENERAL_INQUIRY_MESSAGE } from '@/lib/whatsapp';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-onyx-950 pt-16 text-white">
      <div className="container-em grid grid-cols-1 gap-12 pb-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-start gap-5">
            <div className="relative grid h-24 w-24 flex-none place-items-center overflow-hidden rounded-2xl bg-onyx-900 ring-1 ring-inset ring-white/10 shadow-brand-sm">
              <Image
                src="/logo.png"
                alt={`${SITE.name} logo`}
                width={240}
                height={240}
                className="h-full w-full object-contain p-1.5"
              />
            </div>
            <div>
              <p className="font-display text-2xl font-bold leading-tight">
                <span className="text-brand-shine">EM&apos;s</span>{' '}
                <span className="text-chrome-on-dark">CAR DEALS</span>
              </p>
              <p className="mt-2 text-sm text-white/70">
                {SITE.city}, {SITE.country}
              </p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/80">
            {SITE.tagline}. Serving {SITE.city} and all of {SITE.country} with
            quality pre-owned and brand new vehicles.
          </p>
          <a
            href={buildWhatsAppLink(GENERAL_INQUIRY_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-6"
          >
            <WhatsAppIcon /> Chat on WhatsApp
          </a>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/60">
            Explore
          </h3>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a
                href="#inventory"
                className="text-white/85 transition hover:text-brand-300"
              >
                Inventory
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="text-white/85 transition hover:text-brand-300"
              >
                About us
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="text-white/85 transition hover:text-brand-300"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h3 className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/60">
            Visit & Contact
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/85">
            <li>{SITE.address}</li>
            <li>
              <a
                href={`tel:${SITE.phoneIntl}`}
                className="font-bold text-brand-shine hover:brightness-110"
              >
                {SITE.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="hover:text-brand-300"
              >
                {SITE.email}
              </a>
            </li>
            <li className="text-white/60">{SITE.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-em flex flex-col items-start justify-between gap-3 py-6 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>
            Powered by BUILD WITH INNOCENT
          </p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M19.05 4.91A10 10 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91a9.9 9.9 0 0 0 1.32 4.95L2 22l5.29-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.89-7.01Z" />
    </svg>
  );
}
