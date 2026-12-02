import React, { useMemo, useState } from 'react';
import { ArrowLeft, ChevronRight, Package, Search } from 'lucide-react';
import { BrandVisualIcon, ProductVisual } from '../components/ProductArtwork';
import { ProductCard } from '../components/ProductCard';
import type { Brand, CartItem, Product } from '../types/models';
import { groupManufacturerSubBrands } from '../utils/commerce';

interface ShopByManufacturerScreenProps {
  brands: Brand[];
  products: Product[];
  onBack: () => void;
  onSelectManufacturer: (brandId: string) => void;
}

export function ShopByManufacturerScreen({
  brands,
  products,
  onBack,
  onSelectManufacturer,
}: ShopByManufacturerScreenProps) {
  const [query, setQuery] = useState('');

  const productCountByBrand = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p) => map.set(p.brandId, (map.get(p.brandId) ?? 0) + 1));
    return map;
  }, [products]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return brands;
    return brands.filter(
      (b) =>
        b.name.toLowerCase().includes(q) ||
        b.tagline.toLowerCase().includes(q) ||
        b.badgeText.toLowerCase().includes(q)
    );
  }, [brands, query]);

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-28">
      <header className="sticky top-0 z-20 bg-[#5D9923] text-white shadow-sm">
        <div className="mx-auto max-w-5xl px-4 py-3.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 hover:bg-white/25"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg font-extrabold">Shop by Manufacturer</h1>
              <p className="text-xs text-white/85">
                {brands.length} verified manufacturers across India
              </p>
            </div>
          </div>

          <div className="relative mt-3">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              aria-label="Search manufacturers"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search HUL, ITC, Amul, Tata, Nestle, Dabur..."
              className="w-full rounded-xl bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-[#1F2937] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 pt-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((brand) => {
            const count = productCountByBrand.get(brand.id) ?? 0;
            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => onSelectManufacturer(brand.id)}
                className="flex items-center gap-3.5 rounded-2xl border border-gray-200 bg-white p-4 text-left shadow-xs transition hover:border-[#5D9923] hover:shadow-md"
              >
                <BrandVisualIcon brand={brand} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h2 className="truncate font-display text-sm font-extrabold text-[#1F2937]">
                      {brand.name}
                    </h2>
                  </div>
                  <p className="mt-0.5 line-clamp-1 text-xs text-[#6B7280]">{brand.tagline}</p>
                  <div className="mt-1.5 flex items-center gap-2">
                    <span className="rounded-md bg-[#EEF7E5] px-2 py-0.5 text-[10px] font-extrabold text-[#284D09]">
                      {count} products
                    </span>
                    {brand.badgeText && (
                      <span className="truncate text-[10px] font-semibold text-[#6B7280]">
                        {brand.badgeText}
                      </span>
                    )}
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 shrink-0 text-gray-400" />
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}

interface ManufacturerBrandsScreenProps {
  brand: Brand;
  products: Product[];
  cartItems: CartItem[];
  notifySet: Set<string>;
  onBack: () => void;
  onOpenSubBrand: (brandId: string, subBrand: string | null) => void;
  onOpenProduct: (product: Product) => void;
  onAdd: (product: Product, variantId: string) => void;
  onIncrement: (product: Product, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  onNotify: (product: Product) => void;
}

export function ManufacturerBrandsScreen({
  brand,
  products,
  cartItems,
  notifySet,
  onBack,
  onOpenSubBrand,
  onOpenProduct,
  onAdd,
  onIncrement,
  onDecrement,
  onNotify,
}: ManufacturerBrandsScreenProps) {
  const brandProducts = useMemo(
    () => products.filter((p) => p.brandId === brand.id),
    [products, brand.id]
  );

  const subBrands = useMemo(
    () => groupManufacturerSubBrands(brand.id, products),
    [brand.id, products]
  );

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-28">
      <header className="sticky top-0 z-20 bg-[#5D9923] text-white shadow-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5">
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
              <h1 className="truncate font-display text-lg font-extrabold">{brand.name}</h1>
              <p className="truncate text-xs text-white/85">{brand.tagline}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenSubBrand(brand.id, null)}
            className="shrink-0 rounded-xl bg-[#FACC15] px-3 py-1.5 text-xs font-extrabold text-[#284D09] hover:bg-yellow-300"
          >
            View All ({brandProducts.length})
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 pt-5">
        {/* Manufacturer Profile Banner */}
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-xs">
          <div className="flex items-center gap-3.5">
            <BrandVisualIcon brand={brand} size="lg" />
            <div>
              <h2 className="font-display text-lg font-extrabold text-[#1F2937]">{brand.name}</h2>
              <p className="text-xs text-[#6B7280]">{brand.tagline}</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 rounded-md bg-[#EEF7E5] px-2 py-0.5 text-[11px] font-bold text-[#284D09]">
                  <Package className="h-3 w-3" />
                  {subBrands.length} Sub-brands
                </span>
                <span className="rounded-md bg-gray-100 px-2 py-0.5 text-[11px] font-bold text-[#374151]">
                  {brandProducts.length} SKUs in store
                </span>
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onOpenSubBrand(brand.id, null)}
            className="rounded-xl bg-[#5D9923] px-4 py-2.5 text-xs font-extrabold text-white hover:bg-[#437416]"
          >
            View All {brand.name} Products
          </button>
        </section>

        {/* Sub-brand Tiles */}
        <section aria-labelledby="sub-brands-heading">
          <h2
            id="sub-brands-heading"
            className="mb-3 font-display text-base font-extrabold text-[#1F2937]"
          >
            Brands under {brand.name}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {subBrands.map((sb) => (
              <button
                key={sb.name}
                type="button"
                onClick={() => onOpenSubBrand(brand.id, sb.name)}
                className="flex flex-col rounded-2xl border border-gray-200 bg-white p-3 text-left shadow-xs transition hover:-translate-y-0.5 hover:border-[#5D9923] hover:shadow-md"
              >
                <ProductVisual
                  name={sb.sampleProduct.name}
                  subBrand={sb.name}
                  imageKey={sb.sampleProduct.imageKey}
                  colorHex={sb.sampleProduct.colorHex}
                  brandLogoUrl={brand.logoUrl}
                  size="md"
                />
                <span className="mt-2 truncate font-display text-sm font-extrabold text-[#1F2937]">
                  {sb.name}
                </span>
                <span className="text-[11px] font-semibold text-[#5D9923]">
                  {sb.count} {sb.count === 1 ? 'product' : 'products'}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Featured Products from Manufacturer */}
        <section aria-labelledby="manufacturer-products-heading">
          <h2
            id="manufacturer-products-heading"
            className="mb-3 font-display text-base font-extrabold text-[#1F2937]"
          >
            Popular from {brand.name}
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {brandProducts.slice(0, 10).map((prod) => (
              <ProductCard
                key={prod.id}
                product={prod}
                brand={brand}
                cartItems={cartItems}
                isNotified={notifySet.has(prod.id)}
                onProductClick={onOpenProduct}
                onAdd={onAdd}
                onIncrement={onIncrement}
                onDecrement={onDecrement}
                onNotify={onNotify}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
