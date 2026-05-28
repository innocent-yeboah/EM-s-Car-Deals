'use client';

import { useMemo, useState } from 'react';
import {
  CARS,
  MAKES,
  PRICE_BUCKETS,
  YEARS,
  type Car,
} from '@/lib/cars';
import { CarCard } from './CarCard';

type SortKey = 'recommended' | 'price-asc' | 'price-desc' | 'year-desc';

const SORTS: Array<{ id: SortKey; label: string }> = [
  { id: 'recommended', label: 'Recommended' },
  { id: 'price-asc', label: 'Price · low to high' },
  { id: 'price-desc', label: 'Price · high to low' },
  { id: 'year-desc', label: 'Year · newest first' },
];

export function InventorySection() {
  const [make, setMake] = useState<string>('all');
  const [bucket, setBucket] = useState<string>('any');
  const [year, setYear] = useState<string>('all');
  const [sort, setSort] = useState<SortKey>('recommended');

  const filtered = useMemo<Car[]>(() => {
    const priceRange =
      PRICE_BUCKETS.find((b) => b.id === bucket) ?? PRICE_BUCKETS[0];

    const list = CARS.filter((car) => {
      if (make !== 'all' && car.make !== make) return false;
      if (year !== 'all' && car.year !== Number(year)) return false;
      if (car.price < priceRange.min || car.price > priceRange.max)
        return false;
      return true;
    });

    const sorted = [...list].sort((a, b) => {
      switch (sort) {
        case 'price-asc':
          return a.price - b.price;
        case 'price-desc':
          return b.price - a.price;
        case 'year-desc':
          return b.year - a.year;
        case 'recommended':
        default:
          return Number(b.featured ?? false) - Number(a.featured ?? false);
      }
    });

    return sorted;
  }, [make, bucket, year, sort]);

  const reset = () => {
    setMake('all');
    setBucket('any');
    setYear('all');
    setSort('recommended');
  };

  const activeFilters =
    Number(make !== 'all') + Number(bucket !== 'any') + Number(year !== 'all');

  return (
    <section
      id="inventory"
      aria-labelledby="inventory-heading"
      className="relative bg-paper-50 py-24 sm:py-28"
    >
      <div className="container-em">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Current inventory</p>
            <h2
              id="inventory-heading"
              className="mt-4 section-title text-balance"
            >
              Hand-picked vehicles,{' '}
              <span className="text-brand-shine">ready to drive home</span>
            </h2>
            <p className="mt-5 text-base text-ink-600 sm:text-lg">
              Every car in our lot is inspected by certified technicians.
              Documentation, registration, and delivery handled in-house.
            </p>
          </div>
          <div className="hidden md:block">
            <span className="chip">
              <span className="h-2 w-2 rounded-full bg-brand-500" />
              {CARS.length} vehicles available
            </span>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-10 card-surface p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <FilterSelect
              label="Make"
              value={make}
              onChange={setMake}
              options={[
                { value: 'all', label: 'All makes' },
                ...MAKES.map((m) => ({ value: m, label: m })),
              ]}
            />
            <FilterSelect
              label="Price"
              value={bucket}
              onChange={setBucket}
              options={PRICE_BUCKETS.map((b) => ({
                value: b.id,
                label: b.label,
              }))}
            />
            <FilterSelect
              label="Year"
              value={year}
              onChange={setYear}
              options={[
                { value: 'all', label: 'Any year' },
                ...YEARS.map((y) => ({ value: String(y), label: String(y) })),
              ]}
            />
            <FilterSelect
              label="Sort by"
              value={sort}
              onChange={(v) => setSort(v as SortKey)}
              options={SORTS.map((s) => ({ value: s.id, label: s.label }))}
            />
            <div className="flex items-end">
              <button
                type="button"
                onClick={reset}
                disabled={activeFilters === 0 && sort === 'recommended'}
                className="btn-outline h-[46px] w-full justify-center"
              >
                Reset filters
              </button>
            </div>
          </div>
          <p className="mt-4 text-xs text-ink-500">
            Showing{' '}
            <span className="font-bold text-ink-900">{filtered.length}</span> of{' '}
            {CARS.length} vehicles
            {activeFilters > 0 && (
              <>
                {' '}
                ·{' '}
                <span className="font-semibold text-brand-500">
                  {activeFilters} filter{activeFilters > 1 ? 's' : ''} active
                </span>
              </>
            )}
          </p>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        ) : (
          <div className="mt-10 card-surface p-12 text-center">
            <p className="font-display text-2xl font-bold text-ink-900">
              No vehicles match those filters yet.
            </p>
            <p className="mt-2 text-ink-600">
              Try widening your search or reach out — we receive new stock
              weekly.
            </p>
            <button type="button" onClick={reset} className="btn-primary mt-6">
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

interface FilterSelectProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: Array<{ value: string; label: string }>;
}

function FilterSelect({ label, value, onChange, options }: FilterSelectProps) {
  return (
    <label className="flex flex-col">
      <span className="field-label">{label}</span>
      <div className="relative">
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="field appearance-none pr-10"
        >
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg
          viewBox="0 0 20 20"
          aria-hidden
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.06l3.71-3.83a.75.75 0 1 1 1.08 1.04l-4.24 4.38a.75.75 0 0 1-1.08 0L5.21 8.27a.75.75 0 0 1 .02-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </div>
    </label>
  );
}
