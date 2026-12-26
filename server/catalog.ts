import { sql } from "./db";

export type VariantRow = {
  id: string;
  product_id: string;
  sku: string;
  color_id: string;
  color_name: string;
  size: string;
  price_cents: number;
  stock_qty: number;
  active: boolean;
  fulfillment_variant_id: string | null;
  image: string;
};

export type ProductRow = {
  id: string;
  title: string;
  price_cents: number;
  active: boolean;
  blank_supplier: string;
  gsm_spec: string;
  fabric: string;
  fit: string;
  care: string;
  branding: string;
};

export async function listCatalog(options: { includeFulfillment?: boolean } = {}) {
  const products = await sql<ProductRow>("select * from products order by title");
  const variants = await sql<VariantRow>("select * from variants order by sku");
  return products.map((product) => ({
    id: product.id,
    title: product.title,
    priceCents: product.price_cents,
    active: product.active,
    blankSupplier: product.blank_supplier,
    gsm: product.gsm_spec,
    fabric: product.fabric,
    fit: product.fit,
    care: product.care,
    branding: product.branding,
    variants: variants
      .filter((variant) => variant.product_id === product.id)
      .map((variant) => ({
        id: variant.id,
        sku: variant.sku,
        colorId: variant.color_id,
        colorName: variant.color_name,
        size: variant.size,
        priceCents: variant.price_cents,
        stockQty: variant.stock_qty,
        active: variant.active && product.active,
        ...(options.includeFulfillment ? { fulfillmentVariantId: variant.fulfillment_variant_id } : {}),
        image: variant.image,
      })),
  }));
}

export async function findVariant(productId: string, colorId: string, size: string) {
  const rows = await sql<VariantRow>(
    `select v.* from variants v
     join products p on p.id = v.product_id
     where v.product_id = $1 and v.color_id = $2 and v.size = $3
       and v.active = true and p.active = true`,
    [productId, colorId, size],
  );
  return rows[0] ?? null;
}

export async function getSetting(key: string) {
  const rows = await sql<{ value: string }>("select value from store_settings where key = $1", [key]);
  return rows[0]?.value ?? null;
}

export async function setSetting(key: string, value: string) {
  await sql(
    `insert into store_settings (key, value) values ($1, $2)
     on conflict (key) do update set value = excluded.value`,
    [key, value],
  );
}
