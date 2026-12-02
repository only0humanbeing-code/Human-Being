import React, { useState } from 'react';
import { Bell, BellRing, Minus, Plus, Star } from 'lucide-react';
import type { Brand, CartItem, Product } from '../types/models';
import { formatInr, getDefaultVariant, getDiscountPercent } from '../utils/format';
import { ProductVisual, VegMark } from './ProductArtwork';

interface ProductCardProps {
  product: Product;
  brand?: Brand;
  cartItems: CartItem[];
  isNotified: boolean;
  onProductClick: (product: Product) => void;
  onAdd: (product: Product, variantId: string) => void;
  onIncrement: (product: Product, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  onNotify: (product: Product) => void;
  compact?: boolean;
}

export function ProductCard({
  product,
  brand,
  cartItems,
  isNotified,
  onProductClick,
  onAdd,
  onIncrement,
  onDecrement,
  onNotify,
  compact = false,
}: ProductCardProps) {
  const defaultVar = getDefaultVariant(product);
  const [selectedVariantId, setSelectedVariantId] = useState(defaultVar.id);
  const variant =
    product.variants.find((v) => v.id === selectedVariantId) ?? defaultVar;

  const qtyInCart =
    cartItems.find(
      (ci) => ci.productId === product.id && ci.variantId === variant.id
    )?.quantity ?? 0;

  const discount = getDiscountPercent(variant);
  const inStock = variant.stock > 0;

  return (
    <article
      className={`group flex flex-col rounded-2xl border border-gray-200 bg-white p-2.5 shadow-xs transition hover:border-[#5D9923]/50 hover:shadow-md ${
        compact ? 'w-[172px] shrink-0' : 'w-full'
      }`}
    >
      {/* Visual & Badges */}
      <button
        type="button"
        onClick={() => onProductClick(product)}
        aria-label={`View ${product.name}`}
        className="relative mb-2 block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5D9923] rounded-xl"
      >
        <ProductVisual
          name={product.name}
          subBrand={product.subBrand}
          imageKey={product.imageKey}
          colorHex={product.colorHex}
          brandLogoUrl={brand?.logoUrl}
          size="md"
        />
        {discount > 0 && (
          <span className="absolute left-1.5 top-1.5 rounded-md bg-[#5D9923] px-1.5 py-0.5 text-[10px] font-extrabold text-white shadow-xs">
            {discount}% OFF
          </span>
        )}
        <span className="absolute right-1.5 top-1.5">
          <VegMark isVeg={product.isVeg} />
        </span>
        {!inStock && (
          <span className="absolute inset-x-2 bottom-2 rounded-md bg-gray-900/75 py-0.5 text-center text-[10px] font-bold text-white">
            Out of Stock
          </span>
        )}
      </button>

      {/* Rating & Sub-brand */}
      <div className="mb-1 flex items-center justify-between gap-1 text-[11px]">
        <span className="truncate font-semibold text-[#6B7280]">
          {product.subBrand || brand?.name || 'QuickKart'}
        </span>
        <span className="inline-flex shrink-0 items-center gap-0.5 rounded bg-[#EEF7E5] px-1.5 py-0.5 font-bold text-[#284D09]">
          <Star className="h-2.5 w-2.5 fill-[#5D9923] text-[#5D9923]" />
          {product.rating.toFixed(1)}
        </span>
      </div>

      {/* Product Name */}
      <button
        type="button"
        onClick={() => onProductClick(product)}
        className="mb-2 line-clamp-2 min-h-[2.4rem] text-left text-[13px] font-bold leading-snug text-[#1F2937] hover:text-[#5D9923]"
      >
        {product.name}
      </button>

      {/* Variant Selector */}
      {product.variants.length > 1 ? (
        <select
          aria-label={`Select pack size for ${product.name}`}
          value={variant.id}
          onChange={(e) => setSelectedVariantId(e.target.value)}
          className="mb-2.5 w-full rounded-lg border border-gray-200 bg-[#F4F6F8] px-2 py-1 text-xs font-semibold text-[#374151] focus:border-[#5D9923] focus:outline-none"
        >
          {product.variants.map((v) => (
            <option key={v.id} value={v.id}>
              {v.label} — {formatInr(v.sellingPrice)}
              {v.stock <= 0 ? ' (Out of stock)' : ''}
            </option>
          ))}
        </select>
      ) : (
        <div className="mb-2.5 rounded-lg bg-[#F4F6F8] px-2 py-1 text-xs font-semibold text-[#4B5563]">
          {variant.label}
        </div>
      )}

      {/* Price & Add/Stepper CTA */}
      <div className="mt-auto flex items-center justify-between gap-2 pt-1">
        <div>
          <div className="text-sm font-extrabold text-[#1F2937]">
            {formatInr(variant.sellingPrice)}
          </div>
          {variant.mrp > variant.sellingPrice && (
            <div className="text-[11px] text-[#6B7280] line-through">
              {formatInr(variant.mrp)}
            </div>
          )}
        </div>

        {!inStock ? (
          <button
            type="button"
            onClick={() => onNotify(product)}
            aria-label={`Notify me when ${product.name} is back in stock`}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold transition ${
              isNotified
                ? 'border-[#5D9923] bg-[#EEF7E5] text-[#284D09]'
                : 'border-amber-400 bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
          >
            {isNotified ? <BellRing className="h-3.5 w-3.5" /> : <Bell className="h-3.5 w-3.5" />}
            {isNotified ? 'Alert On' : 'Notify'}
          </button>
        ) : qtyInCart === 0 ? (
          <button
            type="button"
            onClick={() => onAdd(product, variant.id)}
            aria-label={`Add ${product.name} to cart`}
            className="rounded-lg border border-[#5D9923] bg-[#EEF7E5] px-4 py-1.5 text-xs font-extrabold text-[#437416] transition hover:bg-[#5D9923] hover:text-white"
          >
            ADD
          </button>
        ) : (
          <div className="inline-flex items-center overflow-hidden rounded-lg bg-[#5D9923] text-white shadow-xs">
            <button
              type="button"
              onClick={() => onDecrement(product.id, variant.id)}
              aria-label={`Decrease quantity of ${product.name}`}
              className="px-2 py-1.5 hover:bg-[#437416]"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="min-w-[22px] text-center text-xs font-extrabold">
              {qtyInCart}
            </span>
            <button
              type="button"
              onClick={() => onIncrement(product, variant.id)}
              aria-label={`Increase quantity of ${product.name}`}
              className="px-2 py-1.5 hover:bg-[#437416]"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
