import {
  attachSession,
  createPendingOrder,
  priceCheckoutLines,
  type CheckoutLineInput,
} from "../../../server/orders";
import { json, publicOrigin, readJson, stripeConfigured } from "../../../server/http";
import { getStripe, randomLetters } from "../../../server/stripe";

export const runtime = "nodejs";

const PAUSED = "Checkout is paused until Stripe is connected";

export async function GET() {
  return json({
    mode: stripeConfigured() ? "stripe" : "paused",
    freeShippingCents: 12500,
    shippingCents: 800,
  });
}

export async function POST(request: Request) {
  if (!stripeConfigured()) {
    return json({ error: PAUSED }, 503);
  }

  try {
    const body = (await readJson(request)) as Record<string, unknown>;
    const priced = await priceCheckoutLines((body.lines ?? []) as CheckoutLineInput[]);
    const origin = publicOrigin(request);

    const stripe = getStripe();
    if (!stripe) return json({ error: PAUSED }, 503);

    const order = await createPendingOrder({
      lines: priced.lines,
      totals: priced.totals,
      paymentStatus: "pending",
    });

    const discounts = [];
    if (priced.totals.discountCents > 0) {
      const coupon = await stripe.coupons.create({
        amount_off: priced.totals.discountCents,
        currency: "usd",
        duration: "once",
        name: "Full-look savings",
      });
      discounts.push({ coupon: coupon.id });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: `${origin}/order/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/?bag=1`,
      customer_creation: "if_required",
      phone_number_collection: { enabled: true },
      billing_address_collection: "auto",
      shipping_address_collection: { allowed_countries: ["US", "CA"] },
      allow_promotion_codes: true,
      integration_identifier: `exactbite_${randomLetters(8)}`,
      metadata: { order_id: order.id, order_number: order.order_number },
      line_items: priced.lines.map((line) => ({
        quantity: line.qty,
        price_data: {
          currency: "usd",
          unit_amount: line.unitPriceCents,
          product_data: {
            name: `${line.name} · ${line.colorName} · ${line.size}`,
            metadata: { sku: line.sku },
          },
        },
      })),
      shipping_options: [
        {
          shipping_rate_data: {
            type: "fixed_amount",
            fixed_amount: { amount: priced.totals.shippingCents, currency: "usd" },
            display_name: priced.totals.shippingCents === 0 ? "Free shipping" : "Standard shipping",
            delivery_estimate: {
              minimum: { unit: "business_day", value: 3 },
              maximum: { unit: "business_day", value: 5 },
            },
          },
        },
      ],
      ...(discounts.length ? { discounts } : {}),
    });

    if (!session.url) throw new Error("Stripe did not return a checkout URL.");
    await attachSession(order.id, session.id);
    return json({ mode: "stripe", url: session.url });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Checkout failed.";
    return json({ error: message }, 400);
  }
}
