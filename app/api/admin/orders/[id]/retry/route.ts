import { fulfillOrder } from "../../../../../../server/fulfill";
import { adminOrder, getOrderById, stripeSessionPaid } from "../../../../../../server/orders";
import { json, requireAdmin } from "../../../../../../server/http";

export const runtime = "nodejs";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  const { id } = await context.params;
  const order = await getOrderById(id);
  if (!order) return json({ error: "Order not found." }, 404);
  if (order.payment_status !== "paid" || !(await stripeSessionPaid(order))) {
    return json({ error: "Only orders with a verified paid Stripe Checkout Session can be fulfilled." }, 400);
  }
  const updated = await fulfillOrder(order.id, { retry: true });
  return json({ order: adminOrder(updated) });
}
