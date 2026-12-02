import React, { useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Clock,
  MapPin,
  Menu,
  Search,
  Shield,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BrandVisualIcon,
  CategoryIcon,
  QuickKartLogoBadge,
} from '../components/ProductArtwork';
import { ProductCard } from '../components/ProductCard';
import {
  HOME_SUMMARY_CATEGORIES,
  SHOP_CATEGORY_GROUPS,
  type HomeShopCategoryTile,
} from '../data/taxonomy';
import type {
  Brand,
  CartItem,
  OrderRecord,
  Product,
  SavedAddress,
  StoreConfig,
} from '../types/models';
import { addressShortSummary } from '../utils/format';

interface HomeScreenProps {
  products: Product[];
  brands: Brand[];
  orders: OrderRecord[];
  cartItems: CartItem[];
  activeAddress?: SavedAddress;
  storeConfig: StoreConfig;
  notifySet: Set<string>;
  activeFilterCount: number;
  onOpenAddressPicker: () => void;
  onOpenSearchCatalog: (initialQuery?: string) => void;
  onOpenFilterModal: () => void;
  onOpenShopByCategory: () => void;
  onOpenShopCategoryProducts: (shopCategory: string, subCategory?: string | null) => void;
  onOpenAllManufacturers: () => void;
  onOpenManufacturer: (brandId: string) => void;
  onOpenProduct: (product: Product) => void;
  onOpenAdmin: () => void;
  onOpenOrders: () => void;
  onOpenAccount: () => void;
  onAdd: (product: Product, variantId: string) => void;
  onIncrement: (product: Product, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  onNotify: (product: Product) => void;
}

const HERO_BANNERS = [
  {
    id: 'fresh',
    title: 'Farm-Fresh Produce in 10 Mins',
    subtitle: 'Hand-picked vegetables, seasonal fruits & herbs delivered crisp',
    cta: 'Shop Fruits & Veggies',
    image: '/assets/quickkart/img_banner_fresh.jpg',
    shopCategory: 'Fruits & Vegetables',
    accent: 'from-[#1B4311]/90 via-[#284D09]/70 to-transparent',
  },
  {
    id: 'dairy',
    title: 'Morning Dairy & Bakery Staples',
    subtitle: 'Fresh milk, Amul butter, paneer & oven-warm breads before breakfast',
    cta: 'Shop Dairy & Bakery',
    image: '/assets/quickkart/img_banner_dairy.jpg',
    shopCategory: 'Bakery, Cake, Dairy & Fresh, Frozen',
    accent: 'from-[#1E3A5F]/90 via-[#1E3A5F]/65 to-transparent',
  },
  {
    id: 'snacks',
    title: 'Chai-Time Snacks & Beverages',
    subtitle: 'Up to 30% OFF on namkeen, biscuits, instant noodles & cold drinks',
    cta: 'Explore Snacks',
    image: '/assets/quickkart/img_banner_snacks.jpg',
    shopCategory: 'Snacks & Branded Foods',
    accent: 'from-[#7C2D12]/90 via-[#9A3412]/65 to-transparent',
  },
];

const PAST_ORDER_TABS = [
  { id: 'all', label: 'All Picks', shopCategory: null },
  { id: 'foodgrains', label: 'Staples & Dal', shopCategory: 'Foodgrains, Oil & Masala' },
  { id: 'dairy', label: 'Dairy & Bakery', shopCategory: 'Bakery, Cake, Dairy & Fresh, Frozen' },
  { id: 'fruits', label: 'Fruits & Veg', shopCategory: 'Fruits & Vegetables' },
  { id: 'snacks', label: 'Snacks', shopCategory: 'Snacks & Branded Foods' },
  { id: 'beverages', label: 'Beverages', shopCategory: 'Beverages' },
  { id: 'cleaning', label: 'Home Care', shopCategory: 'Cleaning & Household' },
];

export function HomeScreen({
  products,
  brands,
  orders,
  cartItems,
  activeAddress,
  storeConfig,
  notifySet,
  activeFilterCount,
  onOpenAddressPicker,
  onOpenSearchCatalog,
  onOpenFilterModal,
  onOpenShopByCategory,
  onOpenShopCategoryProducts,
  onOpenAllManufacturers,
  onOpenManufacturer,
  onOpenProduct,
  onOpenAdmin,
  onOpenOrders,
  onOpenAccount,
  onAdd,
  onIncrement,
  onDecrement,
  onNotify,
}: HomeScreenProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [selectedPastTab, setSelectedPastTab] = useState<string>('all');
  const [categorySearch, setCategorySearch] = useState('');
  const [brandSearch, setBrandSearch] = useState('');
  const [quickSearch, setQuickSearch] = useState('');

  const brandMap = useMemo(() => new Map(brands.map((b) => [b.id, b])), [brands]);

  // Build "Based on your Past Orders" prioritized list
  const pastOrderProductIds = useMemo(() => {
    const ids = new Set<string>();
    orders.forEach((o) => o.items.forEach((i) => ids.add(i.productId)));
    return ids;
  }, [orders]);

  const pastOrderProducts = useMemo(() => {
    const activeTab = PAST_ORDER_TABS.find((t) => t.id === selectedPastTab);
    const pool = activeTab?.shopCategory
      ? products.filter((p) => p.shopCategory === activeTab.shopCategory)
      : products;

    const prioritized = [
      ...pool.filter((p) => pastOrderProductIds.has(p.id)),
      ...pool.filter((p) => !pastOrderProductIds.has(p.id) && p.isFeatured),
      ...pool.filter((p) => !pastOrderProductIds.has(p.id) && !p.isFeatured),
    ];
    return prioritized.slice(0, 12);
  }, [products, pastOrderProductIds, selectedPastTab]);

  const filteredHomeCategories = useMemo(() => {
    const q = categorySearch.trim().toLowerCase();
    if (!q) return HOME_SUMMARY_CATEGORIES;
    return HOME_SUMMARY_CATEGORIES.filter(
      (c) =>
        c.label.toLowerCase().includes(q) || c.shopCategoryTitle.toLowerCase().includes(q)
    );
  }, [categorySearch]);

  const filteredHomeBrands = useMemo(() => {
    const q = brandSearch.trim().toLowerCase();
    const list = q
      ? brands.filter(
          (b) => b.name.toLowerCase().includes(q) || b.tagline.toLowerCase().includes(q)
        )
      : brands;
    return list.slice(0, 12);
  }, [brands, brandSearch]);

  const activeBanner = HERO_BANNERS[heroIndex];

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onOpenSearchCatalog(quickSearch);
  };

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-28">
      {/* Slide-out Navigation Drawer */}
      {drawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          className="fixed inset-0 z-50 flex bg-black/50"
        >
          <div className="flex h-full w-80 max-w-[85vw] flex-col bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-[#5D9923] px-5 py-4 text-white">
              <QuickKartLogoBadge compact />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation drawer"
                className="rounded-lg p-1.5 hover:bg-white/15"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto p-4">
              <div className="mb-2 px-2 text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                Quick Links
              </div>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenShopByCategory();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-[#1F2937] hover:bg-[#EEF7E5]"
                >
                  <span>All 16 Departments</span>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenAllManufacturers();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-[#1F2937] hover:bg-[#EEF7E5]"
                >
                  <span>All {brands.length} Manufacturers</span>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenOrders();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-[#1F2937] hover:bg-[#EEF7E5]"
                >
                  <span>Past Orders ({orders.length})</span>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenAccount();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-[#1F2937] hover:bg-[#EEF7E5]"
                >
                  <span>Wallet, Saved &amp; Addresses</span>
                  <ChevronRight className="h-4 w-4 text-gray-400" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    onOpenAdmin();
                  }}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-bold text-[#437416] hover:bg-[#EEF7E5]"
                >
                  <span className="inline-flex items-center gap-2">
                    <Shield className="h-4 w-4" />
                    Store Admin Console
                  </span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <div className="mb-2 mt-5 px-2 text-[11px] font-extrabold uppercase tracking-wider text-[#6B7280]">
                Shop Departments
              </div>
              <div className="space-y-0.5">
                {SHOP_CATEGORY_GROUPS.map((grp) => (
                  <button
                    key={grp.id}
                    type="button"
                    onClick={() => {
                      setDrawerOpen(false);
                      onOpenShopCategoryProducts(grp.title, null);
                    }}
                    className="flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold text-[#374151] hover:bg-[#F4F6F8]"
                  >
                    <CategoryIcon iconKey={grp.iconKey} className="h-4 w-4 shrink-0 text-[#5D9923]" />
                    <span className="truncate">{grp.title}</span>
                  </button>
                ))}
              </div>
            </nav>
          </div>
          <button
            type="button"
            aria-label="Dismiss drawer backdrop"
            onClick={() => setDrawerOpen(false)}
            className="flex-1 cursor-default"
          />
        </div>
      )}

      {/* Sticky QuickGreen Header */}
      <header className="sticky top-0 z-30 bg-[#5D9923] text-white shadow-md">
        <div className="mx-auto max-w-6xl px-4 pb-3.5 pt-3">
          {/* Top Row: Menu, Delivery ETA + Address Picker, Admin */}
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white hover:bg-white/25"
              >
                <Menu className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={onOpenAddressPicker}
                aria-label="Change delivery address"
                className="min-w-0 text-left focus:outline-none"
              >
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#FACC15] px-1.5 py-0.5 text-[11px] font-extrabold text-[#284D09]">
                    <Clock className="h-3 w-3" />
                    {storeConfig.etaMinutes} MINS
                  </span>
                  <span className="font-display text-sm font-extrabold text-white">
                    {activeAddress?.label ?? 'Home'}
                  </span>
                  <ChevronDown className="h-4 w-4 text-white/90" />
                </div>
                <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-white/85">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">
                    {activeAddress
                      ? addressShortSummary(activeAddress)
                      : 'Select delivery location'}
                  </span>
                </p>
              </button>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <div className="hidden sm:block">
                <QuickKartLogoBadge compact />
              </div>
              <button
                type="button"
                onClick={onOpenAdmin}
                aria-label="Open Admin Console"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#437416] px-3 py-2 text-xs font-extrabold text-white shadow-xs transition hover:bg-[#355D11]"
              >
                <Shield className="h-3.5 w-3.5 text-[#FACC15]" />
                <span>Admin</span>
              </button>
            </div>
          </div>

          {/* Search Bar + Filter Trigger */}
          <form onSubmit={handleQuickSearchSubmit} className="mt-3 flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
              <input
                type="search"
                aria-label="Search groceries, brands, dal, milk, atta"
                value={quickSearch}
                onChange={(e) => setQuickSearch(e.target.value)}
                placeholder="Search 'Amul butter', 'Aashirvaad atta', 'toor dal', 'Maggi'..."
                className="w-full rounded-xl bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-[#1F2937] placeholder:text-gray-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>
            <button
              type="submit"
              className="hidden rounded-xl bg-[#FACC15] px-4 py-2.5 text-sm font-extrabold text-[#284D09] shadow-xs hover:bg-yellow-300 sm:inline-flex"
            >
              Search
            </button>
            <button
              type="button"
              onClick={onOpenFilterModal}
              aria-label="Open Filter and Sort"
              className="relative flex h-10 items-center gap-1.5 rounded-xl bg-white px-3 text-xs font-extrabold text-[#284D09] shadow-xs hover:bg-[#EEF7E5]"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#5D9923]" />
              <span className="hidden sm:inline">Filter</span>
              {activeFilterCount > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#5D9923] px-1 text-[10px] font-extrabold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </form>
        </div>

        {/* Promo Strip */}
        {storeConfig.promoBannerText && (
          <div className="bg-[#437416] px-4 py-1.5 text-center text-xs font-semibold text-white/95">
            <span className="inline-flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#FACC15]" />
              {storeConfig.promoBannerText}
            </span>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-6xl space-y-7 px-4 pt-5">
        {/* Hero Banner Carousel */}
        <section aria-label="Featured Offers">
          <div className="relative overflow-hidden rounded-3xl bg-gray-900 shadow-md">
            <img
              src={activeBanner.image}
              alt={activeBanner.title}
              className="h-52 w-full object-cover sm:h-64"
            />
            <div
              className={`absolute inset-0 flex flex-col justify-between bg-gradient-to-r p-5 sm:p-8 ${activeBanner.accent}`}
            >
              <div className="max-w-lg">
                <span className="inline-block rounded-lg bg-[#FACC15] px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#284D09]">
                  Express 10-Min Store
                </span>
                <h1 className="mt-2.5 font-display text-2xl font-extrabold leading-tight text-white sm:text-3xl">
                  {activeBanner.title}
                </h1>
                <p className="mt-1.5 text-xs font-medium text-white/90 sm:text-sm">
                  {activeBanner.subtitle}
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOpenShopCategoryProducts(activeBanner.shopCategory, null)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-extrabold text-[#284D09] shadow-sm transition hover:bg-[#EEF7E5] sm:text-sm"
                >
                  {activeBanner.cta}
                  <ChevronRight className="h-4 w-4" />
                </button>
                <div className="flex items-center gap-2">
                  {HERO_BANNERS.map((b, i) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setHeroIndex(i)}
                      aria-label={`Show banner: ${b.title}`}
                      className={`h-2.5 rounded-full transition-all ${
                        i === heroIndex ? 'w-7 bg-[#FACC15]' : 'w-2.5 bg-white/50 hover:bg-white/80'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Based on your Past Orders */}
        <section aria-labelledby="past-orders-heading">
          <div className="mb-3 flex items-end justify-between gap-2">
            <div>
              <h2
                id="past-orders-heading"
                className="font-display text-lg font-extrabold text-[#1F2937] sm:text-xl"
              >
                Based on your Past Orders
              </h2>
              <p className="text-xs text-[#6B7280]">
                Quick reorder picks from your recent baskets &amp; top-rated essentials
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenSearchCatalog('')}
              className="shrink-0 text-xs font-extrabold text-[#5D9923] hover:underline"
            >
              Browse All {products.length} Items
            </button>
          </div>

          {/* Horizontal Category Tabs */}
          <div
            role="tablist"
            aria-label="Past orders category filter"
            className="mb-3 flex gap-2 overflow-x-auto pb-1"
          >
            {PAST_ORDER_TABS.map((tab) => {
              const active = selectedPastTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setSelectedPastTab(tab.id)}
                  className={`shrink-0 rounded-xl border px-3.5 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'border-[#5D9923] bg-[#5D9923] text-white shadow-xs'
                      : 'border-gray-200 bg-white text-[#374151] hover:border-[#5D9923]/50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Horizontal Product Carousel */}
          <div className="flex gap-3 overflow-x-auto pb-2">
            {pastOrderProducts.map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                brand={brandMap.get(prod.brandId)}
                cartItems={cartItems}
                isNotified={notifySet.has(prod.id)}
                onProductClick={onOpenProduct}
                onAdd={onAdd}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                onNotify={onNotify}
                compact
              />
            ))}
          </div>
        </section>

        {/* Shop by Category (9-Tile Summary Grid + Live Search) */}
        <section aria-labelledby="shop-category-heading">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                id="shop-category-heading"
                className="font-display text-lg font-extrabold text-[#1F2937] sm:text-xl"
              >
                Shop by category
              </h2>
              <p className="text-xs text-[#6B7280]">
                16 departments &amp; 100+ curated grocery aisles
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
                <input
                  type="search"
                  aria-label="Filter home categories"
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  placeholder="Filter categories..."
                  className="w-40 rounded-xl border border-gray-200 bg-white py-1.5 pl-8 pr-2.5 text-xs font-medium text-[#1F2937] focus:border-[#5D9923] focus:outline-none sm:w-48"
                />
              </div>
              <button
                type="button"
                onClick={onOpenShopByCategory}
                className="inline-flex items-center gap-0.5 rounded-xl bg-[#EEF7E5] px-3 py-1.5 text-xs font-extrabold text-[#437416] hover:bg-[#5D9923] hover:text-white"
              >
                See All
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-9">
            {filteredHomeCategories.map((tile: HomeShopCategoryTile) => (
              <button
                key={tile.id}
                type="button"
                onClick={() =>
                  onOpenShopCategoryProducts(tile.shopCategoryTitle, tile.subCategory ?? null)
                }
                className="group flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-3 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-[#5D9923] hover:shadow-md"
              >
                <div
                  className="mb-2 flex h-12 w-12 items-center justify-center rounded-2xl text-[#284D09] transition group-hover:scale-105"
                  style={{ backgroundColor: tile.bgHex }}
                >
                  <CategoryIcon iconKey={tile.iconKey} className="h-6 w-6" />
                </div>
                <span className="line-clamp-2 text-[11px] font-bold leading-tight text-[#1F2937]">
                  {tile.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Shop by Manufacturer */}
        <section aria-labelledby="shop-manufacturer-heading">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                id="shop-manufacturer-heading"
                className="font-display text-lg font-extrabold text-[#1F2937] sm:text-xl"
              >
                Shop by Manufacturer
              </h2>
              <p className="text-xs text-[#6B7280]">
                Direct from {brands.length} trusted Indian &amp; global FMCG houses
              </p>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-gray-400" />
                <input
                  type="search"
                  aria-label="Filter home manufacturers"
                  value={brandSearch}
                  onChange={(e) => setBrandSearch(e.target.value)}
                  placeholder="Find brand..."
                  className="w-40 rounded-xl border border-gray-200 bg-white py-1.5 pl-8 pr-2.5 text-xs font-medium text-[#1F2937] focus:border-[#5D9923] focus:outline-none sm:w-48"
                />
              </div>
              <button
                type="button"
                onClick={onOpenAllManufacturers}
                className="inline-flex items-center gap-0.5 rounded-xl bg-[#EEF7E5] px-3 py-1.5 text-xs font-extrabold text-[#437416] hover:bg-[#5D9923] hover:text-white"
              >
                See All ({brands.length})
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
            {filteredHomeBrands.map((brand) => (
              <button
                key={brand.id}
                type="button"
                onClick={() => onOpenManufacturer(brand.id)}
                className="flex flex-col items-center rounded-2xl border border-gray-200 bg-white p-3.5 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-[#5D9923] hover:shadow-md"
              >
                <BrandVisualIcon brand={brand} size="md" />
                <span className="mt-2 line-clamp-1 text-xs font-extrabold text-[#1F2937]">
                  {brand.name}
                </span>
                <span className="mt-0.5 line-clamp-1 text-[10px] font-semibold text-[#5D9923]">
                  {brand.badgeText || brand.tagline}
                </span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
