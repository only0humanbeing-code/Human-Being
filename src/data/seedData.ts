import rawCatalog from './seedCatalog.json';
import type {
  Brand,
  Category,
  DeliverySlot,
  OrderRecord,
  Product,
  SavedAddress,
  StoreConfig,
  UserProfile,
} from '../types/models';

export const SEED_CATEGORIES: Category[] = rawCatalog.categories as Category[];
export const SEED_BRANDS: Brand[] = rawCatalog.brands as Brand[];
export const SEED_PRODUCTS: Product[] = rawCatalog.products as Product[];

export const DEFAULT_ADDRESSES: SavedAddress[] = [
  {
    id: 'addr_home',
    label: 'Home',
    recipientName: 'Ankit',
    phone: '9876543210',
    houseFlat: 'Flat 402, Greenview Residency',
    streetArea: '12th Main, Indiranagar',
    landmark: 'Near Metro Station',
    city: 'Bengaluru',
    pincode: '560038',
    isDefault: true,
  },
  {
    id: 'addr_work',
    label: 'Work',
    recipientName: 'Ankit',
    phone: '9876543210',
    houseFlat: 'Floor 6, Horizon Tech Park',
    streetArea: 'Outer Ring Road, Bellandur',
    landmark: 'Opposite EcoSpace',
    city: 'Bengaluru',
    pincode: '560103',
    isDefault: false,
  },
];

export const DEFAULT_DELIVERY_SLOTS: DeliverySlot[] = [
  {
    id: 'slot_express',
    label: 'Express 10-Min',
    timeRange: 'Arrives in 10–15 mins',
    fee: 0,
    isExpress: true,
    isEnabled: true,
  },
  {
    id: 'slot_evening',
    label: 'Today Evening',
    timeRange: '6:00 PM – 8:00 PM',
    fee: 0,
    isExpress: false,
    isEnabled: true,
  },
  {
    id: 'slot_morning',
    label: 'Tomorrow Morning',
    timeRange: '7:00 AM – 9:00 AM',
    fee: 0,
    isExpress: false,
    isEnabled: true,
  },
  {
    id: 'slot_afternoon',
    label: 'Tomorrow Afternoon',
    timeRange: '12:00 PM – 2:00 PM',
    fee: 0,
    isExpress: false,
    isEnabled: true,
  },
];

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  baseDeliveryFee: 25,
  freeDeliveryThreshold: 199,
  etaMinutes: 10,
  promoBannerText: 'Free delivery on orders ₹199+',
};

export const DEFAULT_USER_PROFILE: UserProfile = {
  phone: '9876543210',
  name: 'Ankit',
  email: 'ankit@example.in',
  walletBalance: 450,
  notificationsEnabled: true,
  isLoggedIn: true,
};

export function createSampleOrders(): OrderRecord[] {
  const now = Date.now();
  return [
    {
      id: 'QK-84921',
      createdAtMillis: now - 86_400_000 * 2,
      status: 'DELIVERED',
      addressSnapshot:
        'Flat 402, Greenview Residency, 12th Main, Indiranagar, Bengaluru - 560038',
      deliverySlotLabel: 'Express 10-Min (10–15 mins)',
      paymentMethodLabel: 'UPI (GPay / PhonePe)',
      paymentRef: 'DEMO_UPI_992841',
      items: [
        {
          productId: 'p11',
          productName: 'Amul Taaza Toned Milk',
          variantId: 'p11_v2',
          variantLabel: '1 L Tetra',
          mrp: 74,
          unitPrice: 69,
          quantity: 2,
          imageKey: 'milk',
          colorHex: '#E0F2FE',
        },
        {
          productId: 'p01',
          productName: 'Hybrid Red Tomato',
          variantId: 'p01_v2',
          variantLabel: '1 kg',
          mrp: 68,
          unitPrice: 44,
          quantity: 1,
          imageKey: 'tomato',
          colorHex: '#FFE4E6',
        },
        {
          productId: 'p26',
          productName: "Haldiram's Aloo Bhujia",
          variantId: 'p26_v2',
          variantLabel: '400 g',
          mrp: 105,
          unitPrice: 92,
          quantity: 1,
          imageKey: 'namkeen',
          colorHex: '#FFEDD5',
        },
      ],
      itemTotal: 274,
      deliveryFee: 0,
      totalSavings: 47,
      grandTotal: 274,
    },
    {
      id: 'QK-84958',
      createdAtMillis: now - 3_600_000 * 3,
      status: 'OUT_FOR_DELIVERY',
      addressSnapshot:
        'Flat 402, Greenview Residency, 12th Main, Indiranagar, Bengaluru - 560038',
      deliverySlotLabel: 'Express 10-Min (10–15 mins)',
      paymentMethodLabel: 'QuickKart Wallet',
      paymentRef: 'DEMO_WALLET_318022',
      items: [
        {
          productId: 'p16',
          productName: 'Aashirvaad Shudh Chakki Atta',
          variantId: 'p16_v1',
          variantLabel: '5 kg',
          mrp: 295,
          unitPrice: 249,
          quantity: 1,
          imageKey: 'atta',
          colorHex: '#FEF3C7',
        },
        {
          productId: 'p12',
          productName: 'Amul Pasteurised Butter',
          variantId: 'p12_v1',
          variantLabel: '100 g',
          mrp: 60,
          unitPrice: 56,
          quantity: 2,
          imageKey: 'butter',
          colorHex: '#FEF3C7',
        },
      ],
      itemTotal: 361,
      deliveryFee: 0,
      totalSavings: 54,
      grandTotal: 361,
    },
  ];
}
