import { listOrders } from "../../../../../server/orders";
import { requireAdmin } from "../../../../../server/http";

export const runtime = "nodejs";

function csvCell(value: unknown) {
  const text = String(value ?? "");
  return `"${text.replaceAll('"', '""')}"`;
}

export async function GET(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  const orders = await listOrders();
  const header = [
    "order_number",
    "created_at",
    "email",
    "name",
    "payment_status",
    "fulfillment_status",
    "fulfillment_order_id",
    "total_cents",
    "tracking_number",
  ];
  const rows = orders.map((order) =>
    [
      order.order_number,
      order.created_at,
      order.customer_email,
      order.customer_name,
      order.payment_status,
      order.fulfillment_status,
      order.fulfillment_order_id,
      order.total_cents,
      order.tracking_number,
    ]
      .map(csvCell)
      .join(","),
  );
  return new Response([header.join(","), ...rows].join("\n"), {
    headers: {
      "content-type": "text/csv; charset=utf-8",
      "content-disposition": "attachment; filename=exact-bite-orders.csv",
      "cache-control": "no-store",
    },
  });
}
