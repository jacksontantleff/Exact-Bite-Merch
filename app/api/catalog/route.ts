import { listCatalog } from "../../../server/catalog";
import { json } from "../../../server/http";

export const runtime = "nodejs";

export async function GET() {
  try {
    return json({ products: await listCatalog() });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Catalog unavailable.";
    return json({ error: message }, 500);
  }
}
