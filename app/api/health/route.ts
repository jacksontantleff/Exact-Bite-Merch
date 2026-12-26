export const runtime = "nodejs";

export async function GET() {
  return Response.json({ ok: true }, { status: 200, headers: { "cache-control": "no-store" } });
}
