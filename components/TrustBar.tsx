const BRANDS = [
  'Toyota',
  'Honda',
  'Mercedes-Benz',
  'Hyundai',
  'Kia',
  'Lexus',
  'Nissan',
  'Ford',
];

export function TrustBar() {
  return (
    <section
      aria-label="Brands we deal in"
      className="border-y border-ink-200 bg-paper-50"
    >
      <div className="container-em flex flex-col items-center gap-6 py-10 sm:flex-row sm:justify-between">
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-ink-500">
          Authorised dealer for
        </p>
        <ul className="flex flex-wrap items-center justify-center gap-x-9 gap-y-3 sm:gap-x-12">
          {BRANDS.map((brand) => (
            <li
              key={brand}
              className="font-display text-lg font-bold tracking-tight text-ink-700 transition-colors hover:text-brand-500 sm:text-xl"
            >
              {brand}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
