import Image from 'next/image';
import { SITE } from '@/lib/site';

const PROMISES = [
  {
    title: 'Inspected by certified technicians',
    body: 'Every vehicle undergoes a 120-point inspection before it touches our lot.',
  },
  {
    title: 'Transparent pricing, no surprises',
    body: 'Documentation, registration and roadworthy fees clearly itemised upfront.',
  },
  {
    title: 'Flexible financing & trade-in',
    body: 'We partner with leading Ghanaian banks to make ownership accessible.',
  },
  {
    title: 'Aftercare you can trust',
    body: '6-month engine & transmission warranty included on every sale.',
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-cream-50 py-24 sm:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-grid-ink opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]"
      />
      <div className="container-em relative grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-ink-100 shadow-card">
            <Image
              src="https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1400&q=80"
              alt="Showroom of luxury cars at EM's Car Deals"
              fill
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-center gap-4 rounded-2xl border border-ink-100 bg-paper-0/95 p-4 shadow-card backdrop-blur">
              <div className="grid h-12 w-12 flex-none place-items-center rounded-xl bg-red-gradient font-display text-lg font-extrabold text-white shadow-brand-sm">
                12+
              </div>
              <div className="text-sm">
                <p className="font-bold text-ink-900">
                  Years serving {SITE.city}
                </p>
                <p className="text-ink-600">
                  From Market Circle to Anaji & beyond.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <p className="eyebrow">About {SITE.name}</p>
          <h2 id="about-heading" className="mt-4 section-title text-balance">
            Takoradi&apos;s most trusted name in{' '}
            <span className="text-brand-shine">quality vehicles</span>
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-[1.55] text-ink-700">
            Founded right here in {SITE.city}, EM&apos;s CAR DEALS has been
            connecting Ghanaian families and businesses with the cars they
            deserve for over a decade. We deal in all kinds of cars — from
            economical daily drivers to executive luxury — and we treat every
            customer like family.
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-[1.55] text-ink-700">
            Our reputation is built on three things: vehicles that perform,
            paperwork that&apos;s spotless, and people who pick up the phone
            when you call.
          </p>

          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {PROMISES.map((p) => (
              <li
                key={p.title}
                className="card-surface p-5 transition-all hover:-translate-y-0.5 hover:border-brand-500/40 hover:shadow-card-hover"
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-9 w-9 flex-none place-items-center rounded-lg bg-brand-500/10 text-brand-500 ring-1 ring-inset ring-brand-500/30">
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
                    <h3 className="font-display text-lg font-bold text-ink-900">
                      {p.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-600">
                      {p.body}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
