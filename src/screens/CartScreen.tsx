import React from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Trash2,
  Truck,
} from 'lucide-react';
import { ProductVisual } from '../components/ProductArtwork';
import type { CartSummary, Product } from '../types/models';
import { formatInr } from '../utils/format';

interface CartScreenProps {
  cartSummary: CartSummary;
  etaMinutes: number;
  onBack?: () => void;
  onBrowseGroceries: () => void;
  onOpenProduct: (product: Product) => void;
  onIncrement: (product: Product, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  onClearCart: () => void;
  onProceedToCheckout: () => void;
}

export function CartScreen({
  cartSummary,
  etaMinutes,
  onBack,
  onBrowseGroceries,
  onOpenProduct,
  onIncrement,
  onDecrement,
  onClearCart,
  onProceedToCheckout,
}: CartScreenProps) {
  const freeProgress = Math.min(
    100,
    cartSummary.freeDeliveryThreshold > 0
      ? Math.round((cartSummary.itemTotal / cartSummary.freeDeliveryThreshold) * 100)
      : 100
  );

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-28">
      <header className="sticky top-0 z-20 bg-[#5D9923] text-white shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-3">
            {onBack && (
              <button
                type="button"
                onClick={onBack}
                aria-label="Go back"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
            )}
            <div>
              <h1 className="font-display text-lg font-extrabold">Your Cart</h1>
              <p className="text-xs text-white/85">
                {cartSummary.totalCount > 0
                  ? `${cartSummary.totalCount} item(s) · Delivery in ${etaMinutes} mins`
                  : 'Express 10-minute grocery basket'}
              </p>
            </div>
          </div>

          {cartSummary.items.length > 0 && (
            <button
              type="button"
              onClick={onClearCart}
              aria-label="Clear cart"
              className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-bold text-white hover:bg-white/25"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Clear
            </button>
          )}
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-4 pt-5">
        {cartSummary.items.length === 0 ? (
          <section className="mx-auto max-w-md rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-xs">
            <img
              src="/assets/quickkart/img_empty_cart.jpg"
              alt="Empty grocery basket"
              className="mx-auto h-44 w-44 rounded-2xl object-cover shadow-xs"
            />
            <h2 className="mt-5 font-display text-xl font-extrabold text-[#1F2937]">
              Your QuickKart basket is empty
            </h2>
            <p className="mt-1.5 text-xs text-[#6B7280]">
              Add fresh vegetables, dairy, atta, dals or snacks and get them delivered in{' '}
              {etaMinutes} minutes.
            </p>
            <button
              type="button"
              onClick={onBrowseGroceries}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#5D9923] px-6 py-3 text-sm font-extrabold text-white shadow-sm hover:bg-[#437416]"
            >
              <ShoppingBag className="h-4 w-4" />
              Browse Groceries
            </button>
          </section>
        ) : (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            {/* Left Column: Free Delivery Bar + Line Items */}
            <div className="space-y-4 lg:col-span-2">
              {/* Free Delivery Progress */}
              <section className="rounded-2xl border border-[#5D9923]/30 bg-[#EEF7E5] p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-[#284D09]">
                  <Truck className="h-4 w-4 shrink-0 text-[#5D9923]" />
                  {cartSummary.amountForFreeDelivery > 0 ? (
                    <span>
                      Add {formatInr(cartSummary.amountForFreeDelivery)} more to unlock{' '}
                      <strong>FREE delivery</strong>!
                    </span>
                  ) : (
                    <span>Woohoo! You&apos;ve unlocked FREE 10-minute delivery!</span>
                  )}
                </div>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full rounded-full bg-[#5D9923] transition-all"
                    style={{ width: `${freeProgress}%` }}
                  />
                </div>
              </section>

              {/* Cart Items */}
              <section
                aria-label="Cart line items"
                className="divide-y divide-gray-100 rounded-2xl border border-gray-200 bg-white shadow-xs"
              >
                {cartSummary.items.map((item) => (
                  <div
                    key={`${item.product.id}::${item.variant.id}`}
                    className="flex items-center gap-3.5 p-4"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenProduct(item.product)}
                      aria-label={`View ${item.product.name}`}
                      className="shrink-0"
                    >
                      <ProductVisual
                        name={item.product.name}
                        imageKey={item.product.imageKey}
                        colorHex={item.product.colorHex}
                        size="sm"
                      />
                    </button>

                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(item.product)}
                        className="line-clamp-1 text-left text-sm font-extrabold text-[#1F2937] hover:text-[#5D9923]"
                      >
                        {item.product.name}
                      </button>
                      <p className="text-xs font-semibold text-[#6B7280]">{item.variant.label}</p>
                      <div className="mt-1 flex items-baseline gap-2">
                        <span className="text-sm font-extrabold text-[#1F2937]">
                          {formatInr(item.lineSellingTotal)}
                        </span>
                        {item.lineMrpTotal > item.lineSellingTotal && (
                          <span className="text-xs text-[#6B7280] line-through">
                            {formatInr(item.lineMrpTotal)}
                          </span>
                        )}
                        {item.lineSavings > 0 && (
                          <span className="text-[11px] font-bold text-[#437416]">
                            Save {formatInr(item.lineSavings)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="inline-flex shrink-0 items-center overflow-hidden rounded-xl bg-[#5D9923] text-white">
                      <button
                        type="button"
                        onClick={() => onDecrement(item.product.id, item.variant.id)}
                        aria-label={`Decrease quantity of ${item.product.name}`}
                        className="px-2.5 py-2 hover:bg-[#437416]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[26px] text-center text-xs font-extrabold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onIncrement(item.product, item.variant.id)}
                        aria-label={`Increase quantity of ${item.product.name}`}
                        className="px-2.5 py-2 hover:bg-[#437416]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </section>
            </div>

            {/* Right Column: Bill Details & Checkout CTA */}
            <aside className="space-y-4">
              <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
                <h2 className="font-display text-base font-extrabold text-[#1F2937]">
                  Bill Details
                </h2>

                <dl className="mt-3 space-y-2.5 text-sm">
                  <div className="flex justify-between text-[#4B5563]">
                    <dt>MRP Total</dt>
                    <dd className="font-semibold">{formatInr(cartSummary.mrpTotal)}</dd>
                  </div>
                  <div className="flex justify-between text-[#437416]">
                    <dt>Product Discount</dt>
                    <dd className="font-bold">−{formatInr(cartSummary.itemSavings)}</dd>
                  </div>
                  <div className="flex justify-between text-[#4B5563]">
                    <dt>Items Subtotal</dt>
                    <dd className="font-bold text-[#1F2937]">{formatInr(cartSummary.itemTotal)}</dd>
                  </div>
                  <div className="flex justify-between text-[#4B5563]">
                    <dt>Delivery Fee</dt>
                    <dd className="font-bold">
                      {cartSummary.deliveryFee === 0 ? (
                        <span className="text-[#437416]">FREE</span>
                      ) : (
                        formatInr(cartSummary.deliveryFee)
                      )}
                    </dd>
                  </div>
                  <div className="flex justify-between border-t border-gray-200 pt-3 text-base font-extrabold text-[#1F2937]">
                    <dt>Grand Total</dt>
                    <dd>{formatInr(cartSummary.grandTotal)}</dd>
                  </div>
                </dl>

                {cartSummary.itemSavings > 0 && (
                  <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-[#EEF7E5] px-3 py-2 text-xs font-extrabold text-[#284D09]">
                    <Sparkles className="h-4 w-4 shrink-0 text-[#5D9923]" />
                    <span>
                      You are saving {formatInr(cartSummary.itemSavings)} on this order!
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={onProceedToCheckout}
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-[#5D9923] py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#437416]"
                >
                  <span>Proceed to Checkout &middot; {formatInr(cartSummary.grandTotal)}</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </section>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
