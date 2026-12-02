import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_ADDRESSES,
  DEFAULT_DELIVERY_SLOTS,
  DEFAULT_STORE_CONFIG,
  DEFAULT_USER_PROFILE,
  SEED_BRANDS,
  SEED_CATEGORIES,
  SEED_PRODUCTS,
  createSampleOrders,
} from '../data/seedData';
import {
  INITIAL_FILTER_STATE,
  ORDER_STATUS_LABELS,
  PAYMENT_METHODS,
  type Brand,
  type CartItem,
  type Category,
  type DeliverySlot,
  type OrderLineItem,
  type OrderRecord,
  type OrderStatus,
  type PaymentMethodType,
  type Product,
  type ProductFilterState,
  type SavedAddress,
  type StoreConfig,
  type UserProfile,
} from '../types/models';
import { computeCartSummary, filterAndSortProducts } from '../utils/commerce';
import { addressShortSummary, getDefaultVariant } from '../utils/format';

const STORAGE_KEY = 'quickkart_web_state_v1';

interface PersistedState {
  categories: Category[];
  brands: Brand[];
  products: Product[];
  cartItems: CartItem[];
  addresses: SavedAddress[];
  orders: OrderRecord[];
  deliverySlots: DeliverySlot[];
  storeConfig: StoreConfig;
  userProfile: UserProfile;
  notifyProductIds: string[];
  savedProductIds: string[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed.products && parsed.products.length > 0) {
        return {
          categories: parsed.categories ?? SEED_CATEGORIES,
          brands: parsed.brands ?? SEED_BRANDS,
          products: parsed.products,
          cartItems: parsed.cartItems ?? [],
          addresses: parsed.addresses?.length ? parsed.addresses : DEFAULT_ADDRESSES,
          orders: parsed.orders ?? createSampleOrders(),
          deliverySlots: parsed.deliverySlots?.length ? parsed.deliverySlots : DEFAULT_DELIVERY_SLOTS,
          storeConfig: parsed.storeConfig ?? DEFAULT_STORE_CONFIG,
          userProfile: parsed.userProfile ?? DEFAULT_USER_PROFILE,
          notifyProductIds: parsed.notifyProductIds ?? [],
          savedProductIds: parsed.savedProductIds ?? [],
        };
      }
    }
  } catch {
    // Fall back to fresh seed data if storage is unavailable or corrupted
  }
  return {
    categories: SEED_CATEGORIES,
    brands: SEED_BRANDS,
    products: SEED_PRODUCTS,
    cartItems: [],
    addresses: DEFAULT_ADDRESSES,
    orders: createSampleOrders(),
    deliverySlots: DEFAULT_DELIVERY_SLOTS,
    storeConfig: DEFAULT_STORE_CONFIG,
    userProfile: DEFAULT_USER_PROFILE,
    notifyProductIds: [],
    savedProductIds: [],
  };
}

export function useQuickKartStore() {
  const [state, setState] = useState<PersistedState>(loadInitialState);
  const [filterState, setFilterState] = useState<ProductFilterState>(INITIAL_FILTER_STATE);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isProcessingOrder, setIsProcessingOrder] = useState(false);
  const [lastPlacedOrder, setLastPlacedOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors
    }
  }, [state]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const t = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(t);
  }, [toastMessage]);

  const cartSummary = useMemo(
    () => computeCartSummary(state.cartItems, state.products, state.storeConfig),
    [state.cartItems, state.products, state.storeConfig]
  );

  const filteredProducts = useMemo(
    () => filterAndSortProducts(state.products, state.brands, state.categories, filterState),
    [state.products, state.brands, state.categories, filterState]
  );

  const availablePackSizes = useMemo(() => {
    const set = new Set<string>();
    state.products.forEach((p) => p.variants.forEach((v) => set.add(v.label)));
    return Array.from(set).sort();
  }, [state.products]);

  const notifySet = useMemo(() => new Set(state.notifyProductIds), [state.notifyProductIds]);
  const savedSet = useMemo(() => new Set(state.savedProductIds), [state.savedProductIds]);

  // Auth
  const verifyOtp = useCallback(
    (phone: string, otp: string): string | null => {
      const cleaned = phone.replace(/\D/g, '');
      if (cleaned.length !== 10) return 'Enter a valid 10-digit Indian mobile number';
      if (otp.trim() !== '1234') return 'Invalid OTP. Use demo OTP 1234';
      setState((prev) => ({
        ...prev,
        userProfile: { ...prev.userProfile, phone: cleaned, isLoggedIn: true },
      }));
      showToast('Welcome to QuickKart!');
      return null;
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setState((prev) => ({
      ...prev,
      userProfile: { ...prev.userProfile, isLoggedIn: false },
    }));
    showToast('Logged out successfully');
  }, [showToast]);

  // Filters
  const updateSearchQuery = useCallback((query: string) => {
    setFilterState((prev) => ({ ...prev, query }));
  }, []);

  const selectCategoryFilter = useCallback((categoryId: string | null) => {
    setFilterState((prev) => ({
      ...prev,
      categoryId,
      brandId: null,
      subBrand: null,
      shopCategory: null,
      subCategory: null,
    }));
  }, []);

  const selectBrandFilter = useCallback((brandId: string | null) => {
    setFilterState((prev) => ({
      ...prev,
      brandId,
      categoryId: null,
      subBrand: null,
      shopCategory: null,
      subCategory: null,
    }));
  }, []);

  const selectSubBrandFilter = useCallback((brandId: string, subBrand: string | null) => {
    setFilterState({ ...INITIAL_FILTER_STATE, brandId, subBrand });
  }, []);

  const selectShopCategoryFilter = useCallback(
    (shopCategory: string, subCategory: string | null) => {
      setFilterState({ ...INITIAL_FILTER_STATE, shopCategory, subCategory });
    },
    []
  );

  const setSubCategoryWithinCurrentFilter = useCallback((subCategory: string | null) => {
    setFilterState((prev) => ({ ...prev, subCategory }));
  }, []);

  const setCategoryWithinCurrentFilter = useCallback((categoryId: string | null) => {
    setFilterState((prev) => ({ ...prev, categoryId }));
  }, []);

  const clearAllFilters = useCallback(() => {
    setFilterState((prev) => ({
      ...INITIAL_FILTER_STATE,
      query: prev.query,
      categoryId: prev.categoryId,
      brandId: prev.brandId,
      subBrand: prev.subBrand,
      shopCategory: prev.shopCategory,
      subCategory: prev.subCategory,
    }));
  }, []);

  const resetFiltersCompletely = useCallback(() => {
    setFilterState(INITIAL_FILTER_STATE);
  }, []);

  // Cart & Notifications & Saved
  const toggleNotifyMe = useCallback(
    (productId: string, productName: string) => {
      setState((prev) => {
        const exists = prev.notifyProductIds.includes(productId);
        const next = exists
          ? prev.notifyProductIds.filter((id) => id !== productId)
          : [...prev.notifyProductIds, productId];
        showToast(
          exists
            ? `Removed stock alert for ${productName}`
            : `We'll notify you as soon as ${productName} is back in stock!`
        );
        return { ...prev, notifyProductIds: next };
      });
    },
    [showToast]
  );

  const toggleSaveForLater = useCallback(
    (productId: string, productName: string) => {
      setState((prev) => {
        const exists = prev.savedProductIds.includes(productId);
        const next = exists
          ? prev.savedProductIds.filter((id) => id !== productId)
          : [...prev.savedProductIds, productId];
        showToast(exists ? `Removed ${productName} from Saved` : `Saved ${productName} for later`);
        return { ...prev, savedProductIds: next };
      });
    },
    [showToast]
  );

  const addOrIncrementCart = useCallback(
    (product: Product, variantId?: string) => {
      const targetVid = variantId ?? getDefaultVariant(product).id;
      const variant = product.variants.find((v) => v.id === targetVid);
      if (!variant) return;
      if (variant.stock <= 0) {
        toggleNotifyMe(product.id, product.name);
        return;
      }
      setState((prev) => {
        const existing = prev.cartItems.find(
          (ci) => ci.productId === product.id && ci.variantId === variant.id
        );
        const currentQty = existing?.quantity ?? 0;
        if (currentQty >= variant.stock) {
          showToast(`Only ${variant.stock} left in stock for ${variant.label}`);
          return prev;
        }
        const nextItems = existing
          ? prev.cartItems.map((ci) =>
              ci.productId === product.id && ci.variantId === variant.id
                ? { ...ci, quantity: ci.quantity + 1 }
                : ci
            )
          : [...prev.cartItems, { productId: product.id, variantId: variant.id, quantity: 1 }];
        return { ...prev, cartItems: nextItems };
      });
    },
    [showToast, toggleNotifyMe]
  );

  const decrementCart = useCallback((productId: string, variantId: string) => {
    setState((prev) => {
      const nextItems = prev.cartItems
        .map((ci) =>
          ci.productId === productId && ci.variantId === variantId
            ? { ...ci, quantity: ci.quantity - 1 }
            : ci
        )
        .filter((ci) => ci.quantity > 0);
      return { ...prev, cartItems: nextItems };
    });
  }, []);

  const clearCart = useCallback(() => {
    setState((prev) => ({ ...prev, cartItems: [] }));
  }, []);

  const orderAgain = useCallback(
    (order: OrderRecord, onSuccess: () => void) => {
      let addedCount = 0;
      setState((prev) => {
        const productMap = new Map(prev.products.map((p) => [p.id, p]));
        let nextCart = [...prev.cartItems];

        for (const line of order.items) {
          const prod = productMap.get(line.productId);
          if (!prod) continue;
          const variant =
            prod.variants.find((v) => v.id === line.variantId) ?? getDefaultVariant(prod);
          if (variant.stock <= 0) continue;
          const idx = nextCart.findIndex(
            (ci) => ci.productId === prod.id && ci.variantId === variant.id
          );
          const existingQty = idx >= 0 ? nextCart[idx].quantity : 0;
          const targetQty = Math.min(existingQty + line.quantity, variant.stock);
          if (idx >= 0) {
            nextCart[idx] = { ...nextCart[idx], quantity: targetQty };
          } else {
            nextCart.push({ productId: prod.id, variantId: variant.id, quantity: targetQty });
          }
          addedCount++;
        }

        return { ...prev, cartItems: nextCart };
      });

      if (addedCount > 0) {
        showToast(`Added ${addedCount} item(s) from ${order.id} to your cart`);
        onSuccess();
      } else {
        showToast('Items from this order are currently out of stock');
      }
    },
    [showToast]
  );

  // Addresses
  const saveAddress = useCallback(
    (address: SavedAddress) => {
      setState((prev) => {
        const cleared = address.isDefault
          ? prev.addresses.map((a) => ({ ...a, isDefault: false }))
          : [...prev.addresses];
        const exists = cleared.some((a) => a.id === address.id);
        const next = exists
          ? cleared.map((a) => (a.id === address.id ? address : a))
          : [...cleared, address];
        return { ...prev, addresses: next };
      });
      showToast(`Saved address '${address.label}'`);
    },
    [showToast]
  );

  const setDefaultAddress = useCallback((addressId: string) => {
    setState((prev) => ({
      ...prev,
      addresses: prev.addresses.map((a) => ({ ...a, isDefault: a.id === addressId })),
    }));
  }, []);

  const deleteAddress = useCallback(
    (addressId: string) => {
      setState((prev) => {
        const remaining = prev.addresses.filter((a) => a.id !== addressId);
        if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
          remaining[0] = { ...remaining[0], isDefault: true };
        }
        return { ...prev, addresses: remaining };
      });
      showToast('Address deleted');
    },
    [showToast]
  );

  // Checkout
  const placeOrder = useCallback(
    (address: SavedAddress, slot: DeliverySlot, paymentMethod: PaymentMethodType) => {
      if (cartSummary.items.length === 0) {
        showToast('Your cart is empty');
        return;
      }
      const finalDeliveryFee = cartSummary.deliveryFee + slot.fee;
      const finalGrandTotal = cartSummary.itemTotal + finalDeliveryFee;

      if (paymentMethod === 'WALLET' && state.userProfile.walletBalance < finalGrandTotal) {
        showToast('Insufficient QuickKart Wallet balance. Please top up or choose UPI/COD.');
        return;
      }

      setIsProcessingOrder(true);
      const methodMeta = PAYMENT_METHODS.find((m) => m.type === paymentMethod) ?? PAYMENT_METHODS[0];
      const prefixMap: Record<PaymentMethodType, string> = {
        UPI: 'RZP_DEMO_UPI',
        CARD: 'RZP_DEMO_CARD',
        WALLET: 'QK_WALLET',
        COD: 'COD_ORDER',
      };
      const randHex = Math.random().toString(16).slice(2, 10).toUpperCase();
      const orderId = `QK-${Math.floor(10000 + Math.random() * 89999)}`;

      setTimeout(() => {
        const orderItems: OrderLineItem[] = cartSummary.items.map((ci) => ({
          productId: ci.product.id,
          productName: ci.product.name,
          variantId: ci.variant.id,
          variantLabel: ci.variant.label,
          mrp: ci.variant.mrp,
          unitPrice: ci.variant.sellingPrice,
          quantity: ci.quantity,
          imageKey: ci.product.imageKey,
          colorHex: ci.product.colorHex,
        }));

        const record: OrderRecord = {
          id: orderId,
          createdAtMillis: Date.now(),
          status: 'PLACED',
          addressSnapshot: `${address.label}: ${addressShortSummary(address)}`,
          deliverySlotLabel: `${slot.label} (${slot.timeRange})`,
          paymentMethodLabel: methodMeta.title,
          paymentRef: `${prefixMap[paymentMethod]}_${randHex}`,
          items: orderItems,
          itemTotal: cartSummary.itemTotal,
          deliveryFee: finalDeliveryFee,
          totalSavings: cartSummary.itemSavings,
          grandTotal: finalGrandTotal,
        };

        setState((prev) => {
          const orderedByKey = new Map<string, number>();
          orderItems.forEach((item) => {
            const k = `${item.productId}::${item.variantId}`;
            orderedByKey.set(k, (orderedByKey.get(k) ?? 0) + item.quantity);
          });

          const updatedProducts = prev.products.map((prod) => ({
            ...prod,
            variants: prod.variants.map((v) => {
              const q = orderedByKey.get(`${prod.id}::${v.id}`) ?? 0;
              return q > 0 ? { ...v, stock: Math.max(0, v.stock - q) } : v;
            }),
          }));

          const updatedProfile =
            paymentMethod === 'WALLET'
              ? {
                  ...prev.userProfile,
                  walletBalance: Math.max(0, prev.userProfile.walletBalance - finalGrandTotal),
                }
              : prev.userProfile;

          return {
            ...prev,
            products: updatedProducts,
            userProfile: updatedProfile,
            orders: [record, ...prev.orders],
            cartItems: [],
          };
        });

        setLastPlacedOrder(record);
        setIsProcessingOrder(false);
      }, 450);
    },
    [cartSummary, showToast, state.userProfile.walletBalance]
  );

  // Account
  const updateProfile = useCallback(
    (name: string, email: string, notificationsEnabled: boolean) => {
      setState((prev) => ({
        ...prev,
        userProfile: {
          ...prev.userProfile,
          name: name.trim() || prev.userProfile.name,
          email: email.trim() || prev.userProfile.email,
          notificationsEnabled,
        },
      }));
      showToast('Profile preferences updated');
    },
    [showToast]
  );

  const topUpWallet = useCallback(
    (amount: number) => {
      if (amount <= 0) return;
      setState((prev) => ({
        ...prev,
        userProfile: {
          ...prev.userProfile,
          walletBalance: prev.userProfile.walletBalance + amount,
        },
      }));
      showToast(`₹${Math.round(amount)} added to QuickKart Wallet`);
    },
    [showToast]
  );

  // Admin CRUD
  const adminSaveProduct = useCallback(
    (product: Product) => {
      setState((prev) => {
        const exists = prev.products.some((p) => p.id === product.id);
        const next = exists
          ? prev.products.map((p) => (p.id === product.id ? product : p))
          : [product, ...prev.products];
        return { ...prev, products: next };
      });
      showToast(`Saved product '${product.name}'`);
    },
    [showToast]
  );

  const adminDeleteProduct = useCallback(
    (productId: string) => {
      setState((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== productId),
      }));
      showToast('Product deleted');
    },
    [showToast]
  );

  const adminSaveCategory = useCallback(
    (category: Category) => {
      setState((prev) => {
        const exists = prev.categories.some((c) => c.id === category.id);
        const next = exists
          ? prev.categories.map((c) => (c.id === category.id ? category : c))
          : [...prev.categories, category];
        return { ...prev, categories: next };
      });
      showToast(`Saved category '${category.name}'`);
    },
    [showToast]
  );

  const adminDeleteCategory = useCallback(
    (categoryId: string) => {
      setState((prev) => ({
        ...prev,
        categories: prev.categories.filter((c) => c.id !== categoryId),
      }));
      showToast('Category deleted');
    },
    [showToast]
  );

  const adminSaveBrand = useCallback(
    (brand: Brand) => {
      setState((prev) => {
        const exists = prev.brands.some((b) => b.id === brand.id);
        const next = exists
          ? prev.brands.map((b) => (b.id === brand.id ? brand : b))
          : [...prev.brands, brand];
        return { ...prev, brands: next };
      });
      showToast(`Saved brand '${brand.name}'`);
    },
    [showToast]
  );

  const adminDeleteBrand = useCallback(
    (brandId: string) => {
      setState((prev) => ({
        ...prev,
        brands: prev.brands.filter((b) => b.id !== brandId),
      }));
      showToast('Brand deleted');
    },
    [showToast]
  );

  const adminUpdateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus) => {
      setState((prev) => ({
        ...prev,
        orders: prev.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
      }));
      showToast(`Order ${orderId} updated to ${ORDER_STATUS_LABELS[status]}`);
    },
    [showToast]
  );

  const adminSaveStoreConfig = useCallback(
    (config: StoreConfig) => {
      setState((prev) => ({ ...prev, storeConfig: config }));
      showToast('Delivery settings saved');
    },
    [showToast]
  );

  const adminSaveDeliverySlot = useCallback(
    (slot: DeliverySlot) => {
      setState((prev) => {
        const exists = prev.deliverySlots.some((s) => s.id === slot.id);
        const next = exists
          ? prev.deliverySlots.map((s) => (s.id === slot.id ? slot : s))
          : [...prev.deliverySlots, slot];
        return { ...prev, deliverySlots: next };
      });
      showToast(`Saved delivery slot '${slot.label}'`);
    },
    [showToast]
  );

  const adminDeleteDeliverySlot = useCallback(
    (slotId: string) => {
      setState((prev) => ({
        ...prev,
        deliverySlots: prev.deliverySlots.filter((s) => s.id !== slotId),
      }));
      showToast('Delivery slot removed');
    },
    [showToast]
  );

  return {
    ...state,
    filterState,
    setFilterState,
    filteredProducts,
    availablePackSizes,
    cartSummary,
    notifySet,
    savedSet,
    toastMessage,
    isProcessingOrder,
    lastPlacedOrder,
    clearLastPlacedOrder: () => setLastPlacedOrder(null),
    verifyOtp,
    logout,
    updateSearchQuery,
    selectCategoryFilter,
    selectBrandFilter,
    selectSubBrandFilter,
    selectShopCategoryFilter,
    setSubCategoryWithinCurrentFilter,
    setCategoryWithinCurrentFilter,
    clearAllFilters,
    resetFiltersCompletely,
    addOrIncrementCart,
    decrementCart,
    clearCart,
    toggleNotifyMe,
    toggleSaveForLater,
    orderAgain,
    saveAddress,
    setDefaultAddress,
    deleteAddress,
    placeOrder,
    updateProfile,
    topUpWallet,
    adminSaveProduct,
    adminDeleteProduct,
    adminSaveCategory,
    adminDeleteCategory,
    adminSaveBrand,
    adminDeleteBrand,
    adminUpdateOrderStatus,
    adminSaveStoreConfig,
    adminSaveDeliverySlot,
    adminDeleteDeliverySlot,
  };
}
