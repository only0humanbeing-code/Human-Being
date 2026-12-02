import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  CreditCard,
  Loader2,
  MapPin,
  Plus,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import {
  PAYMENT_METHODS,
  type CartSummary,
  type DeliverySlot,
  type OrderRecord,
  type PaymentMethodType,
  type SavedAddress,
} from '../types/models';
import { addressShortSummary, formatInr } from '../utils/format';

interface CheckoutScreenProps {
  cartSummary: CartSummary;
  addresses: SavedAddress[];
  deliverySlots: DeliverySlot[];
  walletBalance: number;
  isProcessingOrder: boolean;
  lastPlacedOrder: OrderRecord | null;
  onBack: () => void;
  onAddNewAddress: () => void;
  onPlaceOrder: (
    address: SavedAddress,
    slot: DeliverySlot,
    paymentMethod: PaymentMethodType
  ) => void;
  onViewOrders: () => void;
  onContinueShopping: () => void;
}

export function CheckoutScreen({
  cartSummary,
  addresses,
  deliverySlots,
  walletBalance,
  isProcessingOrder,
  lastPlacedOrder,
  onBack,
  onAddNewAddress,
  onPlaceOrder,
  onViewOrders,
  onContinueShopping,
}: CheckoutScreenProps) {
  const defaultAddress = addresses.find((a) => a.isDefault) ?? addresses[0];
  const enabledSlots = useMemo(
    () => deliverySlots.filter((s) => s.isEnabled),
    [deliverySlots]
  );

  const [selectedAddressId, setSelectedAddressId] = useState(defaultAddress?.id ?? '');
  const [selectedSlotId, setSelectedSlotId] = useState(enabledSlots[0]?.id ?? '');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>('UPI');

  const activeAddress =
    addresses.find((a) => a.id === selectedAddressId) ?? defaultAddress;
  const activeSlot =
    enabledSlots.find((s) => s.id === selectedSlotId) ?? enabledSlots[0];

  const finalDeliveryFee = cartSummary.deliveryFee + (activeSlot?.fee ?? 0);
  const finalGrandTotal = cartSummary.itemTotal + finalDeliveryFee;
  const walletInsufficient =
    paymentMethod === 'WALLET' && walletBalance < finalGrandTotal;

  // Order Success State
  if (lastPlacedOrder) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F6F8] px-4 py-10">
        <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-7 text-center shadow-lg">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EEF7E5] text-[#5D9923]">
            <CheckCircle2 className="h-10 w-10" />
          </div>
          <h1 className="mt-4 font-display text-2xl font-extrabold text-[#1F2937]">
            Order Placed!
          </h1>
          <p className="mt-1 text-sm font-semibold text-[#437416]">
            Order #{lastPlacedOrder.id} is confirmed and being packed
          </p>

          <div className="mt-5 space-y-2 rounded-2xl bg-[#F4F6F8] p-4 text-left text-xs">
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Delivery Slot</span>
              <span className="font-bold text-[#1F2937]">
                {lastPlacedOrder.deliverySlotLabel}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Payment</span>
              <span className="font-bold text-[#1F2937]">
                {lastPlacedOrder.paymentMethodLabel}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#6B7280]">Items</span>
              <span className="font-bold text-[#1F2937]">
                {lastPlacedOrder.items.reduce((s, i) => s + i.quantity, 0)} item(s)
              </span>
            </div>
            <div className="flex justify-between border-t border-gray-200 pt-2 text-sm font-extrabold text-[#1F2937]">
              <span>Total Paid</span>
              <span>{formatInr(lastPlacedOrder.grandTotal)}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={onViewOrders}
              className="flex-1 rounded-xl bg-[#5D9923] py-3 text-sm font-extrabold text-white hover:bg-[#437416]"
            >
              View Orders
            </button>
            <button
              type="button"
              onClick={onContinueShopping}
              className="flex-1 rounded-xl border border-gray-300 bg-white py-3 text-sm font-bold text-[#1F2937] hover:bg-gray-50"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-24">
      <header className="sticky top-0 z-20 bg-[#5D9923] text-white shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-3.5">
          <button
            type="button"
            onClick={onBack}
            aria-label="Back to cart"
            className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <h1 className="font-display text-lg font-extrabold">Checkout</h1>
            <p className="text-xs text-white/85">
              {cartSummary.totalCount} item(s) &middot; Payable {formatInr(finalGrandTotal)}
            </p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-5 px-4 pt-5">
        {/* 1. Delivery Address */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#1F2937]">
              <MapPin className="h-4 w-4 text-[#5D9923]" />
              1. Delivery Address
            </h2>
            <button
              type="button"
              onClick={onAddNewAddress}
              className="inline-flex items-center gap-1 rounded-lg bg-[#EEF7E5] px-2.5 py-1 text-xs font-extrabold text-[#437416] hover:bg-[#5D9923] hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              Add New
            </button>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {addresses.map((addr) => {
              const selected = activeAddress?.id === addr.id;
              return (
                <button
                  key={addr.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedAddressId(addr.id)}
                  className={`rounded-xl border-2 p-3.5 text-left transition ${
                    selected
                      ? 'border-[#5D9923] bg-[#EEF7E5]'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-extrabold text-[#1F2937]">{addr.label}</span>
                    {selected && <CheckCircle2 className="h-4 w-4 text-[#5D9923]" />}
                  </div>
                  <p className="mt-1 text-xs text-[#4B5563]">{addressShortSummary(addr)}</p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#6B7280]">
                    {addr.recipientName} &middot; +91 {addr.phone}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* 2. Delivery Slot */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
          <h2 className="mb-3 flex items-center gap-2 font-display text-base font-extrabold text-[#1F2937]">
            <Clock className="h-4 w-4 text-[#5D9923]" />
            2. Delivery Slot
          </h2>
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {enabledSlots.map((slot) => {
              const selected = activeSlot?.id === slot.id;
              return (
                <button
                  key={slot.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={`flex items-center justify-between rounded-xl border-2 p-3.5 text-left transition ${
                    selected
                      ? 'border-[#5D9923] bg-[#EEF7E5]'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-extrabold text-[#1F2937]">{slot.label}</span>
                      {slot.isExpress && (
                        <span className="rounded bg-[#FACC15] px-1.5 py-0.5 text-[10px] font-extrabold text-[#284D09]">
                          FASTEST
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#6B7280]">{slot.timeRange}</p>
                  </div>
                  <span className="text-xs font-extrabold text-[#437416]">
                    {slot.fee > 0 ? `+${formatInr(slot.fee)}` : 'FREE'}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. Payment Method */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
          <h2 className="mb-3 flex items-center gap-2 font-display text-base font-extrabold text-[#1F2937]">
            <CreditCard className="h-4 w-4 text-[#5D9923]" />
            3. Payment Method
          </h2>
          <div className="space-y-2.5">
            {PAYMENT_METHODS.map((pm) => {
              const selected = paymentMethod === pm.type;
              return (
                <button
                  key={pm.type}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPaymentMethod(pm.type)}
                  className={`flex w-full items-center justify-between rounded-xl border-2 p-3.5 text-left transition ${
                    selected
                      ? 'border-[#5D9923] bg-[#EEF7E5]'
                      : 'border-gray-200 bg-white hover:border-gray-300'
                  }`}
                >
                  <div>
                    <div className="text-sm font-extrabold text-[#1F2937]">{pm.title}</div>
                    <div className="text-xs text-[#6B7280]">{pm.subtitle}</div>
                    {pm.type === 'WALLET' && (
                      <div className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-[#437416]">
                        <Wallet className="h-3.5 w-3.5" />
                        Available Balance: {formatInr(walletBalance)}
                      </div>
                    )}
                  </div>
                  {selected && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#5D9923]" />}
                </button>
              );
            })}
          </div>

          {walletInsufficient && (
            <p role="alert" className="mt-3 text-xs font-bold text-red-600">
              Wallet balance ({formatInr(walletBalance)}) is lower than grand total (
              {formatInr(finalGrandTotal)}). Top up in Account or select UPI / COD.
            </p>
          )}
        </section>

        {/* Summary & Place Order */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-[#6B7280]">Total Payable</div>
              <div className="font-display text-2xl font-extrabold text-[#1F2937]">
                {formatInr(finalGrandTotal)}
              </div>
              <div className="text-[11px] font-semibold text-[#437416]">
                Items {formatInr(cartSummary.itemTotal)} + Delivery{' '}
                {finalDeliveryFee === 0 ? 'FREE' : formatInr(finalDeliveryFee)}
              </div>
            </div>

            <button
              type="button"
              disabled={
                isProcessingOrder ||
                !activeAddress ||
                !activeSlot ||
                cartSummary.items.length === 0 ||
                walletInsufficient
              }
              onClick={() => {
                if (activeAddress && activeSlot) {
                  onPlaceOrder(activeAddress, activeSlot, paymentMethod);
                }
              }}
              className="inline-flex min-w-[210px] items-center justify-center gap-2 rounded-xl bg-[#5D9923] px-6 py-3.5 text-sm font-extrabold text-white shadow-sm transition hover:bg-[#437416] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isProcessingOrder ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Placing Order...
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Place Order &middot; {formatInr(finalGrandTotal)}
                </>
              )}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
