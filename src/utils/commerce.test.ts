import test from 'node:test';
import assert from 'node:assert/strict';
import { formatInr, unitRateLabel } from './format';
import { computeCartSummary, countActiveFilters, filterAndSortProducts } from './commerce';
import { matchesLeafFilter, leafFiltersFor } from '../data/taxonomy';
import { INITIAL_FILTER_STATE, type Brand, type Category, type Product, type StoreConfig } from '../types/models';

const sampleBrands: Brand[] = [
  { id: 'brand_amul', name: 'Amul', tagline: 'The Taste of India', badgeText: 'Dairy', colorHex: '#1E293B', logoUrl: '' },
  { id: 'brand_tata', name: 'Tata Global Beverages', tagline: 'Trust', badgeText: 'Tata', colorHex: '#1E56A0', logoUrl: '' },
];

const sampleCategories: Category[] = [
  { id: 'cat_dairy', name: 'Dairy & Bread', subtitle: 'Milk', iconKey: 'dairy', colorHex: '#E8F3FF', sortOrder: 1 },
  { id: 'cat_staples', name: 'Atta, Rice & Dal', subtitle: 'Staples', iconKey: 'staples', colorHex: '#FEF6E4', sortOrder: 2 },
];

const sampleProducts: Product[] = [
  {
    id: 'p11',
    name: 'Amul Taaza Toned Milk',
    description: 'Pasteurized toned milk',
    categoryId: 'cat_dairy',
    brandId: 'brand_amul',
    subBrand: 'Amul Taaza & Kool',
    shopCategory: 'Bakery, Cake, Dairy & Fresh, Frozen',
    subCategory: 'Dairy',
    isVeg: true,
    imageKey: 'milk',
    colorHex: '#E0F2FE',
    rating: 4.8,
    reviewCount: 4200,
    isFeatured: true,
    variants: [
      { id: 'p11_v1', label: '500 ml', mrp: 28, sellingPrice: 27, marginPercent: 8.5, stock: 90 },
      { id: 'p11_v2', label: '1 L Tetra', mrp: 74, sellingPrice: 69, marginPercent: 10, stock: 55 },
    ],
    reviews: [],
  },
  {
    id: 'p17',
    name: 'Tata Sampann Unpolished Toor Dal',
    description: 'High-protein arhar dal',
    categoryId: 'cat_staples',
    brandId: 'brand_tata',
    subBrand: 'Tata Sampann',
    shopCategory: 'Foodgrains, Oil & Masala',
    subCategory: 'Dals & Pulses',
    isVeg: true,
    imageKey: 'dal',
    colorHex: '#FFEDD5',
    rating: 4.7,
    reviewCount: 1490,
    isFeatured: true,
    variants: [
      { id: 'p17_v1', label: '500 g', mrp: 118, sellingPrice: 95, marginPercent: 17, stock: 42 },
      { id: 'p17_v2', label: '1 kg', mrp: 230, sellingPrice: 182, marginPercent: 18.5, stock: 0 },
    ],
    reviews: [],
  },
];

const storeConfig: StoreConfig = {
  baseDeliveryFee: 25,
  freeDeliveryThreshold: 199,
  etaMinutes: 10,
  promoBannerText: 'Free delivery on orders ₹199+',
};

test('formatInr formats Indian rupee currency', () => {
  assert.equal(formatInr(199), '₹199');
  assert.equal(formatInr(1250), '₹1,250');
});

test('unitRateLabel computes per-kg and per-L rates accurately', () => {
  assert.equal(unitRateLabel(95, '500 g'), '(₹190/kg)');
  assert.equal(unitRateLabel(69, '1 L Tetra'), '(₹69/L)');
  assert.equal(unitRateLabel(120, '200 ml Pack of 6'), '(₹100/L)');
  assert.equal(unitRateLabel(100, 'Pack of 6 (500 g)'), '(₹200/kg)');
});

test('computeCartSummary calculates delivery fee threshold and savings', () => {
  const belowThreshold = computeCartSummary(
    [{ productId: 'p11', variantId: 'p11_v2', quantity: 2 }],
    sampleProducts,
    storeConfig
  );
  assert.equal(belowThreshold.itemTotal, 138);
  assert.equal(belowThreshold.itemSavings, 10);
  assert.equal(belowThreshold.deliveryFee, 25);
  assert.equal(belowThreshold.grandTotal, 163);
  assert.equal(belowThreshold.amountForFreeDelivery, 61);

  const freeDelivery = computeCartSummary(
    [{ productId: 'p11', variantId: 'p11_v2', quantity: 3 }],
    sampleProducts,
    storeConfig
  );
  assert.equal(freeDelivery.itemTotal, 207);
  assert.equal(freeDelivery.deliveryFee, 0);
  assert.equal(freeDelivery.grandTotal, 207);
  assert.equal(freeDelivery.amountForFreeDelivery, 0);
});

test('filterAndSortProducts handles search, sort, and leaf filters', () => {
  const dalOnly = filterAndSortProducts(sampleProducts, sampleBrands, sampleCategories, {
    ...INITIAL_FILTER_STATE,
    query: 'toor',
  });
  assert.equal(dalOnly.length, 1);
  assert.equal(dalOnly[0].id, 'p17');

  const highToLow = filterAndSortProducts(sampleProducts, sampleBrands, sampleCategories, {
    ...INITIAL_FILTER_STATE,
    sortOption: 'PRICE_HIGH_LOW',
  });
  assert.equal(highToLow[0].id, 'p17');

  assert.equal(leafFiltersFor('Dals & Pulses').length, 3);
  assert.equal(matchesLeafFilter(sampleProducts[1], 'Toor, Channa & Moong Dal'), true);
  assert.equal(matchesLeafFilter(sampleProducts[1], 'Urad & Other Dals'), false);

  assert.equal(
    countActiveFilters({ ...INITIAL_FILTER_STATE, minDiscountPercent: 10, inStockOnly: true }),
    2
  );
});
