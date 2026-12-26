import { listCatalog } from "../../../../../server/catalog";
import { sql } from "../../../../../server/db";
import { json, printfulConfigured, requireAdmin } from "../../../../../server/http";
import { printfulFetch, type PrintfulSyncProduct, type PrintfulSyncVariant } from "../../../../../server/printful";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  if (!printfulConfigured()) return json({ error: "PRINTFUL_API_TOKEN is not set." }, 400);

  try {
    const products = await printfulFetch<PrintfulSyncProduct[]>("/store/products?limit=100");
    const remote: Array<PrintfulSyncVariant & { productName: string }> = [];
    for (const product of products.slice(0, 40)) {
      const detail = await printfulFetch<{ sync_variants?: PrintfulSyncVariant[] }>(`/store/products/${product.id}`);
      for (const variant of detail.sync_variants ?? []) {
        remote.push({ ...variant, productName: product.name });
      }
    }

    const catalog = await listCatalog({ includeFulfillment: true });
    const local = catalog.flatMap((product) => product.variants);
    let matched = 0;
    for (const variant of local) {
      const hit = remote.find((item) => {
        const sku = (item.sku || item.external_id || "").trim().toUpperCase();
        return sku === variant.sku.toUpperCase();
      });
      if (!hit) continue;
      await sql("update variants set fulfillment_variant_id = $2 where id = $1", [variant.id, String(hit.id)]);
      matched += 1;
    }

    return json({
      matched,
      remoteVariants: remote.map((item) => ({
        id: item.id,
        sku: item.sku || item.external_id || "",
        name: item.name || item.productName,
      })),
      products: await listCatalog({ includeFulfillment: true }),
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Printful sync failed.";
    return json({ error: message }, 400);
  }
}
