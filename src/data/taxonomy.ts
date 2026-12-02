import type { Product } from '../types/models';

export interface ShopCategoryGroup {
  id: string;
  title: string;
  iconKey: string;
  allOptionLabel: string;
  subcategories: string[];
}

export const SHOP_CATEGORY_GROUPS: ShopCategoryGroup[] = [
  {
    id: 'shop_electronics',
    title: 'Electronic Appliances, Home & Kitchen Essentials',
    iconKey: 'electronics',
    allOptionLabel: 'All Electronic Appliances, Home & Kitchen Essentials',
    subcategories: [
      'Audio devices',
      'Electrical Accessories',
      'Home & Kitchen Appliances',
      'Personal Care & Grooming',
      'Smart Wearables',
    ],
  },
  {
    id: 'shop_fruits_veg',
    title: 'Fruits & Vegetables',
    iconKey: 'fruits_veg',
    allOptionLabel: 'All Fruits & Vegetables',
    subcategories: [
      'Cuts & Sprouts',
      'Exotic Fruits & Veggies',
      'Flower Bouquets, Bunches',
      'Fresh Fruits',
      'Fresh Vegetables',
      'Herbs & Seasonings',
      'Organic Fruits & Vegetables',
    ],
  },
  {
    id: 'shop_foodgrains',
    title: 'Foodgrains, Oil & Masala',
    iconKey: 'foodgrains',
    allOptionLabel: 'All Foodgrains, Oil & Masala',
    subcategories: [
      'Atta, Flours & Sooji',
      'Dals & Pulses',
      'Dry Fruits',
      'Edible Oils & Ghee',
      'Masalas & Spices',
      'Organic Staples',
      'Rice & Rice Products',
      'Salt, Sugar & Jaggery',
    ],
  },
  {
    id: 'shop_bakery_dairy',
    title: 'Bakery, Cake, Dairy & Fresh, Frozen',
    iconKey: 'bakery_dairy',
    allOptionLabel: 'All Bakery, Cake, Dairy & Fresh, Frozen',
    subcategories: [
      'Bakery Snacks',
      'Breads & Buns',
      'Cakes & Pastries',
      'Cookies, Rusk & Khari',
      'Dairy',
      'Fresh & Frozen',
      'Non Dairy',
    ],
  },
  {
    id: 'shop_beverages',
    title: 'Beverages',
    iconKey: 'beverages',
    allOptionLabel: 'All Beverages',
    subcategories: [
      'Coffee',
      'Energy & Soft Drinks',
      'Fruit Juices & Drinks',
      'Nutrition Mix, Supplement',
      'Tea',
      'Water',
    ],
  },
  {
    id: 'shop_snacks_branded',
    title: 'Snacks & Branded Foods',
    iconKey: 'snacks_branded',
    allOptionLabel: 'All Snacks & Branded Foods',
    subcategories: [
      'Biscuits & Cookies',
      'Breakfast Cereals',
      'Chocolates & Candies',
      'Indian Mithai',
      'Noodle, Pasta, Vermicelli',
      'Pickles & Chutney',
      'Ready To Cook & Eat',
      'Snacks & Namkeen',
      'Spreads, Sauces, Ketchup',
    ],
  },
  {
    id: 'shop_beauty_hygiene',
    title: 'Body Care & Beauty',
    iconKey: 'beauty_hygiene',
    allOptionLabel: 'All Body Care & Beauty',
    subcategories: [
      'Bath & Hand Wash',
      'Fragrances & Deos',
      'Hair Care',
      'Health & Medicine',
      'Makeup',
      "Men's Grooming",
      'Oral Care',
      'Sexual Wellness',
      'Skin Care',
    ],
  },
  {
    id: 'shop_cleaning',
    title: 'Cleaning & Household',
    iconKey: 'cleaning_household',
    allOptionLabel: 'All Cleaning & Household',
    subcategories: [
      'All Purpose Cleaners',
      'Bins & Bathroom Ware',
      'Car & Shoe Care',
      'Detergents & Dishwash',
      'Disposables, Garbage Bag',
      'Fresheners & Repellents',
      'Mops, Brushes & Scrubs',
      'Party & Festive Needs',
      'Pooja Needs',
      'Stationery',
    ],
  },
  {
    id: 'shop_kitchen_pets',
    title: 'Kitchen, Garden & Pets',
    iconKey: 'kitchen_garden_pets',
    allOptionLabel: 'All Kitchen, Garden & Pets',
    subcategories: ['Gardening', 'Steel Utensils', 'Storage & Accessories'],
  },
  {
    id: 'shop_eggs_meat',
    title: 'Eggs, Meat & Fish',
    iconKey: 'eggs_meat_fish',
    allOptionLabel: 'All Eggs, Meat & Fish',
    subcategories: [
      'Eggs',
      'Mutton & Lamb',
      'Pork & Other Meats',
      'Poultry',
      'Sausages, Bacon & Salami',
    ],
  },
  {
    id: 'shop_gourmet',
    title: 'Gourmet & World Food',
    iconKey: 'gourmet_world',
    allOptionLabel: 'All Gourmet & World Food',
    subcategories: [
      'Cereals & Breakfast',
      'Chocolates & Biscuits',
      'Drinks & Beverages',
      'Oils & Vinegar',
      'Sauces, Spreads & Dips',
      'Snacks, Dry Fruits, Nuts',
      'Tinned & Processed Food',
    ],
  },
  {
    id: 'shop_baby_care',
    title: 'Baby Care, Female & Hygiene',
    iconKey: 'baby_care',
    allOptionLabel: 'All Baby Care, Female & Hygiene',
    subcategories: [
      'Baby Accessories',
      'Baby Bath & Hygiene',
      'Baby Food & Formula',
      'Diapers & Wipes',
      'Feminine Hygiene',
    ],
  },
  {
    id: 'shop_stationery_toys_gifts',
    title: 'Stationery, Toys & Gifts',
    iconKey: 'stationery_toys_gifts',
    allOptionLabel: 'All Stationery, Toys & Gifts',
    subcategories: [
      'Gift Hampers & Wrapping',
      'Notebooks, Pens & School Supplies',
      'Office & Art Stationery',
      'Toys, Games & Puzzles',
    ],
  },
  {
    id: 'shop_paper_disposables',
    title: 'Paper Goods & Disposables',
    iconKey: 'paper_disposables',
    allOptionLabel: 'All Paper Goods & Disposables',
    subcategories: [
      'Aluminium Foil & Food Wraps',
      'Garbage Bags & Bin Liners',
      'Paper Plates, Cups & Cutlery',
      'Tissues, Napkins & Kitchen Rolls',
    ],
  },
  {
    id: 'shop_industrial_catering',
    title: 'Industrial & Catering',
    iconKey: 'industrial_catering',
    allOptionLabel: 'All Industrial & Catering',
    subcategories: [
      'Bulk HoReCa Oils & Staples',
      'Catering Containers & Packaging',
      'Commercial Sauces & Seasonings',
      'Institutional Cleaning & Hygiene',
    ],
  },
  {
    id: 'shop_ayurveda_wellness',
    title: 'Ayurveda, Health & Wellness',
    iconKey: 'ayurveda_wellness',
    allOptionLabel: 'All Ayurveda, Health & Wellness',
    subcategories: [
      'Ayurvedic Juices & Tonics',
      'Chyawanprash & Immunity',
      'Herbal Supplements & Digestives',
      'Pain Relief & First Aid',
    ],
  },
];

const SEARCH_ALIASES: Record<string, string[]> = {
  shop_electronics: ['electronics', 'electronic appliances', 'appliances', 'home & kitchen essentials'],
  shop_bakery_dairy: ['bakery', 'cake', 'cakes', 'dairy', 'fresh', 'frozen', 'ice cream'],
  shop_beauty_hygiene: ['body care', 'beauty', 'beauty & hygiene', 'skin', 'hair'],
  shop_baby_care: ['baby care', 'female', 'feminine', 'hygiene', 'diapers'],
  shop_stationery_toys_gifts: ['stationary', 'stationery', 'toys', 'gifts', 'school', 'pens'],
  shop_paper_disposables: ['paper goods', 'disposable', 'disposables', 'tissues', 'napkins', 'plates', 'foil'],
  shop_industrial_catering: ['industrial', 'catering', 'cattering', 'horeca', 'bulk', 'commercial'],
  shop_ayurveda_wellness: ['ayurveda', 'ayurvedic', 'health', 'wellness', 'chyawanprash', 'herbal', 'immunity'],
};

export function matchesGroupQuery(group: ShopCategoryGroup, rawQuery: string): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const normalizedTitle = group.title.toLowerCase().replace(/,/g, '');
  const normalizedQuery = q.replace(/,/g, '').replace(/\s+/g, ' ');
  return (
    group.title.toLowerCase().includes(q) ||
    normalizedTitle.includes(normalizedQuery) ||
    group.subcategories.some((s) => s.toLowerCase().includes(q)) ||
    (SEARCH_ALIASES[group.id] ?? []).some((a) => a.includes(q) || normalizedQuery.includes(a))
  );
}

const LEAF_FILTERS_BY_SUBCATEGORY: Record<string, string[]> = {
  'Dals & Pulses': ['Cereals & Millets', 'Toor, Channa & Moong Dal', 'Urad & Other Dals'],
  'Atta, Flours & Sooji': ['Chakki & Sharbati Atta', 'Besan, Sooji & Maida', 'Millet & Multigrain'],
  'Edible Oils & Ghee': ['Sunflower & Mustard Oil', 'Pure Cow Ghee'],
  'Masalas & Spices': ['Powdered Spices', 'Blended Masalas'],
  'Salt, Sugar & Jaggery': ['Iodised & Rock Salt', 'Jaggery & Sugar'],
  'Fresh Vegetables': ['Potato, Onion & Tomato', 'Greens & Beans'],
  'Fresh Fruits': ['Daily Fruits', 'Seasonal & Citrus'],
  Dairy: ['Milk', 'Butter & Paneer'],
  Tea: ['Leaf & Dust Tea', 'CTC & Assam Tea'],
  'Biscuits & Cookies': ['Glucose & Marie', 'Cream & Choco Cookies'],
  'Snacks & Namkeen': ['Bhujia & Sev', 'Chips & Nachos', 'Oats & Healthy Crunch'],
  'Detergents & Dishwash': ['Detergent Powders', 'Liquid & Matic Wash'],
  'Bath & Hand Wash': ['Bathing Soaps', 'Hand & Body Wash'],
  'Health & Medicine': ['Antiseptics & First Aid', 'Immunity & Chyawanprash'],
};

export function leafFiltersFor(subCategory: string | null | undefined): string[] {
  if (!subCategory) return [];
  return LEAF_FILTERS_BY_SUBCATEGORY[subCategory] ?? [];
}

export function matchesLeafFilter(product: Product, leafFilter: string): boolean {
  const text = `${product.name} ${product.description} ${product.subBrand}`.toLowerCase();
  const hasAny = (keywords: string[]) => keywords.some((k) => text.includes(k));

  switch (leafFilter) {
    case 'Cereals & Millets':
      return hasAny(['soya', 'poha', 'millet', 'ragi', 'jowar', 'bajra', 'daliya', 'quinoa', 'oats', 'sabudana']);
    case 'Toor, Channa & Moong Dal':
      return hasAny(['toor', 'arhar', 'chana', 'channa', 'moong', 'mung', 'besan']);
    case 'Urad & Other Dals':
      return hasAny(['urad', 'masoor', 'rajma', 'lobhiya', 'lobia', 'moth', 'kulthi', 'matar', 'mixed dal', 'panchratna', 'kabuli']);
    case 'Chakki & Sharbati Atta':
      return hasAny(['atta', 'sharbati', 'wheat']);
    case 'Besan, Sooji & Maida':
      return hasAny(['besan', 'sooji', 'suji', 'rava', 'maida']);
    case 'Millet & Multigrain':
      return hasAny(['multigrain', 'millet', 'ragi', 'jowar', 'bajra']);
    case 'Sunflower & Mustard Oil':
      return text.includes('oil');
    case 'Pure Cow Ghee':
      return text.includes('ghee');
    case 'Powdered Spices':
      return hasAny(['turmeric', 'haldi', 'chilli', 'mirch', 'coriander', 'dhaniya', 'cumin']);
    case 'Blended Masalas':
      return hasAny(['garam', 'masala', 'chole', 'sambhar', 'pav bhaji']);
    case 'Iodised & Rock Salt':
      return text.includes('salt');
    case 'Jaggery & Sugar':
      return hasAny(['jaggery', 'gud', 'sugar']);
    case 'Potato, Onion & Tomato':
      return hasAny(['potato', 'onion', 'tomato']);
    case 'Greens & Beans':
      return hasAny(['bhindi', 'okra', 'palak', 'spinach', 'coriander', 'beans', 'peas']);
    case 'Daily Fruits':
      return hasAny(['banana', 'apple', 'pomegranate']);
    case 'Seasonal & Citrus':
      return hasAny(['mango', 'orange', 'citrus']);
    case 'Milk':
      return text.includes('milk');
    case 'Butter & Paneer':
      return hasAny(['butter', 'paneer', 'cheese']);
    case 'Leaf & Dust Tea':
      return hasAny(['red label', 'leaf', 'green']);
    case 'CTC & Assam Tea':
      return hasAny(['gold', 'assam', 'ctc']);
    case 'Glucose & Marie':
      return hasAny(['parle-g', 'gluco', 'nutrichoice', 'marie']);
    case 'Cream & Choco Cookies':
      return hasAny(['oreo', 'bourbon', 'good day', 'hide & seek', 'dark fantasy', 'choco']);
    case 'Bhujia & Sev':
      return hasAny(['bhujia', 'khatta meetha', 'kaju mixture', 'namkeen', 'moong dal']);
    case 'Chips & Nachos':
      return hasAny(["lay's", 'lays', 'kurkure', 'chips', 'nacho']);
    case 'Oats & Healthy Crunch':
      return hasAny(['oats', 'quaker', 'crunch']);
    case 'Detergent Powders':
      return hasAny(['powder', 'tide', 'ariel', 'ghadi']);
    case 'Liquid & Matic Wash':
      return hasAny(['vim', 'gel', 'liquid', 'matic', 'dishwash']);
    case 'Bathing Soaps':
      return hasAny(['soap', 'lux', 'lifebuoy']);
    case 'Hand & Body Wash':
      return hasAny(['hand', 'body', 'wash']);
    case 'Antiseptics & First Aid':
      return hasAny(['dettol', 'antiseptic']);
    case 'Immunity & Chyawanprash':
      return hasAny(['chyawanprash', 'immunity']);
    default:
      return text.includes(leafFilter.toLowerCase());
  }
}

export function findGroupByTitle(title: string): ShopCategoryGroup | undefined {
  return SHOP_CATEGORY_GROUPS.find((g) => g.title === title);
}

export interface HomeShopCategoryTile {
  id: string;
  label: string;
  iconKey: string;
  shopCategoryTitle: string;
  subCategory?: string;
  bgHex: string;
}

export const HOME_SUMMARY_CATEGORIES: HomeShopCategoryTile[] = [
  { id: 'beauty_hygiene', label: 'Body care & beauty', iconKey: 'beauty_hygiene', shopCategoryTitle: 'Body Care & Beauty', bgHex: '#F5EEFF' },
  { id: 'cleaning_household', label: 'Cleaning & household', iconKey: 'cleaning_household', shopCategoryTitle: 'Cleaning & Household', bgHex: '#ECFDF5' },
  { id: 'snacks_branded', label: 'Snacks & branded foods', iconKey: 'snacks_branded', shopCategoryTitle: 'Snacks & Branded Foods', bgHex: '#FFF4DE' },
  { id: 'gourmet_world', label: 'Gourmet & world food', iconKey: 'gourmet_world', shopCategoryTitle: 'Gourmet & World Food', bgHex: '#FEF3C7' },
  { id: 'beverages', label: 'Beverages', iconKey: 'beverages', shopCategoryTitle: 'Beverages', bgHex: '#EAF7F5' },
  { id: 'baby_care', label: 'Baby care, female & hygiene', iconKey: 'baby_care', shopCategoryTitle: 'Baby Care, Female & Hygiene', bgHex: '#FCEEF5' },
  { id: 'bakery_dairy', label: 'Bakery, cake, dairy & fresh, frozen', iconKey: 'bakery_dairy', shopCategoryTitle: 'Bakery, Cake, Dairy & Fresh, Frozen', bgHex: '#E8F3FF' },
  { id: 'pharmacy_store', label: 'Pharmacy store', iconKey: 'ayurveda_wellness', shopCategoryTitle: 'Body Care & Beauty', subCategory: 'Health & Medicine', bgHex: '#FEE2E2' },
  { id: 'foodgrains_oil', label: 'Foodgrains, oils & masalas', iconKey: 'foodgrains', shopCategoryTitle: 'Foodgrains, Oil & Masala', bgHex: '#FEF6E4' },
];
