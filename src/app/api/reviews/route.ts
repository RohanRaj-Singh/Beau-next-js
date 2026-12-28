import { createProductReview, WooApiError } from '@/lib/woo';

export const maxDuration = 60;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function cleanText(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid review request.' }, { status: 400 });
  }

  const raw = body && typeof body === 'object' ? (body as Record<string, unknown>) : {};
  const productId = Number(raw.productId);
  const rating = Number(raw.rating);
  const name = cleanText(raw.name, 80);
  const email = cleanText(raw.email, 160).toLowerCase();
  const content = cleanText(raw.content, 2000);

  if (!Number.isInteger(productId) || productId <= 0) {
    return Response.json({ error: 'Invalid product.' }, { status: 400 });
  }
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return Response.json({ error: 'Please choose a rating from 1 to 5 stars.' }, { status: 400 });
  }
  if (name.length < 2) {
    return Response.json({ error: 'Please add your name.' }, { status: 400 });
  }
  if (!EMAIL_PATTERN.test(email)) {
    return Response.json({ error: 'Please add a valid email address.' }, { status: 400 });
  }
  if (content.length < 5) {
    return Response.json(
      { error: 'Please write a little more about your experience.' },
      { status: 400 },
    );
  }

  try {
    await createProductReview({ productId, rating, name, email, content });
    return Response.json({ ok: true }, { status: 201 });
  } catch (error) {
    if (error instanceof WooApiError) {
      console.error(`[reviews] WooCommerce error (${error.code}): ${error.message}`);
      if (error.status === 400 || error.status === 404 || error.status === 409) {
        return Response.json(
          {
            error: 'We could not accept this review. Please check your details and try again.',
          },
          { status: 400 },
        );
      }
      return Response.json(
        { error: 'Reviews are briefly unavailable. Please try again shortly.', code: error.code },
        { status: 502 },
      );
    }
    console.error('[reviews] Unexpected error', error);
    return Response.json(
      { error: 'Reviews are briefly unavailable. Please try again shortly.', code: 'UNKNOWN' },
      { status: 502 },
    );
  }
}
