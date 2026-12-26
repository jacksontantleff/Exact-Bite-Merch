export const FREE_SHIPPING_CENTS = 12500;
export const SHIPPING_CENTS = 800;
export const BUNDLE_DISCOUNT = 0.1;

export type PricedLine = {
  productId: string;
  colorId: string;
  size: string;
  qty: number;
  lookId?: string;
  sku: string;
  name: string;
  colorName: string;
  unitPriceCents: number;
  image: string;
};

export function shippingCents(merchandiseCents: number) {
  return merchandiseCents >= FREE_SHIPPING_CENTS ? 0 : SHIPPING_CENTS;
}

export function priceLines(lines: PricedLine[]) {
  const subtotalCents = lines.reduce((sum, line) => sum + line.unitPriceCents * line.qty, 0);
  const lookIds = [...new Set(lines.map((line) => line.lookId).filter(Boolean))] as string[];
  let discountCents = 0;
  for (const lookId of lookIds) {
    const lookLines = lines.filter((line) => line.lookId === lookId);
    const complete = lookLines.length >= 3 && lookLines.every((line) => line.qty >= 1);
    if (!complete) continue;
    const sets = Math.min(...lookLines.map((line) => line.qty));
    const setPrice = lookLines.reduce((sum, line) => sum + line.unitPriceCents, 0);
    discountCents += Math.round(setPrice * BUNDLE_DISCOUNT * sets);
  }
  const merchandiseCents = subtotalCents - discountCents;
  const ship = shippingCents(merchandiseCents);
  return {
    subtotalCents,
    discountCents,
    shippingCents: ship,
    totalCents: merchandiseCents + ship,
  };
}

export function formatCents(cents: number) {
  return `$${(cents / 100).toFixed(2)}`;
}
