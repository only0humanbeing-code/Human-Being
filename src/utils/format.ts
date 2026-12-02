import type { Product, ProductVariant, SavedAddress } from '../types/models';

const inrFormatter = new Intl.NumberFormat('en-IN', {
  maximumFractionDigits: 0,
});

export function formatInr(amount: number): string {
  return `₹${inrFormatter.format(Math.round(amount))}`;
}

export function formatInrExact(amount: number): string {
  const rounded = Math.round(amount * 100) / 100;
  if (Number.isInteger(rounded)) {
    return `₹${rounded}`;
  }
  return `₹${rounded.toFixed(2)}`;
}

export function getDiscountPercent(variant: ProductVariant): number {
  if (variant.mrp > 0 && variant.mrp > variant.sellingPrice) {
    return Math.round(((variant.mrp - variant.sellingPrice) / variant.mrp) * 100);
  }
  return 0;
}

export function getSavingsAmount(variant: ProductVariant): number {
  return Math.max(0, variant.mrp - variant.sellingPrice);
}

export function getDefaultVariant(product: Product): ProductVariant {
  return product.variants.find((v) => v.stock > 0) ?? product.variants[0];
}

export function anyVariantInStock(product: Product): boolean {
  return product.variants.some((v) => v.stock > 0);
}

export function addressShortSummary(addr: SavedAddress): string {
  return `${addr.houseFlat}, ${addr.streetArea}, ${addr.city} - ${addr.pincode}`;
}

export function unitRateLabel(sellingPrice: number, packLabel: string): string | null {
  if (sellingPrice <= 0 || !packLabel.trim()) return null;
  const match = packLabel.match(/(\d+(?:\.\d+)?)\s*(kg|g|ml|l)\b/i);
  if (!match) return null;
  const qty = Number(match[1]);
  if (!Number.isFinite(qty) || qty <= 0) return null;
  const unit = match[2].toLowerCase();

  let packMultiplier = 1;
  if (!packLabel.includes('(') && match.index !== undefined) {
    const tail = packLabel.slice(match.index + match[0].length);
    const packMatch = tail.match(/pack\s*of\s*(\d+)/i);
    if (packMatch) {
      packMultiplier = Math.max(1, Number(packMatch[1]) || 1);
    }
  }

  let baseAmount = 0;
  let baseUnit = '';
  if (unit === 'kg') {
    baseAmount = qty * packMultiplier;
    baseUnit = 'kg';
  } else if (unit === 'g') {
    baseAmount = (qty * packMultiplier) / 1000;
    baseUnit = 'kg';
  } else if (unit === 'l') {
    baseAmount = qty * packMultiplier;
    baseUnit = 'L';
  } else if (unit === 'ml') {
    baseAmount = (qty * packMultiplier) / 1000;
    baseUnit = 'L';
  } else {
    return null;
  }

  if (baseAmount <= 0) return null;
  const unitPrice = sellingPrice / baseAmount;
  return `(${formatInrExact(unitPrice)}/${baseUnit})`;
}

export function formatDateTime(millis: number): string {
  const date = new Date(millis);
  return date.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}
