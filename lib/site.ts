/**
 * Single source of truth for EM's CAR DEALS business details.
 * Update once here and the entire site reflects the change.
 */
export const SITE = {
  name: "EM's CAR DEALS",
  shortName: "EM's",
  tagline: 'Deals in all kinds of cars',
  city: 'Takoradi',
  region: 'Western Region',
  country: 'Ghana',
  address: 'Market Circle, Takoradi, Western Region, Ghana',
  phoneLocal: '0545100563',
  phoneDisplay: '054 510 0563',
  phoneIntl: '+233545100563',
  whatsappNumber: '233545100563',
  email: 'sales@emcardeals.com',
  hours: 'Mon – Sat · 8:00 AM – 7:00 PM',
  url: 'https://emcardeals.com',
  social: {
    facebook: 'https://facebook.com/emcardeals',
    instagram: 'https://instagram.com/emcardeals',
  },
} as const;

export type SiteConfig = typeof SITE;
