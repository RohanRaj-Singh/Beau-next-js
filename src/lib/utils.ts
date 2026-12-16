export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function formatPrice(amount: number, currency = 'PKR'): string {
  const symbol = currency === 'PKR' ? 'Rs' : currency;
  return `${symbol} ${amount.toLocaleString('en-PK')}`;
}

export function discountPercent(price: number, regularPrice: number): number {
  if (!regularPrice || regularPrice <= price) return 0;
  return Math.round((1 - price / regularPrice) * 100);
}

export function stripHtml(html: string): string {
  return html
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&#8211;/g, '–')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
