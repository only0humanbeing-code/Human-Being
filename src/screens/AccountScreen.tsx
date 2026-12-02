import React, { useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  Edit3,
  LogOut,
  MapPin,
  Plus,
  Shield,
  ShoppingCart,
  Trash2,
  User,
  Wallet,
} from 'lucide-react';
import { ProductVisual } from '../components/ProductArtwork';
import type { Product, SavedAddress, UserProfile } from '../types/models';
import { addressShortSummary, formatInr, getDefaultVariant } from '../utils/format';

interface AccountScreenProps {
  userProfile: UserProfile;
  addresses: SavedAddress[];
  savedProducts: Product[];
  onUpdateProfile: (name: string, email: string, notificationsEnabled: boolean) => void;
  onTopUpWallet: (amount: number) => void;
  onAddAddress: () => void;
  onEditAddress: (address: SavedAddress) => void;
  onDeleteAddress: (id: string) => void;
  onSetDefaultAddress: (id: string) => void;
  onOpenProduct: (product: Product) => void;
  onAddSavedToCart: (product: Product) => void;
  onRemoveSaved: (productId: string, productName: string) => void;
  onOpenAdmin: () => void;
  onLogout: () => void;
}

export function AccountScreen({
  userProfile,
  addresses,
  savedProducts,
  onUpdateProfile,
  onTopUpWallet,
  onAddAddress,
  onEditAddress,
  onDeleteAddress,
  onSetDefaultAddress,
  onOpenProduct,
  onAddSavedToCart,
  onRemoveSaved,
  onOpenAdmin,
  onLogout,
}: AccountScreenProps) {
  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [notifications, setNotifications] = useState(userProfile.notificationsEnabled);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(name, email, notifications);
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-28">
      <header className="sticky top-0 z-20 bg-[#5D9923] text-white shadow-sm">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3.5">
          <div>
            <h1 className="font-display text-lg font-extrabold">My Account</h1>
            <p className="text-xs text-white/85">
              {userProfile.name} &middot; +91 {userProfile.phone}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#437416] px-3 py-2 text-xs font-extrabold text-white hover:bg-[#355D11]"
            >
              <Shield className="h-3.5 w-3.5 text-[#FACC15]" />
              Admin Console
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1 rounded-xl bg-white/15 px-3 py-2 text-xs font-bold text-white hover:bg-white/25"
            >
              <LogOut className="h-3.5 w-3.5" />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl space-y-5 px-4 pt-5">
        {/* QuickKart Wallet Card */}
        <section className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#5D9923] to-[#284D09] p-5 text-white shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-white/85">
                <Wallet className="h-4 w-4 text-[#FACC15]" />
                QuickKart Wallet Balance
              </div>
              <div
                data-testid="wallet-balance"
                className="mt-1 font-display text-3xl font-extrabold"
              >
                {formatInr(userProfile.walletBalance)}
              </div>
              <p className="mt-1 text-xs text-white/80">
                Instant 1-tap checkout &amp; zero payment failures
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[200, 500, 1000].map((amt) => (
                <button
                  key={amt}
                  type="button"
                  onClick={() => onTopUpWallet(amt)}
                  className="rounded-xl bg-[#FACC15] px-3.5 py-2 text-xs font-extrabold text-[#284D09] shadow-xs transition hover:bg-yellow-300"
                >
                  +₹{amt}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Profile Preferences */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
          <h2 className="mb-3 flex items-center gap-2 font-display text-base font-extrabold text-[#1F2937]">
            <User className="h-4 w-4 text-[#5D9923]" />
            Profile Details
          </h2>
          <form onSubmit={handleSaveProfile} className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="profile-name"
                  className="mb-1 block text-xs font-semibold text-gray-600"
                >
                  Full Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#5D9923] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="profile-email"
                  className="mb-1 block text-xs font-semibold text-gray-600"
                >
                  Email Address
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#5D9923] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <label className="flex items-center gap-2 text-xs font-semibold text-[#374151]">
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={(e) => setNotifications(e.target.checked)}
                  className="h-4 w-4 accent-[#5D9923]"
                />
                Enable order status &amp; price-drop alerts
              </label>
              <button
                type="submit"
                className="rounded-xl bg-[#5D9923] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#437416]"
              >
                Save Profile
              </button>
            </div>
          </form>
        </section>

        {/* Saved For Later */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
          <h2 className="mb-3 flex items-center gap-2 font-display text-base font-extrabold text-[#1F2937]">
            <Bookmark className="h-4 w-4 text-[#5D9923]" />
            Saved For Later ({savedProducts.length})
          </h2>

          {savedProducts.length === 0 ? (
            <p className="text-xs text-[#6B7280]">
              Tap &ldquo;Save For Later&rdquo; on any product page to keep a quick wishlist here.
            </p>
          ) : (
            <div className="divide-y divide-gray-100">
              {savedProducts.map((prod) => {
                const v = getDefaultVariant(prod);
                return (
                  <div key={prod.id} className="flex items-center gap-3 py-3">
                    <button
                      type="button"
                      onClick={() => onOpenProduct(prod)}
                      aria-label={`View saved product ${prod.name}`}
                    >
                      <ProductVisual
                        name={prod.name}
                        imageKey={prod.imageKey}
                        colorHex={prod.colorHex}
                        size="sm"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onOpenProduct(prod)}
                        className="truncate text-left text-sm font-bold text-[#1F2937] hover:text-[#5D9923]"
                      >
                        {prod.name}
                      </button>
                      <div className="text-xs font-semibold text-[#6B7280]">
                        {v.label} &middot; {formatInr(v.sellingPrice)}
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onAddSavedToCart(prod)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#EEF7E5] px-2.5 py-1.5 text-xs font-extrabold text-[#437416] hover:bg-[#5D9923] hover:text-white"
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        Add
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveSaved(prod.id, prod.name)}
                        aria-label={`Remove ${prod.name} from saved`}
                        className="rounded-lg p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>

        {/* Saved Addresses */}
        <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#1F2937]">
              <MapPin className="h-4 w-4 text-[#5D9923]" />
              Saved Addresses ({addresses.length})
            </h2>
            <button
              type="button"
              onClick={onAddAddress}
              className="inline-flex items-center gap-1 rounded-xl bg-[#EEF7E5] px-3 py-1.5 text-xs font-extrabold text-[#437416] hover:bg-[#5D9923] hover:text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              Add Address
            </button>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {addresses.map((addr) => (
              <div
                key={addr.id}
                className={`rounded-2xl border p-4 ${
                  addr.isDefault ? 'border-[#5D9923] bg-[#EEF7E5]/50' : 'border-gray-200 bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-extrabold text-[#1F2937]">{addr.label}</span>
                    {addr.isDefault && (
                      <span className="inline-flex items-center gap-0.5 rounded bg-[#5D9923] px-1.5 py-0.5 text-[10px] font-bold text-white">
                        <CheckCircle2 className="h-2.5 w-2.5" />
                        DEFAULT
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => onEditAddress(addr)}
                      aria-label={`Edit address ${addr.label}`}
                      className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </button>
                    {addresses.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onDeleteAddress(addr.id)}
                        aria-label={`Delete address ${addr.label}`}
                        className="rounded-lg p-1.5 text-gray-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
                <p className="mt-1 text-xs text-[#4B5563]">{addressShortSummary(addr)}</p>
                <p className="mt-0.5 text-[11px] font-semibold text-[#6B7280]">
                  {addr.recipientName} &middot; +91 {addr.phone}
                </p>
                {!addr.isDefault && (
                  <button
                    type="button"
                    onClick={() => onSetDefaultAddress(addr.id)}
                    className="mt-2 text-xs font-extrabold text-[#5D9923] hover:underline"
                  >
                    Set as Default
                  </button>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
