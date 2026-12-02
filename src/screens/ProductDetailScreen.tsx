import React, { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  BellRing,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Minus,
  Plus,
  Search,
  ShoppingCart,
  Star,
} from 'lucide-react';
import { ProductVisual, VegMark } from '../components/ProductArtwork';
import type { Brand, CartItem, Product } from '../types/models';
import {
  formatInr,
  getDefaultVariant,
  getDiscountPercent,
  getSavingsAmount,
  unitRateLabel,
} from '../utils/format';

interface ProductDetailScreenProps {
  product: Product;
  brand?: Brand;
  cartItems: CartItem[];
  totalCartCount: number;
  etaMinutes: number;
  isSaved: boolean;
  isNotified: boolean;
  onBack: () => void;
  onOpenSearch: () => void;
  onOpenCart: () => void;
  onSeeMoreBrand: (brandId: string, subBrand: string | null) => void;
  onToggleSave: (productId: string, productName: string) => void;
  onAdd: (product: Product, variantId: string) => void;
  onIncrement: (product: Product, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  onNotify: (product: Product) => void;
}

export function ProductDetailScreen({
  product,
  brand,
  cartItems,
  totalCartCount,
  etaMinutes,
  isSaved,
  isNotified,
  onBack,
  onOpenSearch,
  onOpenCart,
  onSeeMoreBrand,
  onToggleSave,
  onAdd,
  onIncrement,
  onDecrement,
  onNotify,
}: ProductDetailScreenProps) {
  const defaultVar = getDefaultVariant(product);
  const [selectedVariantId, setSelectedVariantId] = useState(defaultVar.id);
  const [aboutExpanded, setAboutExpanded] = useState(true);

  const variant =
    product.variants.find((v) => v.id === selectedVariantId) ?? defaultVar;

  const qtyInCart =
    cartItems.find(
      (ci) => ci.productId === product.id && ci.variantId === variant.id
    )?.quantity ?? 0;

  const discount = getDiscountPercent(variant);
  const savings = getSavingsAmount(variant);
  const rateText = unitRateLabel(variant.sellingPrice, variant.label);
  const inStock = variant.stock > 0;
  const brandLabel = product.subBrand || brand?.name || 'QuickKart';

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-24">
      {/* QuickGreen Top Bar */}
      <header className="sticky top-0 z-20 bg-[#5D9923] text-white shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <div className="truncate text-xs font-semibold text-white/80">
                {product.shopCategory}
              </div>
              <div className="truncate font-display text-sm font-extrabold">
                {product.subCategory || brandLabel}
              </div>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search products"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`View cart (${totalCartCount} items)`}
              className="relative flex h-9 items-center gap-1.5 rounded-xl bg-white px-3 text-xs font-extrabold text-[#284D09] hover:bg-[#EEF7E5]"
            >
              <ShoppingCart className="h-4 w-4 text-[#5D9923]" />
              <span>{totalCartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-4 px-4 pt-4">
        {/* Hero Product Card */}
        <section className="overflow-hidden rounded-3xl border border-gray-200 bg-white p-5 shadow-xs">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* Large Product Visual */}
            <div className="relative">
              <ProductVisual
                name={product.name}
                subBrand={product.subBrand}
                imageKey={product.imageKey}
                colorHex={product.colorHex}
                brandLogoUrl={brand?.logoUrl}
                size="lg"
              />
              {discount > 0 && (
                <span className="absolute left-3 top-3 rounded-lg bg-[#5D9923] px-2.5 py-1 text-xs font-extrabold text-white shadow-sm">
                  {discount}% OFF
                </span>
              )}
              <span className="absolute right-3 top-3">
                <VegMark isVeg={product.isVeg} size="md" />
              </span>
            </div>

            {/* Product Summary & Pack Variants */}
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSeeMoreBrand(product.brandId, product.subBrand || null)}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#EEF7E5] px-2.5 py-1 text-xs font-extrabold text-[#437416] hover:bg-[#5D9923] hover:text-white"
                >
                  <span>See more {brandLabel} products</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>

                <span className="inline-flex items-center gap-1 rounded-lg bg-[#EEF7E5] px-2.5 py-1 text-xs font-extrabold text-[#284D09]">
                  <Star className="h-3.5 w-3.5 fill-[#5D9923] text-[#5D9923]" />
                  {product.rating.toFixed(1)}
                  <span className="font-semibold text-[#6B7280]">
                    ({product.reviewCount} ratings)
                  </span>
                </span>
              </div>

              <h1 className="mt-3 font-display text-2xl font-extrabold leading-tight text-[#1F2937]">
                {product.name}
              </h1>

              <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#437416]">
                <Clock className="h-3.5 w-3.5" />
                <span>Delivered in {etaMinutes} mins</span>
              </div>

              {/* Price Block */}
              <div className="mt-4 rounded-2xl bg-[#F4F6F8] p-3.5">
                <div className="flex flex-wrap items-baseline gap-2.5">
                  <span className="font-display text-2xl font-extrabold text-[#1F2937]">
                    {formatInr(variant.sellingPrice)}
                  </span>
                  {variant.mrp > variant.sellingPrice && (
                    <span className="text-sm font-semibold text-[#6B7280] line-through">
                      MRP {formatInr(variant.mrp)}
                    </span>
                  )}
                  {rateText && (
                    <span className="text-xs font-bold text-[#4B5563]">{rateText}</span>
                  )}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 text-xs">
                  {savings > 0 && (
                    <span className="rounded bg-[#5D9923] px-2 py-0.5 font-extrabold text-white">
                      You Save {formatInr(savings)} ({discount}%)
                    </span>
                  )}
                  <span className="text-[#6B7280]">(Inclusive of all taxes)</span>
                </div>
              </div>

              {/* Pack Size Selector */}
              <div className="mt-4">
                <h2 className="mb-2 text-xs font-extrabold uppercase tracking-wider text-[#6B7280]">
                  Choose Pack Size
                </h2>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {product.variants.map((v) => {
                    const active = v.id === variant.id;
                    const vDiscount = getDiscountPercent(v);
                    const vRate = unitRateLabel(v.sellingPrice, v.label);
                    return (
                      <button
                        key={v.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedVariantId(v.id)}
                        className={`flex flex-col rounded-xl border-2 p-2.5 text-left transition ${
                          active
                            ? 'border-[#5D9923] bg-[#EEF7E5]'
                            : 'border-gray-200 bg-white hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-xs font-extrabold text-[#1F2937]">{v.label}</span>
                          {vDiscount > 0 && (
                            <span className="rounded bg-[#5D9923] px-1 py-0.5 text-[9px] font-extrabold text-white">
                              {vDiscount}%
                            </span>
                          )}
                        </div>
                        <div className="mt-1 flex items-baseline gap-1.5">
                          <span className="text-sm font-extrabold text-[#1F2937]">
                            {formatInr(v.sellingPrice)}
                          </span>
                          {v.mrp > v.sellingPrice && (
                            <span className="text-[11px] text-[#6B7280] line-through">
                              {formatInr(v.mrp)}
                            </span>
                          )}
                        </div>
                        {vRate && (
                          <span className="mt-0.5 text-[10px] font-semibold text-[#6B7280]">
                            {vRate}
                          </span>
                        )}
                        <span
                          className={`mt-1 text-[10px] font-bold ${
                            v.stock > 0 ? 'text-[#437416]' : 'text-red-600'
                          }`}
                        >
                          {v.stock > 0 ? `${v.stock} in stock` : 'Out of stock'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Collapsible About this Product */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
          <button
            type="button"
            aria-expanded={aboutExpanded}
            onClick={() => setAboutExpanded((v) => !v)}
            className="flex w-full items-center justify-between px-5 py-4 text-left"
          >
            <h2 className="font-display text-base font-extrabold text-[#1F2937]">
              About this Product
            </h2>
            <ChevronDown
              className={`h-5 w-5 text-gray-500 transition-transform ${
                aboutExpanded ? 'rotate-180 text-[#5D9923]' : ''
              }`}
            />
          </button>
          {aboutExpanded && (
            <div className="border-t border-gray-100 px-5 py-4 text-sm leading-relaxed text-[#4B5563]">
              <p>{product.description}</p>
              <dl className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-[#F4F6F8] p-3 text-xs sm:grid-cols-3">
                <div>
                  <dt className="font-semibold text-[#6B7280]">Manufacturer</dt>
                  <dd className="mt-0.5 font-bold text-[#1F2937]">{brand?.name ?? brandLabel}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#6B7280]">Department</dt>
                  <dd className="mt-0.5 font-bold text-[#1F2937]">{product.shopCategory}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-[#6B7280]">Aisle</dt>
                  <dd className="mt-0.5 font-bold text-[#1F2937]">{product.subCategory || 'General'}</dd>
                </div>
              </dl>
            </div>
          )}
        </section>

        {/* Customer Reviews */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-base font-extrabold text-[#1F2937]">
              Customer Reviews ({product.reviews.length})
            </h2>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#284D09]">
              <Star className="h-4 w-4 fill-[#5D9923] text-[#5D9923]" />
              {product.rating.toFixed(1)} / 5
            </span>
          </div>

          {product.reviews.length === 0 ? (
            <p className="text-xs text-[#6B7280]">
              Trusted by QuickKart shoppers — rated {product.rating.toFixed(1)}★ across{' '}
              {product.reviewCount} verified orders.
            </p>
          ) : (
            <div className="space-y-3">
              {product.reviews.map((rev) => (
                <div
                  key={rev.id}
                  className="rounded-xl border border-gray-100 bg-[#FAFBF9] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-[#1F2937]">
                        {rev.authorName}
                      </span>
                      {rev.isVerified && (
                        <span className="inline-flex items-center gap-0.5 rounded bg-[#EEF7E5] px-1.5 py-0.5 text-[10px] font-bold text-[#284D09]">
                          <CheckCircle2 className="h-3 w-3" />
                          Verified
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-semibold text-[#6B7280]">
                      {rev.dateLabel}
                    </span>
                  </div>
                  <div className="mt-1 flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className={`h-3 w-3 ${
                          idx < rev.rating
                            ? 'fill-[#FACC15] text-[#FACC15]'
                            : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1.5 text-xs text-[#374151]">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Sticky 50/50 Split Bottom Action Bar (#474D50 Save For Later + #E05353 Add to Cart) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-200 bg-white shadow-2xl">
        <div className="mx-auto grid max-w-4xl grid-cols-2">
          <button
            type="button"
            onClick={() => onToggleSave(product.id, product.name)}
            aria-pressed={isSaved}
            className="flex items-center justify-center gap-2 bg-[#474D50] px-4 py-4 text-sm font-extrabold text-white transition hover:bg-[#383D40]"
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[#FACC15] text-[#FACC15]' : ''}`} />
            <span>{isSaved ? 'Saved For Later' : 'Save For Later'}</span>
          </button>

          {!inStock ? (
            <button
              type="button"
              onClick={() => onNotify(product)}
              className="flex items-center justify-center gap-2 bg-amber-600 px-4 py-4 text-sm font-extrabold text-white transition hover:bg-amber-700"
            >
              {isNotified ? <BellRing className="h-4 w-4" /> : <Bell className="h-4 w-4" />}
              <span>{isNotified ? 'Stock Alert On' : 'Notify Me'}</span>
            </button>
          ) : qtyInCart === 0 ? (
            <button
              type="button"
              onClick={() => onAdd(product, variant.id)}
              className="flex items-center justify-center gap-2 bg-[#E05353] px-4 py-4 text-sm font-extrabold text-white transition hover:bg-[#C94242]"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Add to Cart &middot; {formatInr(variant.sellingPrice)}</span>
            </button>
          ) : (
            <div className="flex items-center justify-center gap-5 bg-[#E05353] px-4 py-2.5 text-white">
              <button
                type="button"
                onClick={() => onDecrement(product.id, variant.id)}
                aria-label={`Decrease quantity of ${product.name}`}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 hover:bg-white/30"
              >
                <Minus className="h-4 w-4" />
              </button>
              <div className="text-center leading-tight">
                <div className="text-base font-extrabold">{qtyInCart}</div>
                <div className="text-[10px] font-semibold text-white/90">in cart</div>
              </div>
              <button
                type="button"
                onClick={() => onIncrement(product, variant.id)}
                aria-label={`Increase quantity of ${product.name}`}
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20 hover:bg-white/30"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
