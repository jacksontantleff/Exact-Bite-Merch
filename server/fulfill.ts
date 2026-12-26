import { sql } from "./db";
import { printfulReady, printfulFetch, type PrintfulOrder } from "./printful";
import { asItems, asShipping, autoConfirmEnabled, getOrderById, stripeSessionPaid, type OrderRow } from "./orders";

const RETRYABLE = ["pending", "pending_provider_key", "failed", "submitting"];

export async function fulfillOrder(orderId: string, options: { retry?: boolean } = {}) {
  const order = await getOrderById(orderId);
  if (!order) throw new Error("Order not found.");
  if (order.payment_status !== "paid") return order;
  if (!(await stripeSessionPaid(order))) return order;
  if (order.fulfillment_order_id && !options.retry && order.fulfillment_status !== "failed") return order;

  if (!printfulReady()) {
    await sql(
      `update orders set fulfillment_provider = 'printful', fulfillment_status = 'pending_provider_key',
        fulfillment_error = null, updated_at = now() where id = $1`,
      [order.id],
    );
    return (await getOrderById(order.id)) ?? order;
  }

  const claimed = await sql<OrderRow>(
    `update orders set fulfillment_status = 'submitting', fulfillment_error = null, updated_at = now()
     where id = $1 and (
       fulfillment_status in ('pending', 'pending_provider_key', 'failed', 'submitting')
       or ($2 and fulfillment_status in ('draft', 'submitted'))
     )
     returning *`,
    [order.id, Boolean(options.retry)],
  );
  if (!claimed[0] && !options.retry) return (await getOrderById(order.id)) ?? order;

  try {
    const existing = await findPrintfulOrder(order.order_number);
    if (existing) {
      await savePrintfulOrder(order.id, existing, await autoConfirmEnabled());
      return (await getOrderById(order.id)) ?? order;
    }

    const items = asItems(order.items_json);
    const shipping = asShipping(order.shipping_json);
    if (!shipping?.line1 || !shipping.city || !shipping.postalCode || !shipping.country) {
      throw new Error("Shipping address is incomplete.");
    }

    const printfulItems = [];
    for (const line of items) {
      const rows = await sql<{ fulfillment_variant_id: string | null; sku: string }>(
        "select fulfillment_variant_id, sku from variants where sku = $1",
        [line.sku],
      );
      const syncId = rows[0]?.fulfillment_variant_id?.trim();
      if (!syncId) throw new Error(`Map a Printful Sync Variant ID for ${line.sku} before fulfillment.`);
      printfulItems.push({ sync_variant_id: Number(syncId), quantity: line.qty });
    }

    const confirm = await autoConfirmEnabled();
    const created = await printfulFetch<PrintfulOrder>(`/orders${confirm ? "?confirm=true" : ""}`, {
      method: "POST",
      body: JSON.stringify({
        external_id: order.order_number,
        recipient: {
          name: shipping.name || order.customer_name || "Customer",
          address1: shipping.line1,
          address2: shipping.line2 || undefined,
          city: shipping.city,
          state_code: shipping.state,
          country_code: shipping.country,
          zip: shipping.postalCode,
          email: order.customer_email,
          phone: order.customer_phone,
        },
        items: printfulItems,
      }),
    });
    await savePrintfulOrder(order.id, created, confirm);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Printful fulfillment failed.";
    await sql(
      `update orders set fulfillment_provider = 'printful', fulfillment_status = 'failed',
        fulfillment_error = $2, updated_at = now() where id = $1`,
      [order.id, message.slice(0, 500)],
    );
  }
  return (await getOrderById(order.id)) ?? order;
}

async function findPrintfulOrder(orderNumber: string) {
  try {
    return await printfulFetch<PrintfulOrder>(`/orders/@${encodeURIComponent(orderNumber)}`);
  } catch {
    return null;
  }
}

async function savePrintfulOrder(orderId: string, created: PrintfulOrder, confirm: boolean) {
  const status = created.status === "draft" || !confirm ? "draft" : "submitted";
  const shipment = created.shipments?.[0];
  await sql(
    `update orders set
      fulfillment_provider = 'printful',
      fulfillment_order_id = $2,
      fulfillment_status = $3,
      fulfillment_error = null,
      carrier = coalesce($4, carrier),
      tracking_number = coalesce($5, tracking_number),
      tracking_url = coalesce($6, tracking_url),
      updated_at = now()
     where id = $1`,
    [
      orderId,
      String(created.id),
      created.status === "fulfilled" ? "shipped" : status,
      shipment?.carrier ?? null,
      shipment?.tracking_number != null ? String(shipment.tracking_number) : null,
      shipment?.tracking_url?.trim() || null,
    ],
  );
}

function safeTrackingUrl(value: string | undefined) {
  const trackingUrl = value?.trim() ?? "";
  return trackingUrl.startsWith("https://") ? trackingUrl : null;
}

export async function applyPrintfulEvent(event: {
  type?: string;
  data?: {
    order?: { id?: number; external_id?: string | null };
  };
}) {
  const type = event.type ?? "";
  if (!["package_shipped", "order_failed", "order_canceled"].includes(type)) return;
  if (!printfulReady()) return;

  const externalId = event.data?.order?.external_id ?? "";
  const printfulId = event.data?.order?.id != null ? String(event.data.order.id) : "";
  const rows = await sql<OrderRow>(
    `select * from orders
     where ($1 <> '' and order_number = $1)
        or ($2 <> '' and fulfillment_order_id = $2)
     limit 1`,
    [externalId, printfulId],
  );
  const order = rows[0];
  if (!order) return;

  const remote = order.fulfillment_order_id
    ? await printfulFetch<PrintfulOrder>(`/orders/${order.fulfillment_order_id}`)
    : await printfulFetch<PrintfulOrder>(`/orders/@${encodeURIComponent(order.order_number)}`);
  if (remote.external_id !== order.order_number) return;
  if (order.fulfillment_order_id && String(remote.id) !== order.fulfillment_order_id) return;
  if (printfulId && String(remote.id) !== printfulId) return;

  if (type === "package_shipped") {
    const shipment = remote.shipments?.find((item) => item.tracking_number != null || item.tracking_url);
    if (!shipment && remote.status !== "fulfilled" && remote.status !== "partial") return;
    await sql(
      `update orders set fulfillment_status = 'shipped', carrier = $2, tracking_number = $3,
        tracking_url = $4, fulfillment_error = null, fulfillment_order_id = coalesce(fulfillment_order_id, $5),
        updated_at = now() where id = $1`,
      [
        order.id,
        shipment?.carrier ?? null,
        shipment?.tracking_number != null ? String(shipment.tracking_number) : null,
        safeTrackingUrl(shipment?.tracking_url),
        String(remote.id),
      ],
    );
    return;
  }

  if (type === "order_failed" && remote.status !== "failed") return;
  if (type === "order_canceled" && remote.status !== "canceled") return;

  const reason = type === "order_canceled" ? "Printful canceled the order." : "Printful could not fulfill the order.";
  await sql(
    `update orders set fulfillment_status = 'failed', fulfillment_error = $2,
      fulfillment_order_id = coalesce(fulfillment_order_id, $3), updated_at = now() where id = $1`,
    [order.id, reason, String(remote.id)],
  );
}
