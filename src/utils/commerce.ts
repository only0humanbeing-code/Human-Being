import type {
  Brand,
  CartItem,
  CartItemDetailed,
  CartSummary,
  Category,
  Product,
  ProductFilterState,
  StoreConfig,
} from '../types/models';
import {
  anyVariantInStock,
  getDefaultVariant,
  getDiscountPercent,
  getSavingsAmount,
} from './format';

export function computeCartSummary(
  cartItems: CartItem[],
  products: Product[],
  config: StoreConfig
): CartSummary {
  const productMap = new Map(products.map((p) => [p.id, p]));
  const detailed: CartItemDetailed[] = [];

  for (const ci of cartItems) {
    if (ci.quantity <= 0) continue;
    const prod = productMap.get(ci.productId);
    if (!prod) continue;
    const variant = prod.variants.find((v) => v.id === ci.variantId);
    if (!variant) continue;
    const lineMrpTotal = variant.mrp * ci.quantity;
    const lineSellingTotal = variant.sellingPrice * ci.quantity;
    const lineSavings = Math.max(0, variant.mrp - variant.sellingPrice) * ci.quantity;
    detailed.push({
      product: prod,
      variant,
      quantity: ci.quantity,
      lineMrpTotal,
      lineSellingTotal,
      lineSavings,
    });
  }

  const totalCount = detailed.reduce((sum, item) => sum + item.quantity, 0);
  const mrpTotal = detailed.reduce((sum, item) => sum + item.lineMrpTotal, 0);
  const itemTotal = detailed.reduce((sum, item) => sum + item.lineSellingTotal, 0);
  const itemSavings = detailed.reduce((sum, item) => sum + item.lineSavings, 0);
  const deliveryFee =
    detailed.length === 0
      ? 0
      : itemTotal >= config.freeDeliveryThreshold
        ? 0
        : config.baseDeliveryFee;

  return {
    items: detailed,
    totalCount,
    mrpTotal,
    itemTotal,
    itemSavings,
    deliveryFee,
    freeDeliveryThreshold: config.freeDeliveryThreshold,
    grandTotal: itemTotal + deliveryFee,
    amountForFreeDelivery: Math.max(0, config.freeDeliveryThreshold - itemTotal),
  };
}

export function countActiveFilters(filter: ProductFilterState): number {
  let count = 0;
  if (filter.minPrice !== null || filter.maxPrice !== null) count++;
  if (filter.minDiscountPercent > 0) count++;
  if (filter.minRating > 0) count++;
  if (filter.selectedBrands.length > 0) count++;
  if (filter.selectedPackSizes.length > 0) count++;
  if (filter.inStockOnly) count++;
  return count;
}

export function filterAndSortProducts(
  products: Product[],
  brands: Brand[],
  categories: Category[],
  filter: ProductFilterState
): Product[] {
  const brandNames = new Map(brands.map((b) => [b.id, b.name.toLowerCase()]));
  const catNames = new Map(categories.map((c) => [c.id, c.name.toLowerCase()]));
  const query = filter.query.trim().toLowerCase();

  const matched = products.filter((prod) => {
    const matchesQuery =
      query.length === 0 ||
      prod.name.toLowerCase().includes(query) ||
      prod.description.toLowerCase().includes(query) ||
      prod.subBrand.toLowerCase().includes(query) ||
      prod.shopCategory.toLowerCase().includes(query) ||
      prod.subCategory.toLowerCase().includes(query) ||
      (brandNames.get(prod.brandId)?.includes(query) ?? false) ||
      (catNames.get(prod.categoryId)?.includes(query) ?? false);

    const matchesCategory = filter.categoryId === null || prod.categoryId === filter.categoryId;
    const matchesBrandSingle = filter.brandId === null || prod.brandId === filter.brandId;
    const matchesSubBrand = filter.subBrand === null || prod.subBrand === filter.subBrand;
    const matchesShopCategory =
      filter.shopCategory === null || prod.shopCategory === filter.shopCategory;
    const matchesSubCategory =
      filter.subCategory === null || prod.subCategory === filter.subCategory;
    const matchesBrandsMulti =
      filter.selectedBrands.length === 0 || filter.selectedBrands.includes(prod.brandId);
    const matchesMinPrice =
      filter.minPrice === null || prod.variants.some((v) => v.sellingPrice >= filter.minPrice!);
    const matchesMaxPrice =
      filter.maxPrice === null || prod.variants.some((v) => v.sellingPrice <= filter.maxPrice!);
    const matchesDiscount =
      filter.minDiscountPercent <= 0 ||
      prod.variants.some((v) => getDiscountPercent(v) >= filter.minDiscountPercent);
    const matchesRating = prod.rating >= filter.minRating;
    const matchesPackSize =
      filter.selectedPackSizes.length === 0 ||
      prod.variants.some((v) => filter.selectedPackSizes.includes(v.label));
    const matchesStock = !filter.inStockOnly || anyVariantInStock(prod);

    return (
      matchesQuery &&
      matchesCategory &&
      matchesBrandSingle &&
      matchesSubBrand &&
      matchesShopCategory &&
      matchesSubCategory &&
      matchesBrandsMulti &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesDiscount &&
      matchesRating &&
      matchesPackSize &&
      matchesStock
    );
  });

  const sorted = [...matched];
  switch (filter.sortOption) {
    case 'PRICE_LOW_HIGH':
      sorted.sort((a, b) => getDefaultVariant(a).sellingPrice - getDefaultVariant(b).sellingPrice);
      break;
    case 'PRICE_HIGH_LOW':
      sorted.sort((a, b) => getDefaultVariant(b).sellingPrice - getDefaultVariant(a).sellingPrice);
      break;
    case 'SAVINGS_HIGH':
      sorted.sort(
        (a, b) =>
          getSavingsAmount(getDefaultVariant(b)) - getSavingsAmount(getDefaultVariant(a))
      );
      break;
    case 'DISCOUNT_HIGH':
      sorted.sort(
        (a, b) =>
          getDiscountPercent(getDefaultVariant(b)) - getDiscountPercent(getDefaultVariant(a))
      );
      break;
    case 'RELEVANCE':
    default:
      sorted.sort((a, b) => {
        const stockDiff = Number(anyVariantInStock(b)) - Number(anyVariantInStock(a));
        if (stockDiff !== 0) return stockDiff;
        const featDiff = Number(b.isFeatured) - Number(a.isFeatured);
        if (featDiff !== 0) return featDiff;
        return b.rating - a.rating;
      });
      break;
  }

  return sorted;
}

export interface SubBrandGroup {
  name: string;
  count: number;
  sampleProduct: Product;
}

export function groupManufacturerSubBrands(
  brandId: string,
  products: Product[]
): SubBrandGroup[] {
  const bySub = new Map<string, Product[]>();
  for (const prod of products) {
    if (prod.brandId !== brandId) continue;
    const key = prod.subBrand || 'Featured';
    const arr = bySub.get(key) ?? [];
    arr.push(prod);
    bySub.set(key, arr);
  }
  return Array.from(bySub.entries())
    .map(([name, list]) => ({
      name,
      count: list.length,
      sampleProduct: list[0],
    }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}
