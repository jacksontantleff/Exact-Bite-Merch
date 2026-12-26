import { getOrderBySession, markOrderPaid, publicOrder, type ShippingAddress } from "../../../../../server/orders";
import { json } from "../../../../../server/http";
import { getStripe } from "../../../../../server/stripe";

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

export async function GET(_request: Request, context: { params: Promise<{ sessionId: string }> }) {
  const { sessionId } = await context.params;
  if (!sessionId || sessionId.length > 200) return json({ error: "Order not found." }, 404);
  let order = await getOrderBySession(sessionId);
  if (!order) return json({ error: "Order not found." }, 404);

  if (order.payment_status !== "paid" && !sessionId.startsWith("demo_")) {
    const stripe = getStripe();
    if (stripe) {
      const session = await stripe.checkout.sessions.retrieve(sessionId);
      if (session.payment_status === "paid" && session.status === "complete") {
        const shipping = shippingFromSession(session);
        order = await markOrderPaid(order, {
          email: session.customer_details?.email ?? session.customer_email,
          name: shipping?.name ?? session.customer_details?.name,
          phone: session.customer_details?.phone,
          shipping,
          paymentIntent: typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id,
        });
      }
    }
  }

  return json({ order: publicOrder(order) });
}
