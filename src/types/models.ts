export interface Category {
  id: string;
  name: string;
  subtitle: string;
  iconKey: string;
  colorHex: string;
  sortOrder: number;
}

export interface Brand {
  id: string;
  name: string;
  tagline: string;
  badgeText: string;
  colorHex: string;
  logoUrl: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  mrp: number;
  sellingPrice: number;
  marginPercent: number;
  stock: number;
}

export interface ProductReview {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  dateLabel: string;
  isVerified: boolean;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  categoryId: string;
  brandId: string;
  subBrand: string;
  shopCategory: string;
  subCategory: string;
  isVeg: boolean;
  imageKey: string;
  imageUrl?: string;
  colorHex: string;
  rating: number;
  reviewCount: number;
  isFeatured: boolean;
  variants: ProductVariant[];
  reviews: ProductReview[];
}

export interface CartItem {
  productId: string;
  variantId: string;
  quantity: number;
}

export interface CartItemDetailed {
  product: Product;
  variant: ProductVariant;
  quantity: number;
  lineMrpTotal: number;
  lineSellingTotal: number;
  lineSavings: number;
}

export interface CartSummary {
  items: CartItemDetailed[];
  totalCount: number;
  mrpTotal: number;
  itemTotal: number;
  itemSavings: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  grandTotal: number;
  amountForFreeDelivery: number;
}

export interface SavedAddress {
  id: string;
  label: string;
  recipientName: string;
  phone: string;
  houseFlat: string;
  streetArea: string;
  landmark: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

export interface DeliverySlot {
  id: string;
  label: string;
  timeRange: string;
  fee: number;
  isExpress: boolean;
  isEnabled: boolean;
}

export type OrderStatus =
  | 'PLACED'
  | 'PACKING'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  PLACED: 'Placed',
  PACKING: 'Packing',
  OUT_FOR_DELIVERY: 'Out for Delivery',
  DELIVERED: 'Delivered',
  CANCELLED: 'Cancelled',
};

export interface OrderLineItem {
  productId: string;
  productName: string;
  variantId: string;
  variantLabel: string;
  mrp: number;
  unitPrice: number;
  quantity: number;
  imageKey: string;
  colorHex: string;
}

export interface OrderRecord {
  id: string;
  createdAtMillis: number;
  status: OrderStatus;
  addressSnapshot: string;
  deliverySlotLabel: string;
  paymentMethodLabel: string;
  paymentRef: string;
  items: OrderLineItem[];
  itemTotal: number;
  deliveryFee: number;
  totalSavings: number;
  grandTotal: number;
}

export interface StoreConfig {
  baseDeliveryFee: number;
  freeDeliveryThreshold: number;
  etaMinutes: number;
  promoBannerText: string;
}

export interface UserProfile {
  phone: string;
  name: string;
  email: string;
  walletBalance: number;
  notificationsEnabled: boolean;
  isLoggedIn: boolean;
}

export type SortOption =
  | 'RELEVANCE'
  | 'PRICE_LOW_HIGH'
  | 'PRICE_HIGH_LOW'
  | 'SAVINGS_HIGH'
  | 'DISCOUNT_HIGH';

export const SORT_OPTION_LABELS: Record<SortOption, string> = {
  RELEVANCE: 'Relevance',
  PRICE_LOW_HIGH: 'Price: Low to High',
  PRICE_HIGH_LOW: 'Price: High to Low',
  SAVINGS_HIGH: 'Highest Savings (₹)',
  DISCOUNT_HIGH: 'Discount: High to Low',
};

export interface ProductFilterState {
  query: string;
  categoryId: string | null;
  brandId: string | null;
  subBrand: string | null;
  shopCategory: string | null;
  subCategory: string | null;
  minPrice: number | null;
  maxPrice: number | null;
  minDiscountPercent: number;
  minRating: number;
  selectedBrands: string[];
  selectedPackSizes: string[];
  sortOption: SortOption;
  inStockOnly: boolean;
}

export type PaymentMethodType = 'UPI' | 'CARD' | 'WALLET' | 'COD';

export interface PaymentMethodMeta {
  type: PaymentMethodType;
  title: string;
  subtitle: string;
  supportsRazorpay: boolean;
}

export const PAYMENT_METHODS: PaymentMethodMeta[] = [
  {
    type: 'UPI',
    title: 'UPI (GPay, PhonePe, Paytm)',
    subtitle: 'Instant zero-fee UPI payment',
    supportsRazorpay: true,
  },
  {
    type: 'CARD',
    title: 'Credit / Debit Card',
    subtitle: 'Visa, Mastercard, RuPay',
    supportsRazorpay: true,
  },
  {
    type: 'WALLET',
    title: 'QuickKart Wallet',
    subtitle: 'Fast 1-tap wallet checkout',
    supportsRazorpay: false,
  },
  {
    type: 'COD',
    title: 'Cash / UPI on Delivery',
    subtitle: 'Pay when order arrives',
    supportsRazorpay: false,
  },
];

export const INITIAL_FILTER_STATE: ProductFilterState = {
  query: '',
  categoryId: null,
  brandId: null,
  subBrand: null,
  shopCategory: null,
  subCategory: null,
  minPrice: null,
  maxPrice: null,
  minDiscountPercent: 0,
  minRating: 0,
  selectedBrands: [],
  selectedPackSizes: [],
  sortOption: 'RELEVANCE',
  inStockOnly: false,
};
