import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Edit3,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { SHOP_CATEGORY_GROUPS } from '../data/taxonomy';
import {
  ORDER_STATUS_LABELS,
  type Brand,
  type Category,
  type DeliverySlot,
  type OrderRecord,
  type OrderStatus,
  type Product,
  type StoreConfig,
} from '../types/models';
import { formatDateTime, formatInr, getDefaultVariant } from '../utils/format';

type AdminTab = 'products' | 'categories' | 'brands' | 'orders' | 'delivery';

const ALL_STATUSES: OrderStatus[] = [
  'PLACED',
  'PACKING',
  'OUT_FOR_DELIVERY',
  'DELIVERED',
  'CANCELLED',
];

interface AdminScreenProps {
  products: Product[];
  categories: Category[];
  brands: Brand[];
  orders: OrderRecord[];
  deliverySlots: DeliverySlot[];
  storeConfig: StoreConfig;
  onBack: () => void;
  onSaveProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onSaveCategory: (category: Category) => void;
  onDeleteCategory: (categoryId: string) => void;
  onSaveBrand: (brand: Brand) => void;
  onDeleteBrand: (brandId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onSaveStoreConfig: (config: StoreConfig) => void;
  onSaveDeliverySlot: (slot: DeliverySlot) => void;
  onDeleteDeliverySlot: (slotId: string) => void;
}

export function AdminScreen({
  products,
  categories,
  brands,
  orders,
  deliverySlots,
  storeConfig,
  onBack,
  onSaveProduct,
  onDeleteProduct,
  onSaveCategory,
  onDeleteCategory,
  onSaveBrand,
  onDeleteBrand,
  onUpdateOrderStatus,
  onSaveStoreConfig,
  onSaveDeliverySlot,
  onDeleteDeliverySlot,
}: AdminScreenProps) {
  const [tab, setTab] = useState<AdminTab>('products');
  const [prodSearch, setProdSearch] = useState('');

  // Modal states
  const [editingProduct, setEditingProduct] = useState<Product | 'new' | null>(null);
  const [editingCategory, setEditingCategory] = useState<Category | 'new' | null>(null);
  const [editingBrand, setEditingBrand] = useState<Brand | 'new' | null>(null);
  const [editingSlot, setEditingSlot] = useState<DeliverySlot | 'new' | null>(null);

  // Store Config draft
  const [feeDraft, setFeeDraft] = useState(String(storeConfig.baseDeliveryFee));
  const [thresholdDraft, setThresholdDraft] = useState(String(storeConfig.freeDeliveryThreshold));
  const [etaDraft, setEtaDraft] = useState(String(storeConfig.etaMinutes));
  const [promoDraft, setPromoDraft] = useState(storeConfig.promoBannerText);

  const filteredProducts = useMemo(() => {
    const q = prodSearch.trim().toLowerCase();
    if (!q) return products.slice(0, 40);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.subBrand.toLowerCase().includes(q) ||
          p.shopCategory.toLowerCase().includes(q)
      )
      .slice(0, 40);
  }, [products, prodSearch]);

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveStoreConfig({
      baseDeliveryFee: Math.max(0, Number(feeDraft) || 0),
      freeDeliveryThreshold: Math.max(0, Number(thresholdDraft) || 0),
      etaMinutes: Math.max(5, Number(etaDraft) || 10),
      promoBannerText: promoDraft.trim(),
    });
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-16">
      <header className="sticky top-0 z-20 bg-[#1F2937] text-white shadow-sm">
        <div className="mx-auto max-w-6xl px-4 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={onBack}
                aria-label="Exit Admin Console"
                className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h1 className="font-display text-lg font-extrabold">
                  QuickKart Admin Console
                </h1>
                <p className="text-xs text-gray-300">
                  Manage catalog ({products.length} SKUs), orders, pricing &amp; delivery slots
                </p>
              </div>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Admin sections"
            className="mt-3 flex gap-2 overflow-x-auto pb-1"
          >
            {(
              [
                ['products', `Products (${products.length})`],
                ['categories', `Categories (${categories.length})`],
                ['brands', `Brands (${brands.length})`],
                ['orders', `Orders (${orders.length})`],
                ['delivery', 'Delivery & Slots'],
              ] as [AdminTab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                role="tab"
                aria-selected={tab === id}
                type="button"
                onClick={() => setTab(id)}
                className={`shrink-0 rounded-xl px-3.5 py-2 text-xs font-extrabold transition ${
                  tab === id
                    ? 'bg-[#5D9923] text-white shadow-xs'
                    : 'bg-white/10 text-gray-200 hover:bg-white/20'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 pt-5">
        {/* PRODUCTS TAB */}
        {tab === 'products' && (
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative min-w-[220px] flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                <input
                  type="search"
                  aria-label="Search admin products"
                  value={prodSearch}
                  onChange={(e) => setProdSearch(e.target.value)}
                  placeholder="Search products to edit or restock..."
                  className="w-full rounded-xl border border-gray-300 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-[#5D9923] focus:outline-none"
                />
              </div>
              <button
                type="button"
                onClick={() => setEditingProduct('new')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5D9923] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#437416]"
              >
                <Plus className="h-4 w-4" />
                Add Product
              </button>
            </div>

            <div className="divide-y divide-gray-100 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs">
              {filteredProducts.map((p) => {
                const v = getDefaultVariant(p);
                return (
                  <div
                    key={p.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-extrabold text-[#1F2937]">
                        {p.name}
                      </div>
                      <div className="text-xs text-[#6B7280]">
                        {p.subBrand || p.shopCategory} &middot; {p.variants.length} pack(s) &middot;{' '}
                        <strong>{formatInr(v.sellingPrice)}</strong> (MRP {formatInr(v.mrp)})
                        &middot; Stock: {v.stock}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingProduct(p)}
                        aria-label={`Edit ${p.name}`}
                        className="rounded-lg border border-gray-200 p-2 text-gray-600 hover:bg-gray-50"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteProduct(p.id)}
                        aria-label={`Delete ${p.name}`}
                        className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* CATEGORIES TAB */}
        {tab === 'categories' && (
          <section className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setEditingCategory('new')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5D9923] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#437416]"
              >
                <Plus className="h-4 w-4" />
                Add Category
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-xs"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-extrabold text-[#1F2937]">{c.name}</div>
                    <div className="truncate text-xs text-[#6B7280]">{c.subtitle}</div>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      onClick={() => setEditingCategory(c)}
                      aria-label={`Edit category ${c.name}`}
                      className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCategory(c.id)}
                      aria-label={`Delete category ${c.name}`}
                      className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* BRANDS TAB */}
        {tab === 'brands' && (
          <section className="space-y-4">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setEditingBrand('new')}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#5D9923] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#437416]"
              >
                <Plus className="h-4 w-4" />
                Add Manufacturer
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {brands.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-gray-200 bg-white p-4 shadow-xs"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-extrabold text-[#1F2937]">{b.name}</div>
                    <div className="truncate text-xs text-[#6B7280]">{b.tagline}</div>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      type="button"
                      onClick={() => setEditingBrand(b)}
                      aria-label={`Edit brand ${b.name}`}
                      className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteBrand(b.id)}
                      aria-label={`Delete brand ${b.name}`}
                      className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ORDERS TAB */}
        {tab === 'orders' && (
          <section className="space-y-3">
            {orders.map((order) => (
              <div
                key={order.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-xs"
              >
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-extrabold text-[#1F2937]">
                    Order #{order.id} &middot; {formatInr(order.grandTotal)}
                  </div>
                  <div className="text-xs text-[#6B7280]">
                    {formatDateTime(order.createdAtMillis)} &middot; {order.items.length} item(s)
                    &middot; {order.paymentMethodLabel}
                  </div>
                  <div className="mt-1 truncate text-xs text-[#4B5563]">
                    {order.addressSnapshot}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor={`status-${order.id}`}
                    className="mb-1 block text-[10px] font-bold uppercase text-[#6B7280]"
                  >
                    Order Status
                  </label>
                  <select
                    id={`status-${order.id}`}
                    value={order.status}
                    onChange={(e) =>
                      onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                    }
                    className="rounded-xl border border-gray-300 bg-[#F4F6F8] px-3 py-2 text-xs font-bold text-[#1F2937] focus:border-[#5D9923] focus:outline-none"
                  >
                    {ALL_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {ORDER_STATUS_LABELS[st]}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* DELIVERY & SLOTS TAB */}
        {tab === 'delivery' && (
          <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <form
              onSubmit={handleSaveConfig}
              className="space-y-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs"
            >
              <h2 className="font-display text-base font-extrabold text-[#1F2937]">
                Store Delivery Configuration
              </h2>
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="cfg-fee"
                    className="mb-1 block text-xs font-semibold text-gray-600"
                  >
                    Base Fee (₹)
                  </label>
                  <input
                    id="cfg-fee"
                    type="number"
                    value={feeDraft}
                    onChange={(e) => setFeeDraft(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cfg-threshold"
                    className="mb-1 block text-xs font-semibold text-gray-600"
                  >
                    Free Above (₹)
                  </label>
                  <input
                    id="cfg-threshold"
                    type="number"
                    value={thresholdDraft}
                    onChange={(e) => setThresholdDraft(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="cfg-eta"
                    className="mb-1 block text-xs font-semibold text-gray-600"
                  >
                    ETA (mins)
                  </label>
                  <input
                    id="cfg-eta"
                    type="number"
                    value={etaDraft}
                    onChange={(e) => setEtaDraft(e.target.value)}
                    className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cfg-promo"
                  className="mb-1 block text-xs font-semibold text-gray-600"
                >
                  Top Promo Banner Text
                </label>
                <input
                  id="cfg-promo"
                  type="text"
                  value={promoDraft}
                  onChange={(e) => setPromoDraft(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
                />
              </div>

              <button
                type="submit"
                className="rounded-xl bg-[#5D9923] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#437416]"
              >
                Save Delivery Settings
              </button>
            </form>

            <div className="space-y-3 rounded-2xl border border-gray-200 bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-extrabold text-[#1F2937]">
                  Delivery Slots ({deliverySlots.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setEditingSlot('new')}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#EEF7E5] px-3 py-1.5 text-xs font-extrabold text-[#437416]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Slot
                </button>
              </div>
              <div className="space-y-2.5">
                {deliverySlots.map((slot) => (
                  <div
                    key={slot.id}
                    className="flex items-center justify-between rounded-xl border border-gray-200 p-3"
                  >
                    <div>
                      <div className="text-sm font-extrabold text-[#1F2937]">{slot.label}</div>
                      <div className="text-xs text-[#6B7280]">
                        {slot.timeRange} &middot;{' '}
                        {slot.fee > 0 ? `+${formatInr(slot.fee)}` : 'FREE'} &middot;{' '}
                        {slot.isEnabled ? 'Active' : 'Disabled'}
                      </div>
                    </div>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setEditingSlot(slot)}
                        aria-label={`Edit slot ${slot.label}`}
                        className="rounded-lg p-1.5 text-gray-600 hover:bg-gray-100"
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteDeliverySlot(slot.id)}
                        aria-label={`Delete slot ${slot.label}`}
                        className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Product Modal */}
      {editingProduct !== null && (
        <ProductEditModal
          initial={editingProduct === 'new' ? null : editingProduct}
          categories={categories}
          brands={brands}
          onSave={(prod) => {
            onSaveProduct(prod);
            setEditingProduct(null);
          }}
          onClose={() => setEditingProduct(null)}
        />
      )}

      {/* Category Modal */}
      {editingCategory !== null && (
        <SimpleCategoryModal
          initial={editingCategory === 'new' ? null : editingCategory}
          onSave={(cat) => {
            onSaveCategory(cat);
            setEditingCategory(null);
          }}
          onClose={() => setEditingCategory(null)}
        />
      )}

      {/* Brand Modal */}
      {editingBrand !== null && (
        <SimpleBrandModal
          initial={editingBrand === 'new' ? null : editingBrand}
          onSave={(brand) => {
            onSaveBrand(brand);
            setEditingBrand(null);
          }}
          onClose={() => setEditingBrand(null)}
        />
      )}

      {/* Delivery Slot Modal */}
      {editingSlot !== null && (
        <SimpleSlotModal
          initial={editingSlot === 'new' ? null : editingSlot}
          onSave={(slot) => {
            onSaveDeliverySlot(slot);
            setEditingSlot(null);
          }}
          onClose={() => setEditingSlot(null)}
        />
      )}
    </div>
  );
}

function ProductEditModal({
  initial,
  categories,
  brands,
  onSave,
  onClose,
}: {
  initial: Product | null;
  categories: Category[];
  brands: Brand[];
  onSave: (p: Product) => void;
  onClose: () => void;
}) {
  const baseVar = initial?.variants[0];
  const [name, setName] = useState(initial?.name ?? '');
  const [description, setDescription] = useState(
    initial?.description ?? 'Fresh quality product delivered in 10 minutes.'
  );
  const [categoryId, setCategoryId] = useState(initial?.categoryId ?? categories[0]?.id ?? '');
  const [brandId, setBrandId] = useState(initial?.brandId ?? brands[0]?.id ?? '');
  const [subBrand, setSubBrand] = useState(initial?.subBrand ?? '');
  const [shopCategory, setShopCategory] = useState(
    initial?.shopCategory ?? SHOP_CATEGORY_GROUPS[2].title
  );
  const [subCategory, setSubCategory] = useState(initial?.subCategory ?? 'Dals & Pulses');
  const [packLabel, setPackLabel] = useState(baseVar?.label ?? '500 g');
  const [mrp, setMrp] = useState(String(baseVar?.mrp ?? 100));
  const [sellingPrice, setSellingPrice] = useState(String(baseVar?.sellingPrice ?? 85));
  const [stock, setStock] = useState(String(baseVar?.stock ?? 25));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    const mrpVal = Math.max(1, Number(mrp) || 100);
    const sellVal = Math.max(1, Math.min(mrpVal, Number(sellingPrice) || mrpVal));
    const stockVal = Math.max(0, Number(stock) || 0);
    const updatedVariants = initial
      ? initial.variants.map((v, idx) =>
          idx === 0
            ? { ...v, label: packLabel.trim() || v.label, mrp: mrpVal, sellingPrice: sellVal, stock: stockVal }
            : v
        )
      : [
          {
            id: `var_${Date.now()}`,
            label: packLabel.trim() || '1 unit',
            mrp: mrpVal,
            sellingPrice: sellVal,
            marginPercent: 18,
            stock: stockVal,
          },
        ];

    onSave({
      id: initial?.id ?? `prod_custom_${Date.now()}`,
      name: name.trim(),
      description: description.trim(),
      categoryId,
      brandId,
      subBrand: subBrand.trim(),
      shopCategory,
      subCategory: subCategory.trim(),
      isVeg: initial?.isVeg ?? true,
      imageKey: initial?.imageKey ?? 'staples',
      colorHex: initial?.colorHex ?? '#EEF7E5',
      rating: initial?.rating ?? 4.6,
      reviewCount: initial?.reviewCount ?? 42,
      isFeatured: initial?.isFeatured ?? true,
      variants: updatedVariants,
      reviews: initial?.reviews ?? [],
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={initial ? 'Edit Product' : 'Add Product'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <h2 className="font-display text-lg font-extrabold text-[#1F2937]">
            {initial ? 'Edit Product' : 'Add New Product'}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close product dialog">
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        <div className="max-h-[70vh] space-y-3 overflow-y-auto px-5 py-4 text-xs">
          <div>
            <label className="mb-1 block font-semibold text-gray-600">Product Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-semibold text-gray-600">Category</label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-gray-600">Manufacturer</label>
              <select
                value={brandId}
                onChange={(e) => setBrandId(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
              >
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block font-semibold text-gray-600">Department</label>
              <select
                value={shopCategory}
                onChange={(e) => setShopCategory(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
              >
                {SHOP_CATEGORY_GROUPS.map((g) => (
                  <option key={g.id} value={g.title}>
                    {g.title}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block font-semibold text-gray-600">Sub-Brand</label>
              <input
                type="text"
                value={subBrand}
                onChange={(e) => setSubBrand(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            <div>
              <label className="mb-1 block font-semibold text-gray-600">Pack</label>
              <input
                type="text"
                value={packLabel}
                onChange={(e) => setPackLabel(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-2.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-gray-600">MRP (₹)</label>
              <input
                type="number"
                value={mrp}
                onChange={(e) => setMrp(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-2.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-gray-600">Price (₹)</label>
              <input
                type="number"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-2.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block font-semibold text-gray-600">Stock</label>
              <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
                className="w-full rounded-xl border border-gray-300 px-2.5 py-2 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block font-semibold text-gray-600">Aisle / Subcategory</label>
            <input
              type="text"
              value={subCategory}
              onChange={(e) => setSubCategory(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="mb-1 block font-semibold text-gray-600">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex gap-3 border-t border-gray-200 px-5 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-300 py-2.5 text-sm font-bold text-gray-700"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-xl bg-[#5D9923] py-2.5 text-sm font-extrabold text-white hover:bg-[#437416]"
          >
            Save Product
          </button>
        </div>
      </form>
    </div>
  );
}

function SimpleCategoryModal({
  initial,
  onSave,
  onClose,
}: {
  initial: Category | null;
  onSave: (c: Category) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [subtitle, setSubtitle] = useState(initial?.subtitle ?? '');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={initial ? 'Edit Category' : 'Add Category'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          onSave({
            id: initial?.id ?? `cat_${Date.now()}`,
            name: name.trim(),
            subtitle: subtitle.trim() || 'Fresh essentials',
            iconKey: initial?.iconKey ?? 'staples',
            colorHex: initial?.colorHex ?? '#EEF7E5',
            sortOrder: initial?.sortOrder ?? 99,
          });
        }}
        className="w-full max-w-md rounded-3xl bg-white p-5 shadow-2xl"
      >
        <h2 className="font-display text-lg font-extrabold text-[#1F2937]">
          {initial ? 'Edit Category' : 'Add Category'}
        </h2>
        <div className="mt-4 space-y-3">
          <input
            type="text"
            required
            placeholder="Category Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Subtitle"
            value={subtitle}
            onChange={(e) => setSubtitle(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-300 py-2.5 text-sm font-bold"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-xl bg-[#5D9923] py-2.5 text-sm font-extrabold text-white"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

function SimpleBrandModal({
  initial,
  onSave,
  onClose,
}: {
  initial: Brand | null;
  onSave: (b: Brand) => void;
  onClose: () => void;
}) {
  const [name, setName] = useState(initial?.name ?? '');
  const [tagline, setTagline] = useState(initial?.tagline ?? '');
  const [badgeText, setBadgeText] = useState(initial?.badgeText ?? 'Trusted Brand');

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={initial ? 'Edit Brand' : 'Add Brand'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!name.trim()) return;
          onSave({
            id: initial?.id ?? `brand_${Date.now()}`,
            name: name.trim(),
            tagline: tagline.trim() || 'Quality household products',
            badgeText: badgeText.trim(),
            colorHex: initial?.colorHex ?? '#5D9923',
            logoUrl: initial?.logoUrl ?? '',
          });
        }}
        className="w-full max-w-md rounded-3xl bg-white p-5 shadow-2xl"
      >
        <h2 className="font-display text-lg font-extrabold text-[#1F2937]">
          {initial ? 'Edit Manufacturer' : 'Add Manufacturer'}
        </h2>
        <div className="mt-4 space-y-3">
          <input
            type="text"
            required
            placeholder="Manufacturer Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Tagline"
            value={tagline}
            onChange={(e) => setTagline(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            placeholder="Badge Text"
            value={badgeText}
            onChange={(e) => setBadgeText(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
          />
        </div>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-300 py-2.5 text-sm font-bold"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-xl bg-[#5D9923] py-2.5 text-sm font-extrabold text-white"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  );
}

function SimpleSlotModal({
  initial,
  onSave,
  onClose,
}: {
  initial: DeliverySlot | null;
  onSave: (s: DeliverySlot) => void;
  onClose: () => void;
}) {
  const [label, setLabel] = useState(initial?.label ?? '');
  const [timeRange, setTimeRange] = useState(initial?.timeRange ?? '');
  const [fee, setFee] = useState(String(initial?.fee ?? 0));
  const [isExpress, setIsExpress] = useState(initial?.isExpress ?? false);
  const [isEnabled, setIsEnabled] = useState(initial?.isEnabled ?? true);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={initial ? 'Edit Delivery Slot' : 'Add Delivery Slot'}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          if (!label.trim() || !timeRange.trim()) return;
          onSave({
            id: initial?.id ?? `slot_${Date.now()}`,
            label: label.trim(),
            timeRange: timeRange.trim(),
            fee: Math.max(0, Number(fee) || 0),
            isExpress,
            isEnabled,
          });
        }}
        className="w-full max-w-md rounded-3xl bg-white p-5 shadow-2xl"
      >
        <h2 className="font-display text-lg font-extrabold text-[#1F2937]">
          {initial ? 'Edit Delivery Slot' : 'Add Delivery Slot'}
        </h2>
        <div className="mt-4 space-y-3">
          <input
            type="text"
            required
            placeholder="Slot Label (e.g. Evening Express)"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="text"
            required
            placeholder="Time Range (e.g. 5:00 PM - 7:00 PM)"
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
          />
          <input
            type="number"
            placeholder="Extra Fee (₹)"
            value={fee}
            onChange={(e) => setFee(e.target.value)}
            className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm"
          />
          <div className="flex gap-4 text-xs font-semibold text-gray-700">
            <label className="flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={isExpress}
                onChange={(e) => setIsExpress(e.target.checked)}
                className="accent-[#5D9923]"
              />
              Express Badge
            </label>
            <label className="flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={isEnabled}
                onChange={(e) => setIsEnabled(e.target.checked)}
                className="accent-[#5D9923]"
              />
              Active
            </label>
          </div>
        </div>
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-300 py-2.5 text-sm font-bold"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex-1 rounded-xl bg-[#5D9923] py-2.5 text-sm font-extrabold text-white"
          >
            Save Slot
          </button>
        </div>
      </form>
    </div>
  );
}
