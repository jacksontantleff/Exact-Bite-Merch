import { printfulConfigured } from "./http";

type PrintfulResponse<T> = {
  code: number;
  result: T;
  error?: { message?: string };
};

export async function printfulFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token = process.env.PRINTFUL_API_TOKEN?.trim() ?? "";
  if (!token) throw new Error("PRINTFUL_API_TOKEN is not set");
  const headers = new Headers(init.headers);
  headers.set("Authorization", `Bearer ${token}`);
  headers.set("Content-Type", "application/json");
  const storeId = process.env.PRINTFUL_STORE_ID?.trim();
  if (storeId) headers.set("X-PF-Store-Id", storeId);
  const response = await fetch(`https://api.printful.com${path}`, { ...init, headers });
  const body = (await response.json().catch(() => null)) as PrintfulResponse<T> | null;
  if (!response.ok || !body) {
    const message = body?.error?.message || `Printful request failed (${response.status})`;
    throw new Error(message);
  }
  return body.result;
}

export function printfulReady() {
  return printfulConfigured();
}

export type PrintfulOrder = {
  id: number;
  external_id: string | null;
  status: string;
  shipments?: Array<{
    carrier?: string;
    tracking_number?: string | number;
    tracking_url?: string;
  }>;
};

export type PrintfulSyncProduct = {
  id: number;
  name: string;
};

export type PrintfulSyncVariant = {
  id: number;
  sku?: string | null;
  external_id?: string | null;
  name?: string;
};
