import { listCatalog } from "../../../../server/catalog";
import { sql } from "../../../../server/db";
import { json, readJson, requireAdmin } from "../../../../server/http";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  return json({ products: await listCatalog({ includeFulfillment: true }) });
}

export async function PATCH(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  try {
    const body = (await readJson(request)) as {
      productId?: string;
      priceCents?: number;
      active?: boolean;
      variantId?: string;
      stockQty?: number;
      variantActive?: boolean;
      fulfillmentVariantId?: string | null;
    };
    if (body.productId && body.priceCents != null) {
      const price = Number(body.priceCents);
      if (!Number.isInteger(price) || price < 100 || price > 100000) {
        return json({ error: "Price must be between $1 and $1000." }, 400);
      }
      await sql("update products set price_cents = $2 where id = $1", [body.productId, price]);
      await sql("update variants set price_cents = $2 where product_id = $1", [body.productId, price]);
    }
    if (body.productId && typeof body.active === "boolean") {
      await sql("update products set active = $2 where id = $1", [body.productId, body.active]);
    }
    if (body.variantId) {
      if (body.stockQty != null) {
        const stock = Number(body.stockQty);
        if (!Number.isInteger(stock) || stock < 0 || stock > 10000) return json({ error: "Stock is out of range." }, 400);
        await sql("update variants set stock_qty = $2 where id = $1", [body.variantId, stock]);
      }
      if (typeof body.variantActive === "boolean") {
        await sql("update variants set active = $2 where id = $1", [body.variantId, body.variantActive]);
      }
      if (body.fulfillmentVariantId !== undefined) {
        const value = body.fulfillmentVariantId?.trim() || null;
        if (value && !/^\d+$/.test(value)) return json({ error: "Printful Sync Variant ID must be numeric." }, 400);
        await sql("update variants set fulfillment_variant_id = $2 where id = $1", [body.variantId, value]);
      }
    }
    return json({ products: await listCatalog({ includeFulfillment: true }) });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Could not update catalog.";
    return json({ error: message }, 400);
  }
}
