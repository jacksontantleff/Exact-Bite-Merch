import { applyPrintfulEvent } from "../../../../server/fulfill";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const event = (await request.json()) as Parameters<typeof applyPrintfulEvent>[0];
    await applyPrintfulEvent(event);
  } catch {
    // Printful retries non-2xx responses. Acknowledge after a best-effort update.
  }
  return Response.json({ received: true });
}
