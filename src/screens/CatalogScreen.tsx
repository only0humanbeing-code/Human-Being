import React, { useMemo, useState } from 'react';
import { ArrowLeft, Search, SlidersHorizontal, X } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { findGroupByTitle, leafFiltersFor, matchesLeafFilter } from '../data/taxonomy';
import {
  SORT_OPTION_LABELS,
  type Brand,
  type CartItem,
  type Category,
  type Product,
  type ProductFilterState,
} from '../types/models';
import { countActiveFilters } from '../utils/commerce';

interface CatalogScreenProps {
  title: string;
  subtitle?: string;
  products: Product[];
  brands: Brand[];
  categories: Category[];
  filterState: ProductFilterState;
  cartItems: CartItem[];
  notifySet: Set<string>;
  onBack: () => void;
  onUpdateQuery: (q: string) => void;
  onSelectSubCategory: (sub: string | null) => void;
  onSelectCategoryChip: (catId: string | null) => void;
  onOpenFilterModal: () => void;
  onClearFilters: () => void;
  onOpenProduct: (product: Product) => void;
  onAdd: (product: Product, variantId: string) => void;
  onIncrement: (product: Product, variantId: string) => void;
  onDecrement: (productId: string, variantId: string) => void;
  onNotify: (product: Product) => void;
}

export function CatalogScreen({
  title,
  subtitle,
  products,
  brands,
  categories,
  filterState,
  cartItems,
  notifySet,
  onBack,
  onUpdateQuery,
  onSelectSubCategory,
  onSelectCategoryChip,
  onOpenFilterModal,
  onClearFilters,
  onOpenProduct,
  onAdd,
  onIncrement,
  onDecrement,
  onNotify,
}: CatalogScreenProps) {
  const [selectedLeaf, setSelectedLeaf] = useState<string | null>(null);

  const brandMap = useMemo(() => new Map(brands.map((b) => [b.id, b])), [brands]);
  const activeFilterCount = countActiveFilters(filterState);

  const shopGroup = filterState.shopCategory
    ? findGroupByTitle(filterState.shopCategory)
    : undefined;

  const leafFilters = useMemo(
    () => leafFiltersFor(filterState.subCategory),
    [filterState.subCategory]
  );

  // Reset leaf filter if subcategory changes and leaf is no longer valid
  const effectiveLeaf =
    selectedLeaf && leafFilters.includes(selectedLeaf) ? selectedLeaf : null;

  const displayedProducts = useMemo(() => {
    if (!effectiveLeaf) return products;
    return products.filter((p) => matchesLeafFilter(p, effectiveLeaf));
  }, [products, effectiveLeaf]);

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-28">
      <header className="sticky top-0 z-20 bg-[#5D9923] text-white shadow-sm">
        <div className="mx-auto max-w-6xl px-4 py-3.5">
          <div className="flex items-center justify-between gap-3">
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
                <h1 className="truncate font-display text-lg font-extrabold">{title}</h1>
                <p className="truncate text-xs text-white/85">
                  {subtitle || `${displayedProducts.length} items available`}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenFilterModal}
              aria-label="Filter and Sort"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-xs font-extrabold text-[#284D09] shadow-xs hover:bg-[#EEF7E5]"
            >
              <SlidersHorizontal className="h-4 w-4 text-[#5D9923]" />
              <span>Filter &amp; Sort</span>
              {activeFilterCount > 0 && (
                <span className="flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#5D9923] px-1 text-[10px] font-extrabold text-white">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>

          <div className="relative mt-3">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              aria-label="Search within results"
              value={filterState.query}
              onChange={(e) => onUpdateQuery(e.target.value)}
              placeholder="Search products, brands or pack sizes..."
              className="w-full rounded-xl bg-white py-2.5 pl-10 pr-9 text-sm font-medium text-[#1F2937] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
            {filterState.query && (
              <button
                type="button"
                onClick={() => onUpdateQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-4 px-4 pt-4">
        {/* Level-2 Subcategory Strip when browsing a Shop Category */}
        {shopGroup && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => {
                onSelectSubCategory(null);
                setSelectedLeaf(null);
              }}
              className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                filterState.subCategory === null
                  ? 'border-[#5D9923] bg-[#5D9923] text-white'
                  : 'border-gray-200 bg-white text-[#374151] hover:border-[#5D9923]'
              }`}
            >
              All {shopGroup.title.split(',')[0]}
            </button>
            {shopGroup.subcategories.map((sub) => {
              const active = filterState.subCategory === sub;
              return (
                <button
                  key={sub}
                  type="button"
                  onClick={() => {
                    onSelectSubCategory(sub);
                    setSelectedLeaf(null);
                  }}
                  className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold transition ${
                    active
                      ? 'border-[#5D9923] bg-[#5D9923] text-white'
                      : 'border-gray-200 bg-white text-[#374151] hover:border-[#5D9923]'
                  }`}
                >
                  {sub}
                </button>
              );
            })}
          </div>
        )}

        {/* Level-3 Leaf Filter Strip (e.g. Dals & Pulses -> Toor, Channa & Moong Dal) */}
        {leafFilters.length > 0 && (
          <div
            aria-label="Subcategory leaf filters"
            className="flex items-center gap-2 overflow-x-auto rounded-2xl border border-[#5D9923]/25 bg-[#EEF7E5] p-2.5"
          >
            <span className="shrink-0 text-[11px] font-extrabold uppercase tracking-wider text-[#284D09]">
              Filter Aisle:
            </span>
            <button
              type="button"
              onClick={() => setSelectedLeaf(null)}
              className={`shrink-0 rounded-lg px-3 py-1 text-xs font-bold transition ${
                effectiveLeaf === null
                  ? 'bg-[#5D9923] text-white shadow-xs'
                  : 'bg-white text-[#284D09] hover:bg-white/80'
              }`}
            >
              All
            </button>
            {leafFilters.map((leaf) => {
              const active = effectiveLeaf === leaf;
              return (
                <button
                  key={leaf}
                  type="button"
                  onClick={() => setSelectedLeaf(active ? null : leaf)}
                  className={`shrink-0 rounded-lg px-3 py-1 text-xs font-bold transition ${
                    active
                      ? 'bg-[#5D9923] text-white shadow-xs'
                      : 'bg-white text-[#284D09] hover:bg-white/80'
                  }`}
                >
                  {leaf}
                </button>
              );
            })}
          </div>
        )}

        {/* Category Chips when browsing general Search / Explore */}
        {!shopGroup && !filterState.brandId && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => onSelectCategoryChip(null)}
              className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold ${
                filterState.categoryId === null
                  ? 'border-[#5D9923] bg-[#5D9923] text-white'
                  : 'border-gray-200 bg-white text-[#374151]'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategoryChip(cat.id)}
                className={`shrink-0 rounded-xl border px-3 py-1.5 text-xs font-bold ${
                  filterState.categoryId === cat.id
                    ? 'border-[#5D9923] bg-[#5D9923] text-white'
                    : 'border-gray-200 bg-white text-[#374151]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}

        {/* Active Sort & Count Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="font-bold text-[#4B5563]">
            Showing <span className="text-[#1F2937]">{displayedProducts.length}</span> products
            {filterState.sortOption !== 'RELEVANCE' && (
              <span className="ml-2 rounded-md bg-[#EEF7E5] px-2 py-0.5 text-[#284D09]">
                Sorted: {SORT_OPTION_LABELS[filterState.sortOption]}
              </span>
            )}
          </div>
          {(activeFilterCount > 0 || filterState.sortOption !== 'RELEVANCE' || effectiveLeaf) && (
            <button
              type="button"
              onClick={() => {
                onClearFilters();
                setSelectedLeaf(null);
              }}
              className="font-extrabold text-[#5D9923] hover:underline"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Product Grid */}
        {displayedProducts.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-10 text-center">
            <p className="font-display text-base font-extrabold text-[#1F2937]">
              No products matched your filters
            </p>
            <p className="mt-1 text-xs text-[#6B7280]">
              Try clearing active filters or searching a broader term.
            </p>
            <button
              type="button"
              onClick={() => {
                onClearFilters();
                onUpdateQuery('');
                setSelectedLeaf(null);
              }}
              className="mt-4 rounded-xl bg-[#5D9923] px-5 py-2.5 text-xs font-extrabold text-white hover:bg-[#437416]"
            >
              Clear All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {displayedProducts.map((prod) => (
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
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
