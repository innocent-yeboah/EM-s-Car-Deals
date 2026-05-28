'use client';

import { useEffect, useState } from 'react';
import { SITE } from '@/lib/site';
import { buildWhatsAppLink, GENERAL_INQUIRY_MESSAGE } from '@/lib/whatsapp';

export function WhatsAppFloat() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <a
      href={buildWhatsAppLink(GENERAL_INQUIRY_MESSAGE)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${SITE.name} on WhatsApp`}
      className={`fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-whatsapp px-4 py-3 text-white shadow-[0_20px_50px_-15px_rgba(37,211,102,0.7)] transition-all duration-300 hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-whatsapp focus:ring-offset-2 focus:ring-offset-paper-0 sm:bottom-7 sm:right-7 ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
      }`}
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inset-0 rounded-full bg-white/30 animate-pulse-ring" />
        <svg viewBox="0 0 24 24" className="relative h-6 w-6" fill="currentColor" aria-hidden>
          <path d="M19.05 4.91A10 10 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91a9.9 9.9 0 0 0 1.32 4.95L2 22l5.29-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.89-7.01Z" />
        </svg>
      </span>
      <span className="hidden text-sm font-semibold sm:inline">
        Chat with us
      </span>
    </a>
  );
}
