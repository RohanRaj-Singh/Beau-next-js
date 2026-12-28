import { getOrderByEmail } from '@/lib/woo';

export const maxDuration = 60;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid request.' }, { status: 400 });
  }

  const raw = body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  const orderNumber = String(raw.order ?? '')
    .trim()
    .replace(/^#/, '');
  const orderId = Number(orderNumber);
  const email = typeof raw.email === 'string' ? raw.email.trim().toLowerCase() : '';

  if (!Number.isInteger(orderId) || orderId <= 0) {
    return Response.json({ error: 'Please enter a valid order number.' }, { status: 400 });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return Response.json({ error: 'Please enter the email used at checkout.' }, { status: 400 });
  }

  try {
    const order = await getOrderByEmail(orderId, email);
    if (!order) {
      return Response.json(
        { error: 'We could not find an order with that number and email. Please check and try again.' },
        { status: 404 },
      );
    }
    return Response.json({ order });
  } catch (error) {
    console.error(
      '[orders] lookup failed',
      error instanceof Error ? error.message : 'unknown error',
    );
    return Response.json(
      { error: 'Order lookup is briefly unavailable. Please try again in a moment.' },
      { status: 502 },
    );
  }
}
