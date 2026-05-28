import { SITE } from '@/lib/site';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  size?: number;
}

/**
 * Compact wordmark badge — renders crisply at any size without depending
 * on an image file. The dark badge keeps the brand identity consistent
 * with the source logo (which always sits on black).
 */
export function Logo({
  className = '',
  showWordmark = true,
  size = 48,
}: LogoProps) {
  return (
    <a
      href="#top"
      aria-label={`${SITE.name} home`}
      className={`group inline-flex items-center gap-3 ${className}`}
    >
      <LogoBadge size={size} />

      {showWordmark && (
        <span className="flex flex-col leading-tight">
          <span className="font-display text-base font-bold tracking-wide">
            <span className="text-brand-shine">EM&apos;s</span>{' '}
            <span className="text-chrome">CAR DEALS</span>
          </span>
          <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-500">
            {SITE.city} · {SITE.country}
          </span>
        </span>
      )}
    </a>
  );
}

interface LogoBadgeProps {
  size?: number;
  className?: string;
}

export function LogoBadge({ size = 48, className = '' }: LogoBadgeProps) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className={`relative flex flex-none items-center justify-center overflow-hidden rounded-xl bg-onyx-900 ring-1 ring-inset ring-brand-500/40 shadow-brand-sm ${className}`}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/[0.10] to-transparent"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-2 -right-2 h-2/3 w-2/3 rounded-full bg-brand-500/35 blur-xl"
      />

      <span className="relative flex flex-col items-center leading-none">
        <span
          className="font-display font-extrabold text-brand-shine"
          style={{
            fontSize: size * 0.38,
            letterSpacing: '-0.04em',
            lineHeight: 1,
          }}
        >
          EM&apos;s
        </span>
        <span
          className="font-sans font-bold uppercase text-chrome-on-dark"
          style={{
            fontSize: size * 0.13,
            letterSpacing: '0.08em',
            lineHeight: 1,
            marginTop: size * 0.06,
          }}
        >
          CAR DEALS
        </span>
      </span>
    </span>
  );
}
