import Image from 'next/image';
import { SITE } from '@/lib/site';
import { buildWhatsAppLink, GENERAL_INQUIRY_MESSAGE } from '@/lib/whatsapp';
import { HeroSlider } from './HeroSlider';

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-paper-0 pt-20"
      aria-label="Welcome"
    >
      {/* Full-bleed sliding car gallery beneath all content */}
      <HeroSlider />

      <div className="container-em relative z-10 grid grid-cols-1 items-center gap-12 pb-32 pt-16 lg:grid-cols-12 lg:gap-16 lg:pb-40 lg:pt-24">
        {/* Editorial copy column */}
        <div className="lg:col-span-7 animate-fade-up">
          <span className="eyebrow">
            Premium Dealership · {SITE.city}, {SITE.country}
          </span>

          <h1 className="mt-7 font-display text-[3.4rem] font-extrabold leading-[0.95] tracking-[-0.02em] text-ink-900 text-balance sm:text-[5rem] lg:text-[6.5rem] xl:text-[7.5rem]">
            <span className="text-brand-shine">EM&apos;s</span>{' '}
            <span className="text-chrome">CAR DEALS</span>
            <span className="mt-4 block font-sans text-base font-bold uppercase tracking-[0.42em] text-ink-500 sm:text-lg">
              — {SITE.city} —
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-[1.55] text-ink-700 sm:text-xl">
            <span className="font-semibold text-ink-900">
              {SITE.tagline}.
            </span>{' '}
            Quality pre-owned and brand new vehicles — hand-picked,
            inspected, and delivered with the trust your family deserves.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            <a href="#inventory" className="btn-primary text-base">
              View Inventory
              <ArrowIcon />
            </a>
            <a
              href={buildWhatsAppLink(GENERAL_INQUIRY_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base"
            >
              <WhatsAppIcon /> WhatsApp Us
            </a>
          </div>

          {/* Phone callout */}
          <a
            href={`tel:${SITE.phoneIntl}`}
            className="mt-10 inline-flex items-center gap-4 rounded-full border border-ink-200 bg-paper-0/95 px-5 py-3 text-left shadow-card backdrop-blur transition hover:-translate-y-0.5 hover:border-brand-500 hover:shadow-card-hover"
          >
            <span className="grid h-11 w-11 flex-none place-items-center rounded-full bg-red-gradient text-white shadow-brand-sm">
              <PhoneIconLg />
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-500">
                Call the showroom
              </span>
              <span className="font-display text-2xl font-bold text-ink-900">
                {SITE.phoneDisplay}
              </span>
            </span>
          </a>

          {/* Editorial stats */}
          <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-4 border-t border-ink-200 pt-8 sm:gap-8">
            <Stat value="500+" label="Cars sold" />
            <Stat value="12+" label="Years in Takoradi" />
            <Stat value="100%" label="Inspected" />
          </dl>
        </div>

        {/* Floating brand stamps — overlay the moving car gallery */}
        <div className="lg:col-span-5 animate-fade-up [animation-delay:140ms]">
          <div className="relative mx-auto max-w-sm lg:max-w-none">
            {/* Official Dealer stamp — top */}
            <div className="ml-auto flex w-fit flex-col items-center gap-3 rounded-2xl border border-ink-100 bg-paper-0/95 p-5 shadow-card-hover backdrop-blur lg:translate-x-4">
              <div className="relative h-32 w-32 overflow-hidden rounded-xl bg-onyx-900 ring-1 ring-inset ring-white/10 shadow-brand-sm">
                <Image
                  src="/logo.png"
                  alt={`${SITE.name} logo`}
                  fill
                  sizes="160px"
                  priority
                  className="object-contain p-1"
                />
              </div>
              <div className="text-center">
                <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-500">
                  Official Dealer
                </p>
                <p className="mt-1 text-xs font-semibold text-ink-700">
                  {SITE.city}, {SITE.country}
                </p>
              </div>
            </div>

            {/* Opening hours card — bottom, offset */}
            <div className="mt-6 flex w-fit flex-col gap-1 rounded-2xl border border-ink-100 bg-paper-0/95 p-5 shadow-card-hover backdrop-blur lg:-translate-x-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-brand-500">
                Open today
              </span>
              <span className="font-display text-xl font-bold text-ink-900">
                8 AM – 7 PM
              </span>
              <span className="text-xs font-medium text-ink-600">
                Market Circle, Takoradi
              </span>
            </div>

            {/* Inspection badge — small floater, far right */}
            <div className="mt-6 ml-auto flex w-fit items-center gap-3 rounded-full border border-ink-100 bg-paper-0/95 px-4 py-2.5 shadow-card backdrop-blur">
              <span className="grid h-7 w-7 flex-none place-items-center rounded-full bg-red-gradient text-white shadow-brand-sm">
                <CheckIcon />
              </span>
              <span className="flex flex-col leading-tight">
                <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-ink-500">
                  Every vehicle
                </span>
                <span className="text-sm font-bold text-ink-900">
                  120-point inspected
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <dt className="font-display text-4xl font-extrabold leading-none text-ink-900 sm:text-5xl">
        {value}
      </dt>
      <dd className="mt-2 text-[11px] font-bold uppercase tracking-[0.18em] text-ink-500">
        {label}
      </dd>
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M3 10a1 1 0 0 1 1-1h10.586L11.293 5.707a1 1 0 1 1 1.414-1.414l5 5a1 1 0 0 1 0 1.414l-5 5a1 1 0 0 1-1.414-1.414L14.586 11H4a1 1 0 0 1-1-1Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
      <path d="M19.05 4.91A10 10 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91a9.9 9.9 0 0 0 1.32 4.95L2 22l5.29-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.89-7.01ZM12.04 20.15h-.01a8.21 8.21 0 0 1-4.19-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.21 8.21 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.23 8.24Zm4.51-6.17c-.25-.12-1.46-.72-1.69-.8-.23-.08-.39-.12-.55.12-.16.25-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.04-.38-1.99-1.22-.74-.66-1.23-1.46-1.38-1.71-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.55-1.32-.75-1.81-.2-.48-.4-.41-.55-.42-.14-.01-.31-.01-.47-.01a.9.9 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.02 2.56.12.16 1.76 2.69 4.27 3.77.6.26 1.06.41 1.43.53.6.19 1.14.16 1.57.1.48-.07 1.46-.6 1.66-1.18.2-.58.2-1.07.14-1.18-.06-.11-.23-.18-.48-.31Z" />
    </svg>
  );
}

function PhoneIconLg() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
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

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
      <path
        fillRule="evenodd"
        d="M16.704 5.29a1 1 0 0 1 .006 1.414l-7.07 7.13a1 1 0 0 1-1.42.006L3.29 8.91a1 1 0 1 1 1.42-1.408l3.225 3.252 6.36-6.41a1 1 0 0 1 1.41-.054Z"
        clipRule="evenodd"
      />
    </svg>
  );
}
