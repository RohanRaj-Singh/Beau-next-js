import { cartSubtotal, type CartLine } from '@/lib/cart';
import { formatPrice } from '@/lib/utils';

/** BEAU order line on WhatsApp (international format, no plus). */
export const WHATSAPP_NUMBER = '923338889944';
export const WHATSAPP_DISPLAY = '+92 333 8889944';

/** Builds a wa.me link with the bag contents pre-filled as an order message. */
export function buildWhatsAppOrderLink(lines: CartLine[], note?: string): string {
  const items = lines
    .map((line) => `• ${line.name} × ${line.quantity} — ${formatPrice(line.price * line.quantity)}`)
    .join('\n');

  const parts = [
    'Hello BEAU! I would like to place an order:',
    '',
    items,
    '',
    `Subtotal: ${formatPrice(cartSubtotal(lines))}`,
  ];

  if (note?.trim()) {
    parts.push('', `Note: ${note.trim()}`);
  }

  parts.push('', 'Sent from the BEAU website.');

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(parts.join('\n'))}`;
}
