import Image from 'next/image';
import {
  carDisplayName,
  formatGhs,
  formatMileage,
  type Car,
} from '@/lib/cars';
import { buildWhatsAppLink, inquiryMessage } from '@/lib/whatsapp';

interface CarCardProps {
  car: Car;
}

export function CarCard({ car }: CarCardProps) {
  const name = carDisplayName(car);
  const waLink = buildWhatsAppLink(inquiryMessage(name));

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink-100 bg-paper-0 shadow-card transition-all duration-300 hover:-translate-y-1 hover:border-ink-200 hover:shadow-card-hover">
      <div className="relative aspect-[16/10] overflow-hidden bg-paper-200">
        <Image
          src={car.image}
          alt={`${name} in ${car.color}`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />
        <span className="absolute left-4 top-4 chip">{car.condition}</span>
        {car.featured && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-red-gradient px-3 py-1 text-xs font-bold text-white shadow-brand-sm">
            <StarIcon /> Featured
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-5 p-6">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-ink-500">
            {car.make}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-ink-900">
            {car.model}
            <span className="ml-2 font-medium text-ink-500">· {car.year}</span>
          </h3>
        </div>

        <dl className="grid grid-cols-3 gap-2 text-sm">
          <Spec label="Mileage" value={formatMileage(car.mileage)} />
          <Spec label="Trans." value={car.transmission} />
          <Spec label="Fuel" value={car.fuel} />
        </dl>

        <ul className="space-y-1.5 text-sm text-ink-700">
          {car.highlights.slice(0, 3).map((h) => (
            <li key={h} className="flex items-start gap-2">
              <span
                aria-hidden
                className="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-brand-500"
              />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-ink-100 pt-5">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-ink-500">
              Asking price
            </p>
            <p className="font-display text-2xl font-extrabold text-brand-shine">
              {formatGhs(car.price)}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <a
            href="#contact"
            className="btn-outline flex-1 justify-center text-sm"
            aria-label={`View details for ${name}`}
          >
            View Details
          </a>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp flex-1 justify-center text-sm"
            aria-label={`Inquire on WhatsApp about ${name}`}
          >
            <WhatsAppIcon /> Inquire
          </a>
        </div>
      </div>
    </article>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-ink-100 bg-paper-50 px-3 py-2">
      <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-500">
        {label}
      </dt>
      <dd className="mt-0.5 truncate text-sm font-bold text-ink-900">
        {value}
      </dd>
    </div>
  );
}

function StarIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-3 w-3" fill="currentColor" aria-hidden>
      <path d="M9.05 2.927c.3-.921 1.6-.921 1.9 0l1.7 5.226h5.494c.97 0 1.371 1.24.588 1.81l-4.445 3.23 1.7 5.226c.3.921-.755 1.688-1.539 1.118L10 16.346l-4.448 3.19c-.784.57-1.838-.197-1.539-1.118l1.7-5.226-4.445-3.23c-.783-.57-.382-1.81.588-1.81h5.494l1.7-5.226Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M19.05 4.91A10 10 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91a9.9 9.9 0 0 0 1.32 4.95L2 22l5.29-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.89-7.01ZM12.04 20.15h-.01a8.21 8.21 0 0 1-4.19-1.15l-.3-.18-3.14.82.84-3.06-.2-.31a8.21 8.21 0 0 1-1.26-4.36c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.23 8.24Z" />
    </svg>
  );
}
