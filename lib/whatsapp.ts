import { SITE } from './site';

/**
 * Build a `wa.me` deep link with a pre-filled message.
 * Works on mobile (opens app) and desktop (opens WhatsApp Web).
 */
export function buildWhatsAppLink(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE.whatsappNumber}?text=${encoded}`;
}

export function inquiryMessage(carName: string): string {
  return `Hello EM's CAR DEALS, I am interested in the ${carName}. Is it still available?`;
}

export const GENERAL_INQUIRY_MESSAGE = `Hello EM's CAR DEALS, I would like to know more about your current inventory in Takoradi.`;
