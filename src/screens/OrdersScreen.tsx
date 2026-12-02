import React from 'react';
import { Package, RefreshCw, ShoppingBag, Sparkles } from 'lucide-react';
import {
  ORDER_STATUS_LABELS,
  type OrderRecord,
  type OrderStatus,
} from '../types/models';
import { formatDateTime, formatInr } from '../utils/format';

interface OrdersScreenProps {
  orders: OrderRecord[];
  onOrderAgain: (order: OrderRecord) => void;
  onBrowseGroceries: () => void;
}

const STATUS_BADGE_CLASSES: Record<OrderStatus, string> = {
  PLACED: 'bg-blue-50 text-blue-700 border-blue-200',
  PACKING: 'bg-amber-50 text-amber-800 border-amber-200',
  OUT_FOR_DELIVERY: 'bg-purple-50 text-purple-700 border-purple-200',
  DELIVERED: 'bg-[#EEF7E5] text-[#284D09] border-[#5D9923]/30',
  CANCELLED: 'bg-red-50 text-red-700 border-red-200',
};

export function OrdersScreen({
  orders,
  onOrderAgain,
  onBrowseGroceries,
}: OrdersScreenProps) {
  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-28">
      <header className="sticky top-0 z-20 bg-[#5D9923] text-white shadow-sm">
        <div className="mx-auto max-w-4xl px-4 py-3.5">
          <h1 className="font-display text-lg font-extrabold">Your Orders</h1>
          <p className="text-xs text-white/85">
            {orders.length} order{orders.length === 1 ? '' : 's'} placed with QuickKart
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-4 px-4 pt-5">
        {orders.length === 0 ? (
          <section className="rounded-3xl border border-gray-200 bg-white p-10 text-center shadow-xs">
            <Package className="mx-auto h-12 w-12 text-[#5D9923]" />
            <h2 className="mt-3 font-display text-lg font-extrabold text-[#1F2937]">
              No orders yet
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              Place your first 10-minute grocery order to track it right here.
            </p>
            <button
              type="button"
              onClick={onBrowseGroceries}
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#5D9923] px-5 py-2.5 text-xs font-extrabold text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              Start Shopping
            </button>
          </section>
        ) : (
          orders.map((order) => (
            <article
              key={order.id}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 bg-[#FAFBF9] px-5 py-3.5">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-sm font-extrabold text-[#1F2937]">
                      Order #{order.id}
                    </h2>
                    <span
                      className={`rounded-md border px-2 py-0.5 text-[11px] font-extrabold ${STATUS_BADGE_CLASSES[order.status]}`}
                    >
                      {ORDER_STATUS_LABELS[order.status]}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-[#6B7280]">
                    {formatDateTime(order.createdAtMillis)} &middot; {order.paymentMethodLabel}
                  </p>
                </div>

                <div className="text-right">
                  <div className="font-display text-base font-extrabold text-[#1F2937]">
                    {formatInr(order.grandTotal)}
                  </div>
                  {order.totalSavings > 0 && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#437416]">
                      <Sparkles className="h-3 w-3" />
                      Saved {formatInr(order.totalSavings)}
                    </span>
                  )}
                </div>
              </div>

              <div className="px-5 py-3.5">
                <ul className="space-y-1.5 text-xs text-[#374151]">
                  {order.items.map((item, idx) => (
                    <li
                      key={`${order.id}-${item.productId}-${idx}`}
                      className="flex items-center justify-between gap-2"
                    >
                      <span className="truncate font-semibold">
                        {item.quantity} &times; {item.productName}{' '}
                        <span className="text-[#6B7280]">({item.variantLabel})</span>
                      </span>
                      <span className="shrink-0 font-bold text-[#1F2937]">
                        {formatInr(item.unitPrice * item.quantity)}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-gray-100 pt-3">
                  <p className="min-w-0 flex-1 truncate text-[11px] text-[#6B7280]">
                    {order.addressSnapshot} &middot; {order.deliverySlotLabel}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOrderAgain(order)}
                    aria-label={`Order again from ${order.id}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#EEF7E5] px-3.5 py-2 text-xs font-extrabold text-[#437416] transition hover:bg-[#5D9923] hover:text-white"
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Order Again
                  </button>
                </div>
              </div>
            </article>
          ))
        )}
      </main>
    </div>
  );
}
