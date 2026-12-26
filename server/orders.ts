import { randomUUID } from "node:crypto";
import { findVariant, getSetting } from "./catalog";
import { sql } from "./db";
import { priceLines, type PricedLine } from "./money";
import { getStripe } from "./stripe";

export type ShippingAddress = {
  name: string;
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export type OrderRow = {
  id: string;
  order_number: string;
  stripe_session_id: string | null;
  stripe_payment_intent: string | null;
  customer_email: string | null;
  customer_name: string | null;
  customer_phone: string | null;
  shipping_json: ShippingAddress | string | null;
  items_json: PricedLine[] | string;
  subtotal_cents: number;
  discount_cents: number;
  shipping_cents: number;
  total_cents: number;
  payment_status: string;
  fulfillment_status: string;
  fulfillment_provider: string | null;
  fulfillment_order_id: string | null;
  fulfillment_error: string | null;
  tracking_number: string | null;
  tracking_url: string | null;
  carrier: string | null;
  stock_applied: boolean;
  created_at: string;
};

export type CheckoutLineInput = {
  productId?: unknown;
  colorId?: unknown;
  size?: unknown;
  qty?: unknown;
  lookId?: unknown;
};

function asItems(value: OrderRow["items_json"]): PricedLine[] {
  return typeof value === "string" ? (JSON.parse(value) as PricedLine[]) : value;
}

function asShipping(value: OrderRow["shipping_json"]): ShippingAddress | null {
  if (!value) return null;
  return typeof value === "string" ? (JSON.parse(value) as ShippingAddress) : value;
}

export function publicOrder(order: OrderRow) {
  return {
    orderNumber: order.order_number,
    email: order.customer_email,
    name: order.customer_name,
    paymentStatus: order.payment_status,
    fulfillmentStatus: order.fulfillment_status,
    items: asItems(order.items_json),
    subtotalCents: order.subtotal_cents,
    discountCents: order.discount_cents,
    shippingCents: order.shipping_cents,
    totalCents: order.total_cents,
    carrier: order.carrier,
    trackingNumber: order.tracking_number,
    trackingUrl: order.tracking_url,
    createdAt: order.created_at,
    sessionId: order.stripe_session_id,
  };
}

export function adminOrder(order: OrderRow) {
  return {
    ...publicOrder(order),
    id: order.id,
    phone: order.customer_phone,
    shipping: asShipping(order.shipping_json),
    fulfillmentProvider: order.fulfillment_provider,
    fulfillmentOrderId: order.fulfillment_order_id,
    fulfillmentError: order.fulfillment_error,
    paymentIntent: order.stripe_payment_intent,
  };
}

export async function priceCheckoutLines(input: CheckoutLineInput[]) {
  if (!Array.isArray(input) || input.length === 0) throw new Error("Add a piece before checkout.");
  if (input.length > 20) throw new Error("That bag is too large.");
  const lines: PricedLine[] = [];
  for (const raw of input) {
    const productId = String(raw.productId ?? "");
    const colorId = String(raw.colorId ?? "");
    const size = String(raw.size ?? "");
    const qty = Number(raw.qty ?? 1);
    const lookId = raw.lookId ? String(raw.lookId) : undefined;
    if (!Number.isInteger(qty) || qty < 1 || qty > 10) throw new Error("Quantity must be between 1 and 10.");
    const variant = await findVariant(productId, colorId, size);
    if (!variant) throw new Error("One of those sizes is unavailable.");
    if (variant.stock_qty < qty) throw new Error(`${variant.sku} is sold out in that quantity.`);
    const product = await sql<{ title: string }>("select title from products where id = $1", [productId]);
    lines.push({
      productId,
      colorId,
      size,
      qty,
      lookId,
      sku: variant.sku,
      name: product[0]?.title ?? productId,
      colorName: variant.color_name,
      unitPriceCents: variant.price_cents,
      image: variant.image,
    });
  }
  return { lines, totals: priceLines(lines) };
}

async function nextOrderNumber() {
  const rows = await sql<{ next_number: number }>(
    "update order_counter set next_number = next_number + 1 where id = 1 returning next_number - 1 as next_number",
  );
  return `EB-${rows[0]?.next_number ?? Date.now()}`;
}

export async function createPendingOrder(args: {
  lines: PricedLine[];
  totals: ReturnType<typeof priceLines>;
  sessionId?: string;
  email?: string;
  name?: string;
  phone?: string;
  shipping?: ShippingAddress | null;
  paymentStatus: string;
}) {
  const id = randomUUID();
  const orderNumber = await nextOrderNumber();
  await sql(
    `insert into orders (
      id, order_number, stripe_session_id, customer_email, customer_name, customer_phone,
      shipping_json, items_json, subtotal_cents, discount_cents, shipping_cents, total_cents,
      payment_status, fulfillment_status
    ) values ($1,$2,$3,$4,$5,$6,$7::jsonb,$8::jsonb,$9,$10,$11,$12,$13,'pending')`,
    [
      id,
      orderNumber,
      args.sessionId ?? null,
      args.email ?? null,
      args.name ?? null,
      args.phone ?? null,
      args.shipping ? JSON.stringify(args.shipping) : null,
      JSON.stringify(args.lines),
      args.totals.subtotalCents,
      args.totals.discountCents,
      args.totals.shippingCents,
      args.totals.totalCents,
      args.paymentStatus,
    ],
  );
  const rows = await sql<OrderRow>("select * from orders where id = $1", [id]);
  return rows[0];
}

export async function attachSession(orderId: string, sessionId: string) {
  await sql("update orders set stripe_session_id = $2, updated_at = now() where id = $1", [orderId, sessionId]);
}

export async function getOrderBySession(sessionId: string) {
  const rows = await sql<OrderRow>("select * from orders where stripe_session_id = $1", [sessionId]);
  return rows[0] ?? null;
}

export async function getOrderById(id: string) {
  const rows = await sql<OrderRow>("select * from orders where id = $1", [id]);
  return rows[0] ?? null;
}

export async function getOrderByNumber(orderNumber: string) {
  const rows = await sql<OrderRow>("select * from orders where order_number = $1", [orderNumber]);
  return rows[0] ?? null;
}

export async function listOrders() {
  return sql<OrderRow>("select * from orders order by created_at desc limit 200");
}

export async function markOrderPaid(
  order: OrderRow,
  details: {
    email?: string | null;
    name?: string | null;
    phone?: string | null;
    shipping?: ShippingAddress | null;
    paymentIntent?: string | null;
    totals?: { shippingCents: number; totalCents: number };
  },
) {
  if (!(await stripeSessionPaid(order))) {
    throw new Error("A verified paid Stripe Checkout Session is required.");
  }
  await sql(
    `update orders set
      payment_status = 'paid',
      customer_email = coalesce($2, customer_email),
      customer_name = coalesce($3, customer_name),
      customer_phone = coalesce($4, customer_phone),
      shipping_json = coalesce($5::jsonb, shipping_json),
      stripe_payment_intent = coalesce($6, stripe_payment_intent),
      shipping_cents = coalesce($7, shipping_cents),
      total_cents = coalesce($8, total_cents),
      updated_at = now()
     where id = $1`,
    [
      order.id,
      details.email ?? null,
      details.name ?? null,
      details.phone ?? null,
      details.shipping ? JSON.stringify(details.shipping) : null,
      details.paymentIntent ?? null,
      details.totals?.shippingCents ?? null,
      details.totals?.totalCents ?? null,
    ],
  );
  const fresh = await getOrderById(order.id);
  if (!fresh) throw new Error("Order disappeared.");
  await applyStock(fresh);
  const { fulfillOrder } = await import("./fulfill");
  await fulfillOrder(fresh.id);
  return (await getOrderById(fresh.id)) ?? fresh;
}

export async function stripeSessionPaid(order: OrderRow) {
  const sessionId = order.stripe_session_id?.trim() ?? "";
  if (!sessionId || sessionId.startsWith("demo_")) return false;
  const stripe = getStripe();
  if (!stripe) return false;
  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    return session.status === "complete" && session.payment_status === "paid";
  } catch {
    return false;
  }
}

async function applyStock(order: OrderRow) {
  if (order.stock_applied) return;
  const claimed = await sql<{ id: string }>(
    "update orders set stock_applied = true, updated_at = now() where id = $1 and stock_applied = false returning id",
    [order.id],
  );
  if (!claimed[0]) return;
  for (const line of asItems(order.items_json)) {
    await sql(
      "update variants set stock_qty = greatest(stock_qty - $1, 0) where sku = $2",
      [line.qty, line.sku],
    );
  }
}

export async function autoConfirmEnabled() {
  return (await getSetting("auto_confirm_fulfillment")) === "true";
}

export { asItems, asShipping };
