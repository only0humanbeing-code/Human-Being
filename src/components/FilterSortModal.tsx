import React, { useState } from 'react';
import { X } from 'lucide-react';
import {
  SORT_OPTION_LABELS,
  type Brand,
  type ProductFilterState,
  type SortOption,
} from '../types/models';

interface FilterSortModalProps {
  filterState: ProductFilterState;
  brands: Brand[];
  availablePackSizes: string[];
  onApply: (next: ProductFilterState) => void;
  onClear: () => void;
  onClose: () => void;
}

const SORT_OPTIONS: SortOption[] = [
  'RELEVANCE',
  'PRICE_LOW_HIGH',
  'PRICE_HIGH_LOW',
  'SAVINGS_HIGH',
  'DISCOUNT_HIGH',
];

const DISCOUNT_OPTIONS = [0, 10, 15, 20, 25];
const RATING_OPTIONS = [0, 4.0, 4.5, 4.7];

export function FilterSortModal({
  filterState,
  brands,
  availablePackSizes,
  onApply,
  onClear,
  onClose,
}: FilterSortModalProps) {
  const [draft, setDraft] = useState<ProductFilterState>(filterState);

  const toggleBrand = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      selectedBrands: prev.selectedBrands.includes(id)
        ? prev.selectedBrands.filter((b) => b !== id)
        : [...prev.selectedBrands, id],
    }));
  };

  const togglePack = (pack: string) => {
    setDraft((prev) => ({
      ...prev,
      selectedPackSizes: prev.selectedPackSizes.includes(pack)
        ? prev.selectedPackSizes.filter((p) => p !== pack)
        : [...prev.selectedPackSizes, pack],
    }));
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Filter and Sort Products"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
    >
      <div className="flex max-h-[88vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl">
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">
          <h2 className="font-display text-lg font-bold text-[#1F2937]">Filter &amp; Sort</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filter dialog"
            className="rounded-full p-1.5 text-gray-500 hover:bg-gray-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
          {/* Sort */}
          <section>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Sort By
            </h3>
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, sortOption: opt }))}
                  className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition ${
                    draft.sortOption === opt
                      ? 'border-[#5D9923] bg-[#EEF7E5] text-[#284D09]'
                      : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {SORT_OPTION_LABELS[opt]}
                </button>
              ))}
            </div>
          </section>

          {/* Price Range */}
          <section>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Price Range (₹)
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="min-price" className="mb-1 block text-xs font-medium text-gray-600">
                  Min ₹
                </label>
                <input
                  id="min-price"
                  type="number"
                  min={0}
                  value={draft.minPrice ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      minPrice: e.target.value ? Number(e.target.value) : null,
                    }))
                  }
                  placeholder="0"
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#5D9923] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="max-price" className="mb-1 block text-xs font-medium text-gray-600">
                  Max ₹
                </label>
                <input
                  id="max-price"
                  type="number"
                  min={0}
                  value={draft.maxPrice ?? ''}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      maxPrice: e.target.value ? Number(e.target.value) : null,
                    }))
                  }
                  placeholder="2000"
                  className="w-full rounded-xl border border-gray-300 px-3 py-2 text-sm focus:border-[#5D9923] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* Min Discount */}
          <section>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Minimum Discount
            </h3>
            <div className="flex flex-wrap gap-2">
              {DISCOUNT_OPTIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, minDiscountPercent: d }))}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                    draft.minDiscountPercent === d
                      ? 'border-[#5D9923] bg-[#5D9923] text-white'
                      : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {d === 0 ? 'Any' : `${d}%+ OFF`}
                </button>
              ))}
            </div>
          </section>

          {/* Min Rating */}
          <section>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Minimum Rating
            </h3>
            <div className="flex flex-wrap gap-2">
              {RATING_OPTIONS.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, minRating: r }))}
                  className={`rounded-xl border px-3 py-1.5 text-xs font-bold ${
                    draft.minRating === r
                      ? 'border-[#5D9923] bg-[#5D9923] text-white'
                      : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {r === 0 ? 'Any' : `${r}★ & above`}
                </button>
              ))}
            </div>
          </section>

          {/* In-Stock Toggle */}
          <section className="flex items-center justify-between rounded-xl border border-gray-200 bg-[#F4F6F8] px-3.5 py-2.5">
            <label htmlFor="in-stock-only" className="text-sm font-bold text-[#1F2937]">
              Hide Out-of-Stock Products
            </label>
            <input
              id="in-stock-only"
              type="checkbox"
              checked={draft.inStockOnly}
              onChange={(e) => setDraft((prev) => ({ ...prev, inStockOnly: e.target.checked }))}
              className="h-4 w-4 accent-[#5D9923]"
            />
          </section>

          {/* Brands */}
          <section>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Manufacturers ({draft.selectedBrands.length} selected)
            </h3>
            <div className="flex max-h-32 flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-gray-200 p-2">
              {brands.map((b) => {
                const active = draft.selectedBrands.includes(b.id);
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => toggleBrand(b.id)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                      active
                        ? 'border-[#5D9923] bg-[#EEF7E5] text-[#284D09]'
                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {b.name}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Pack sizes */}
          <section>
            <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Pack Sizes ({draft.selectedPackSizes.length} selected)
            </h3>
            <div className="flex max-h-28 flex-wrap gap-1.5 overflow-y-auto rounded-xl border border-gray-200 p-2">
              {availablePackSizes.slice(0, 30).map((pack) => {
                const active = draft.selectedPackSizes.includes(pack);
                return (
                  <button
                    key={pack}
                    type="button"
                    onClick={() => togglePack(pack)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-semibold ${
                      active
                        ? 'border-[#5D9923] bg-[#EEF7E5] text-[#284D09]'
                        : 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {pack}
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        <div className="flex items-center gap-3 border-t border-gray-200 px-5 py-3.5">
          <button
            type="button"
            onClick={() => {
              onClear();
              onClose();
            }}
            className="flex-1 rounded-xl border border-gray-300 py-2.5 text-sm font-bold text-gray-700 hover:bg-gray-50"
          >
            Clear All
          </button>
          <button
            type="button"
            onClick={() => {
              onApply(draft);
              onClose();
            }}
            className="flex-1 rounded-xl bg-[#5D9923] py-2.5 text-sm font-bold text-white hover:bg-[#437416]"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
