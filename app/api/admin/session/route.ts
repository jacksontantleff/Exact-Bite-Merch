import { json, requireAdmin } from "../../../../server/http";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
  const production = process.env.NODE_ENV === "production";
  const configured = (process.env.EXACT_BITE_ADMIN_TOKEN?.trim() ?? "") !== "";
  if (!published && !production && !configured) return json({ open: true });
  const denied = requireAdmin(request);
  if (denied) return denied;
  return json({ open: false, ok: true });
}
