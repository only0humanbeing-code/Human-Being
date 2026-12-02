import React, { useMemo, useState } from 'react';
import { ArrowLeft, ChevronDown, ChevronRight, Search } from 'lucide-react';
import { CategoryIcon } from '../components/ProductArtwork';
import { SHOP_CATEGORY_GROUPS, matchesGroupQuery } from '../data/taxonomy';
import type { Product } from '../types/models';

interface ShopByCategoryScreenProps {
  products: Product[];
  onBack?: () => void;
  onSelectShopCategory: (shopCategory: string, subCategory: string | null) => void;
}

export function ShopByCategoryScreen({
  products,
  onBack,
  onSelectShopCategory,
}: ShopByCategoryScreenProps) {
  const [query, setQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(SHOP_CATEGORY_GROUPS[2].id);

  const countByDept = useMemo(() => {
    const counts = new Map<string, number>();
    products.forEach((p) => {
      counts.set(p.shopCategory, (counts.get(p.shopCategory) ?? 0) + 1);
    });
    return counts;
  }, [products]);

  const countBySub = useMemo(() => {
    const counts = new Map<string, number>();
    products.forEach((p) => {
      const key = `${p.shopCategory}::${p.subCategory}`;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    });
    return counts;
  }, [products]);

  const visibleGroups = useMemo(
    () => SHOP_CATEGORY_GROUPS.filter((g) => matchesGroupQuery(g, query)),
    [query]
  );

  return (
    <div className="min-h-screen bg-[#F4F6F8] pb-28">
      <header className="sticky top-0 z-20 bg-[#5D9923] text-white shadow-sm">
        <div className="mx-auto max-w-5xl px-4 py-3.5">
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
              <h1 className="font-display text-lg font-extrabold">Shop by Category</h1>
              <p className="text-xs text-white/85">
                {SHOP_CATEGORY_GROUPS.length} departments &middot; {products.length} products
              </p>
            </div>
          </div>

          <div className="relative mt-3">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              aria-label="Search departments and subcategories"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search dals, dairy, electronics, ayurveda, baby care..."
              className="w-full rounded-xl bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-[#1F2937] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-3 px-4 pt-4">
        {visibleGroups.length === 0 ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-8 text-center">
            <p className="font-display text-base font-bold text-[#1F2937]">
              No matching departments for "{query}"
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-3 rounded-xl bg-[#5D9923] px-4 py-2 text-xs font-extrabold text-white"
            >
              Show All Departments
            </button>
          </div>
        ) : (
          visibleGroups.map((group) => {
            const isExpanded = query.trim().length > 0 || expandedId === group.id;
            const deptCount = countByDept.get(group.title) ?? 0;

            return (
              <section
                key={group.id}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xs"
              >
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => setExpandedId(isExpanded ? null : group.id)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition hover:bg-[#F9FBF7]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF7E5] text-[#437416]">
                      <CategoryIcon iconKey={group.iconKey} className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="font-display text-sm font-extrabold text-[#1F2937] sm:text-base">
                        {group.title}
                      </h2>
                      <p className="text-xs text-[#6B7280]">
                        {group.subcategories.length} aisles &middot; {deptCount} items
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-gray-500 transition-transform ${
                      isExpanded ? 'rotate-180 text-[#5D9923]' : ''
                    }`}
                  />
                </button>

                {isExpanded && (
                  <div className="border-t border-gray-100 bg-[#FAFBF9] p-3.5">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
                      <button
                        type="button"
                        onClick={() => onSelectShopCategory(group.title, null)}
                        className="flex items-center justify-between rounded-xl border border-[#5D9923]/40 bg-[#EEF7E5] px-3.5 py-2.5 text-left text-xs font-extrabold text-[#284D09] transition hover:bg-[#5D9923] hover:text-white"
                      >
                        <span className="line-clamp-1">{group.allOptionLabel}</span>
                        <ChevronRight className="h-4 w-4 shrink-0" />
                      </button>

                      {group.subcategories.map((sub) => {
                        const subCount = countBySub.get(`${group.title}::${sub}`) ?? 0;
                        return (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => onSelectShopCategory(group.title, sub)}
                            className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-left text-xs font-bold text-[#1F2937] transition hover:border-[#5D9923] hover:bg-[#EEF7E5]/60"
                          >
                            <span className="truncate">{sub}</span>
                            <span className="ml-2 shrink-0 rounded-md bg-gray-100 px-1.5 py-0.5 text-[10px] font-bold text-[#6B7280]">
                              {subCount}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </section>
            );
          })
        )}
      </main>
    </div>
  );
}
