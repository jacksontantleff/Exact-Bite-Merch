import { timingSafeEqual } from "node:crypto";

export function json(data: unknown, status = 200) {
  return Response.json(data, {
    status,
    headers: { "cache-control": "no-store" },
  });
}

function firstHeader(value: string | null) {
  return value?.split(",")[0]?.trim() ?? "";
}

function safeHost(host: string) {
  return /^[a-z0-9.-]+(?::\d+)?$/i.test(host) || /^\[[0-9a-f:.]+\](?::\d+)?$/i.test(host);
}

export function publicOrigin(request: Request) {
  const configured = process.env.PUBLIC_BASE_URL?.trim().replace(/\/$/, "") ?? "";
  if (configured) {
    try {
      const url = new URL(configured);
      if (url.protocol === "http:" || url.protocol === "https:") return url.origin;
    } catch {
      // Fall through to the incoming request when PUBLIC_BASE_URL is not a URL.
    }
  }

  const protoHeader = firstHeader(request.headers.get("x-forwarded-proto")).toLowerCase();
  const host = firstHeader(request.headers.get("x-forwarded-host")) || firstHeader(request.headers.get("host"));
  if (host && safeHost(host)) {
    const proto = protoHeader === "http" || protoHeader === "https" ? protoHeader : host.startsWith("127.0.0.1") || host.startsWith("localhost") ? "http" : "https";
    return `${proto}://${host}`;
  }

  if ((process.env.CURSOR_APP_ID?.trim() ?? "") === "") return "http://127.0.0.1:4173";
  return "https://exact-bite.apps.grok.bot";
}

export async function readJson(request: Request) {
  const length = Number(request.headers.get("content-length") ?? "0");
  if (length > 32_000) throw new Error("Request is too large.");
  const text = await request.text();
  if (text.length > 32_000) throw new Error("Request is too large.");
  if (!text) return {};
  return JSON.parse(text) as unknown;
}

function safeEqual(left: string, right: string) {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export function requireAdmin(request: Request): Response | null {
  const expected = process.env.EXACT_BITE_ADMIN_TOKEN?.trim() ?? "";
  const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
  const production = process.env.NODE_ENV === "production";
  if (!expected) {
    if (!published && !production) return null;
    return json({ error: "Admin access is not configured." }, 503);
  }
  const header = request.headers.get("authorization") ?? "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token || !safeEqual(token, expected)) {
    return json({ error: "Admin token required." }, 401);
  }
  return null;
}

export function stripeConfigured() {
  return (process.env.STRIPE_SECRET_KEY?.trim() ?? "") !== "";
}

export function printfulConfigured() {
  return (process.env.PRINTFUL_API_TOKEN?.trim() ?? "") !== "";
}
