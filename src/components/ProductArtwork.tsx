import React, { useState } from 'react';
import {
  Apple,
  Baby,
  Beef,
  Bolt,
  Box,
  Coffee,
  Cookie,
  Cpu,
  Droplets,
  Flame,
  Flower2,
  Gift,
  HeartPulse,
  Home,
  IceCream,
  Milk,
  Package,
  Pill,
  ScrollText,
  ShoppingBasket,
  Sparkles,
  Utensils,
  Wheat,
} from 'lucide-react';
import type { Brand } from '../types/models';

export function QuickKartLogoBadge({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2">
      <div
        className={`flex items-center justify-center rounded-xl bg-[#FACC15] text-[#284D09] shadow-sm ${
          compact ? 'h-8 w-8' : 'h-11 w-11'
        }`}
      >
        <Bolt className={compact ? 'h-5 w-5 fill-[#284D09]' : 'h-6 w-6 fill-[#284D09]'} />
      </div>
      <div className="leading-none">
        <div
          className={`font-display font-extrabold tracking-tight ${
            compact ? 'text-lg text-white' : 'text-2xl text-[#1F2937]'
          }`}
        >
          Quick<span className={compact ? 'text-[#FACC15]' : 'text-[#5D9923]'}>Kart</span>
        </div>
        {!compact && (
          <div className="text-[11px] font-semibold text-[#6B7280] mt-0.5">
            10-Min Grocery Delivery
          </div>
        )}
      </div>
    </div>
  );
}

export function VegMark({ isVeg, size = 'sm' }: { isVeg: boolean; size?: 'sm' | 'md' }) {
  const outer = size === 'md' ? 'h-4 w-4 p-[2px]' : 'h-3.5 w-3.5 p-[2px]';
  const color = isVeg ? 'border-[#168341]' : 'border-[#DC2626]';
  const dot = isVeg ? 'bg-[#168341]' : 'bg-[#DC2626]';
  return (
    <span
      title={isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
      className={`inline-flex items-center justify-center rounded-[3px] border-[1.5px] bg-white ${outer} ${color}`}
    >
      <span className={`h-full w-full rounded-full ${dot}`} />
    </span>
  );
}

export function BrandVisualIcon({
  brand,
  size = 'md',
}: {
  brand: Pick<Brand, 'name' | 'colorHex' | 'logoUrl'>;
  size?: 'sm' | 'md' | 'lg';
}) {
  const [imgError, setImgError] = useState(false);
  const dims =
    size === 'sm' ? 'h-8 w-8 text-xs' : size === 'lg' ? 'h-14 w-14 text-lg' : 'h-11 w-11 text-sm';

  const initials = brand.name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-white font-display font-extrabold shadow-xs ${dims}`}
      style={{ color: brand.colorHex }}
    >
      {brand.logoUrl && !imgError ? (
        <img
          src={brand.logoUrl}
          alt={brand.name}
          onError={() => setImgError(true)}
          className="h-full w-full object-contain p-1.5"
        />
      ) : (
        <span
          className="flex h-full w-full items-center justify-center text-white"
          style={{ backgroundColor: brand.colorHex }}
        >
          {initials}
        </span>
      )}
    </div>
  );
}

export function CategoryIcon({
  iconKey,
  className = 'h-6 w-6',
}: {
  iconKey: string;
  className?: string;
}) {
  switch (iconKey) {
    case 'electronics':
      return <Cpu className={className} />;
    case 'fruits_veg':
    case 'veg':
    case 'fruits':
      return <Apple className={className} />;
    case 'foodgrains':
    case 'staples':
      return <Wheat className={className} />;
    case 'bakery_dairy':
    case 'dairy':
    case 'bakery':
      return <Milk className={className} />;
    case 'beverages':
    case 'drinks':
      return <Coffee className={className} />;
    case 'snacks_branded':
    case 'snacks':
    case 'breakfast':
      return <Cookie className={className} />;
    case 'beauty_hygiene':
    case 'personal':
      return <Sparkles className={className} />;
    case 'cleaning_household':
    case 'cleaning':
      return <Home className={className} />;
    case 'kitchen_garden_pets':
      return <Utensils className={className} />;
    case 'eggs_meat_fish':
      return <Beef className={className} />;
    case 'gourmet_world':
      return <Flame className={className} />;
    case 'baby_care':
      return <Baby className={className} />;
    case 'stationery_toys_gifts':
      return <Gift className={className} />;
    case 'paper_disposables':
      return <ScrollText className={className} />;
    case 'industrial_catering':
      return <Box className={className} />;
    case 'ayurveda_wellness':
      return <HeartPulse className={className} />;
    case 'frozen':
      return <IceCream className={className} />;
    case 'spices':
      return <Flame className={className} />;
    default:
      return <ShoppingBasket className={className} />;
  }
}

function resolveProductGlyph(imageKey: string) {
  const k = imageKey.toLowerCase();
  if (['milk', 'curd', 'butter', 'paneer', 'dairy', 'ghee'].some((x) => k.includes(x)))
    return { Icon: Milk, accent: '#0369A1', label: 'Dairy Fresh' };
  if (['tomato', 'onion', 'potato', 'okra', 'coriander', 'veg', 'apple', 'banana', 'mango', 'orange', 'pomegranate', 'fruit'].some((x) => k.includes(x)))
    return { Icon: Apple, accent: '#15803D', label: 'Farm Fresh' };
  if (['atta', 'dal', 'rice', 'flour', 'oats', 'cereal'].some((x) => k.includes(x)))
    return { Icon: Wheat, accent: '#B45309', label: 'Staples' };
  if (['oil', 'masala', 'spice', 'salt', 'honey', 'spread', 'sauce'].some((x) => k.includes(x)))
    return { Icon: Droplets, accent: '#C2410C', label: 'Kitchen' };
  if (['tea', 'coffee', 'juice', 'drink', 'water', 'soda'].some((x) => k.includes(x)))
    return { Icon: Coffee, accent: '#0F766E', label: 'Beverage' };
  if (['namkeen', 'chips', 'biscuit', 'cookie', 'choco', 'cake', 'bread', 'noodle', 'snack'].some((x) => k.includes(x)))
    return { Icon: Cookie, accent: '#9A3412', label: 'Snacks' };
  if (['soap', 'shampoo', 'cream', 'oral', 'beauty', 'groom', 'hair', 'deo', 'skin'].some((x) => k.includes(x)))
    return { Icon: Sparkles, accent: '#7E22CE', label: 'Personal Care' };
  if (['cleaner', 'detergent', 'dish', 'wash', 'fresh', 'pooja', 'home'].some((x) => k.includes(x)))
    return { Icon: Home, accent: '#047857', label: 'Household' };
  if (['medicine', 'ayurveda', 'health', 'antiseptic'].some((x) => k.includes(x)))
    return { Icon: Pill, accent: '#B91C1C', label: 'Wellness' };
  if (['baby', 'diaper'].some((x) => k.includes(x)))
    return { Icon: Baby, accent: '#BE185D', label: 'Baby Care' };
  if (['meat', 'egg', 'chicken', 'fish'].some((x) => k.includes(x)))
    return { Icon: Beef, accent: '#991B1B', label: 'Fresh Cut' };
  if (['tech', 'audio', 'elec', 'wearable'].some((x) => k.includes(x)))
    return { Icon: Cpu, accent: '#1D4ED8', label: 'Electronics' };
  if (['ice', 'frozen'].some((x) => k.includes(x)))
    return { Icon: IceCream, accent: '#0284C7', label: 'Frozen' };
  if (['garden', 'flower'].some((x) => k.includes(x)))
    return { Icon: Flower2, accent: '#15803D', label: 'Garden' };
  if (['gift', 'toy', 'stationery', 'pen'].some((x) => k.includes(x)))
    return { Icon: Gift, accent: '#6D28D9', label: 'Lifestyle' };
  return { Icon: Package, accent: '#437416', label: 'QuickKart' };
}

export function ProductVisual({
  name,
  subBrand,
  imageKey,
  colorHex,
  brandLogoUrl,
  size = 'md',
}: {
  name: string;
  subBrand?: string;
  imageKey: string;
  colorHex: string;
  brandLogoUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const [logoErr, setLogoErr] = useState(false);
  const { Icon, accent } = resolveProductGlyph(imageKey);
  const packHeight = size === 'sm' ? 'h-16 w-16' : size === 'lg' ? 'h-56 w-full' : 'h-32 w-full';
  const iconSize = size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-20 w-20' : 'h-12 w-12';

  return (
    <div
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-xl ${packHeight}`}
      style={{ backgroundColor: colorHex || '#EEF7E5' }}
    >
      {/* Subtle geometric packaging card */}
      <div
        className={`flex flex-col items-center justify-center rounded-2xl bg-white/85 shadow-sm ring-1 ring-black/5 ${
          size === 'sm' ? 'p-2' : size === 'lg' ? 'px-10 py-6' : 'px-5 py-3'
        }`}
      >
        <Icon className={iconSize} style={{ color: accent }} strokeWidth={1.8} />
        {size !== 'sm' && subBrand && (
          <span
            className="mt-1.5 max-w-[120px] truncate rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
            style={{ backgroundColor: accent }}
          >
            {subBrand}
          </span>
        )}
      </div>

      {brandLogoUrl && !logoErr && size !== 'sm' && (
        <img
          src={brandLogoUrl}
          alt={subBrand || name}
          onError={() => setLogoErr(true)}
          className="absolute bottom-2 right-2 h-6 w-6 rounded-md border border-black/10 bg-white object-contain p-0.5 shadow-xs"
        />
      )}
    </div>
  );
}
