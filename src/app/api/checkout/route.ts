import { validateCheckoutPayload } from '@/lib/checkout';
import { createWooOrder, WooApiError } from '@/lib/woo';

export const maxDuration = 60;

const UNAVAILABLE_MESSAGE =
  'Checkout is briefly unavailable. Please try again in a moment, or message us on WhatsApp.';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: 'Invalid checkout request.' }, { status: 400 });
  }

  const parsed = validateCheckoutPayload(body);
  if (!parsed.ok) {
    return Response.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const order = await createWooOrder(parsed.value);
    return Response.json({ order }, { status: 201 });
  } catch (error) {
    if (error instanceof WooApiError) {
      if (error.code === 'WOO_VALIDATION') {
        return Response.json({ error: error.message }, { status: 422 });
      }
      console.error(`[checkout] WooCommerce error (${error.code}): ${error.message}`);
      return Response.json({ error: UNAVAILABLE_MESSAGE, code: error.code }, { status: 502 });
    }
    console.error('[checkout] Unexpected error', error);
    return Response.json({ error: UNAVAILABLE_MESSAGE }, { status: 500 });
  }
}
