import { getSetting, setSetting } from "../../../../server/catalog";
import { json, printfulConfigured, readJson, requireAdmin, stripeConfigured } from "../../../../server/http";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  return json({
    autoConfirmFulfillment: (await getSetting("auto_confirm_fulfillment")) === "true",
    stripeConfigured: stripeConfigured(),
    printfulConfigured: printfulConfigured(),
    webhookConfigured: (process.env.STRIPE_WEBHOOK_SECRET?.trim() ?? "") !== "",
  });
}

export async function PATCH(request: Request) {
  const denied = requireAdmin(request);
  if (denied) return denied;
  const body = (await readJson(request)) as { autoConfirmFulfillment?: unknown };
  if (typeof body.autoConfirmFulfillment !== "boolean") {
    return json({ error: "autoConfirmFulfillment must be true or false." }, 400);
  }
  await setSetting("auto_confirm_fulfillment", body.autoConfirmFulfillment ? "true" : "false");
  return json({ autoConfirmFulfillment: body.autoConfirmFulfillment });
}
