import { getOrderByNumber, publicOrder } from "../../../../server/orders";
import { json, readJson } from "../../../../server/http";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const body = (await readJson(request)) as { orderNumber?: unknown; email?: unknown };
    const orderNumber = String(body.orderNumber ?? "").trim().toUpperCase();
    const email = String(body.email ?? "").trim().toLowerCase();
    if (!orderNumber || !email) return json({ error: "Enter the order number and email." }, 400);
    const order = await getOrderByNumber(orderNumber);
    if (!order || (order.customer_email ?? "").toLowerCase() !== email || order.payment_status !== "paid") {
      return json({ error: "No paid order matches that number and email." }, 404);
    }
    return json({ order: publicOrder(order) });
  } catch {
    return json({ error: "Could not look up that order." }, 400);
  }
}
