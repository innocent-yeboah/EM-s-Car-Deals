'use client';

import { useEffect, useState } from 'react';
import { Logo } from './Logo';
import { SITE } from '@/lib/site';

const LINKS = [
  { href: '#inventory', label: 'Inventory' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-ink-200 bg-paper-0/95 shadow-nav backdrop-blur-md'
          : 'border-b border-transparent bg-paper-0/80 backdrop-blur'
      }`}
    >
      <nav
        aria-label="Primary"
        className="container-em flex h-20 items-center justify-between"
      >
        <Logo />

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-semibold text-ink-700 transition-colors hover:text-brand-500"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${SITE.phoneIntl}`}
            className="hidden items-center gap-2 rounded-full border border-ink-200 bg-paper-0 px-4 py-2 text-sm font-bold text-ink-900 transition hover:border-brand-500 hover:text-brand-500 lg:inline-flex"
          >
            <PhoneIcon />
            {SITE.phoneDisplay}
          </a>
          <a href="#inventory" className="btn-primary hidden sm:inline-flex">
            View Inventory
          </a>

          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-10 w-10 place-items-center rounded-lg border border-ink-200 bg-paper-0 text-ink-900 md:hidden"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Menu</span>
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              {open ? (
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-ink-200 bg-paper-0 shadow-card">
          <ul className="container-em flex flex-col gap-1 py-4">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-semibold text-ink-900 hover:bg-paper-100 hover:text-brand-500"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="mt-2 flex flex-col gap-2 px-3">
              <a href={`tel:${SITE.phoneIntl}`} className="btn-outline w-full">
                <PhoneIcon /> Call {SITE.phoneDisplay}
              </a>
              <a href="#inventory" className="btn-primary w-full">
                View Inventory
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-4 w-4"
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
