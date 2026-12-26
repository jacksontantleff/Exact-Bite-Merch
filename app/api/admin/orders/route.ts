import { adminOrder, listOrders } from "../../../../server/orders";
import { json, requireAdmin } from "../../../../server/http";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  const orders = await listOrders();
  return json({ orders: orders.map(adminOrder) });
}
