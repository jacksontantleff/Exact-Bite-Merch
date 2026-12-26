import { getOrderById, getOrderBySession, markOrderPaid, type ShippingAddress } from "../../../../server/orders";
import { getStripe } from "../../../../server/stripe";
import { sql } from "../../../../server/db";

export const runtime = "nodejs";

function shippingFromSession(session: {
  shipping_details?: { name?: string | null; address?: { line1?: string | null; line2?: string | null; city?: string | null; state?: string | null; postal_code?: string | null; country?: string | null } | null } | null;
  collected_information?: { shipping_details?: { name?: string | null; address?: { line1?: string | null; line2?: string | null; city?: string | null; state?: string | null; postal_code?: string | null; country?: string | null } | null } | null } | null;
}): ShippingAddress | null {
  const details = session.collected_information?.shipping_details ?? session.shipping_details;
  const address = details?.address;
  if (!address?.line1 || !address.city || !address.postal_code || !address.country) return null;
  return {
    name: details?.name || "Customer",
    line1: address.line1,
    line2: address.line2 || undefined,
    city: address.city,
    state: address.state || "",
    postalCode: address.postal_code,
    country: address.country,
  };
}

export async function POST(request: Request) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "";
  if (!stripe || !secret) {
    return Response.json({ error: "Stripe webhook is not configured." }, { status: 503 });
  }
  const signature = request.headers.get("stripe-signature");
  if (!signature) return Response.json({ error: "Missing signature." }, { status: 400 });
  const raw = await request.text();
  let event;
  try {
    event = stripe.webhooks.constructEvent(raw, signature, secret);
  } catch {
    return Response.json({ error: "Invalid signature." }, { status: 400 });
  }

  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object;
    if (session.status === "complete" && session.payment_status === "paid") {
      const order =
        (session.metadata?.order_id ? await getOrderById(session.metadata.order_id) : null) ??
        (await getOrderBySession(session.id));
      if (order && order.payment_status !== "paid") {
        const shipping = shippingFromSession(session);
        await markOrderPaid(order, {
          email: session.customer_details?.email ?? session.customer_email,
          name: shipping?.name ?? session.customer_details?.name,
          phone: session.customer_details?.phone,
          shipping,
          paymentIntent: typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id,
        });
      } else if (order && order.payment_status === "paid" && order.fulfillment_status === "pending") {
        await markOrderPaid(order, {});
      }
    }
  }

  if (event.type === "checkout.session.async_payment_failed") {
    const session = event.data.object;
    await sql(
      "update orders set payment_status = 'failed', updated_at = now() where stripe_session_id = $1 and payment_status <> 'paid'",
      [session.id],
    );
  }

  return Response.json({ received: true });
}
