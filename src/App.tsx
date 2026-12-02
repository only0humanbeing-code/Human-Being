import React, { useMemo, useState } from 'react';
import {
  ChevronRight,
  Grid2x2,
  Home,
  Package,
  ShoppingCart,
  User,
} from 'lucide-react';
import { AddEditAddressModal, AddressPickerModal } from './components/AddressPickerModal';
import { FilterSortModal } from './components/FilterSortModal';
import { AccountScreen } from './screens/AccountScreen';
import { AdminScreen } from './screens/AdminScreen';
import { CartScreen } from './screens/CartScreen';
import { CatalogScreen } from './screens/CatalogScreen';
import { CheckoutScreen } from './screens/CheckoutScreen';
import { HomeScreen } from './screens/HomeScreen';
import { LoginScreen } from './screens/LoginScreen';
import {
  ManufacturerBrandsScreen,
  ShopByManufacturerScreen,
} from './screens/ManufacturersScreens';
import { OrdersScreen } from './screens/OrdersScreen';
import { ProductDetailScreen } from './screens/ProductDetailScreen';
import { ShopByCategoryScreen } from './screens/ShopByCategoryScreen';
import { useQuickKartStore } from './store/useQuickKartStore';
import type { Product, SavedAddress } from './types/models';
import { countActiveFilters } from './utils/commerce';
import { formatInr, getDefaultVariant } from './utils/format';

type Route =
  | { name: 'home' }
  | { name: 'categories' }
  | { name: 'orders' }
  | { name: 'cart' }
  | { name: 'account' }
  | { name: 'manufacturers' }
  | { name: 'manufacturerDetail'; brandId: string }
  | { name: 'catalog'; title: string; subtitle?: string }
  | { name: 'productDetail'; productId: string }
  | { name: 'checkout' }
  | { name: 'admin' };

const PRIMARY_TABS: Array<{
  id: 'home' | 'categories' | 'orders' | 'cart' | 'account';
  label: string;
  Icon: React.ComponentType<{ className?: string }>;
}> = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'categories', label: 'Categories', Icon: Grid2x2 },
  { id: 'orders', label: 'Orders', Icon: Package },
  { id: 'cart', label: 'Cart', Icon: ShoppingCart },
  { id: 'account', label: 'Account', Icon: User },
];

export default function App() {
  const store = useQuickKartStore();
  const [stack, setStack] = useState<Route[]>([{ name: 'home' }]);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [addressPickerOpen, setAddressPickerOpen] = useState(false);
  const [addressFormTarget, setAddressFormTarget] = useState<SavedAddress | 'new' | null>(null);

  const current = stack[stack.length - 1];

  const pushRoute = (route: Route) => {
    setStack((prev) => [...prev, route]);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const replaceTab = (tab: 'home' | 'categories' | 'orders' | 'cart' | 'account') => {
    store.clearLastPlacedOrder();
    setStack([{ name: tab }]);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const popRoute = () => {
    store.clearLastPlacedOrder();
    setStack((prev) => (prev.length > 1 ? prev.slice(0, -1) : [{ name: 'home' }]));
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const activeAddress =
    store.addresses.find((a) => a.isDefault) ?? store.addresses[0];
  const activeFilterCount = countActiveFilters(store.filterState);

  const savedProducts = useMemo(
    () => store.products.filter((p) => store.savedSet.has(p.id)),
    [store.products, store.savedSet]
  );

  // If logged out, show Login Screen
  if (!store.userProfile.isLoggedIn) {
    return (
      <>
        <LoginScreen
          defaultPhone={store.userProfile.phone}
          onVerifyOtp={store.verifyOtp}
        />
        {store.toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-[#1F2937] px-4 py-2.5 text-xs font-bold text-white shadow-xl"
          >
            {store.toastMessage}
          </div>
        )}
      </>
    );
  }

  const openSearchCatalog = (initialQuery = '') => {
    store.resetFiltersCompletely();
    if (initialQuery.trim()) {
      store.updateSearchQuery(initialQuery.trim());
    }
    pushRoute({
      name: 'catalog',
      title: initialQuery.trim() ? `Results for "${initialQuery.trim()}"` : 'Explore Groceries',
      subtitle: 'All 10-minute essentials',
    });
  };

  const openShopCategoryProducts = (shopCategory: string, subCategory: string | null = null) => {
    store.selectShopCategoryFilter(shopCategory, subCategory);
    pushRoute({
      name: 'catalog',
      title: subCategory || shopCategory,
      subtitle: subCategory ? shopCategory : 'All aisles in department',
    });
  };

  const openSubBrandProducts = (brandId: string, subBrand: string | null) => {
    const brand = store.brands.find((b) => b.id === brandId);
    store.selectSubBrandFilter(brandId, subBrand);
    pushRoute({
      name: 'catalog',
      title: subBrand || brand?.name || 'Brand Store',
      subtitle: subBrand && brand ? `Manufactured by ${brand.name}` : brand?.tagline,
    });
  };

  const openProduct = (product: Product) => {
    pushRoute({ name: 'productDetail', productId: product.id });
  };

  const showBottomNav =
    current.name === 'home' ||
    current.name === 'categories' ||
    current.name === 'orders' ||
    current.name === 'cart' ||
    current.name === 'account' ||
    current.name === 'catalog' ||
    current.name === 'manufacturers' ||
    current.name === 'manufacturerDetail';

  const showFloatingCartBar =
    store.cartSummary.totalCount > 0 &&
    showBottomNav &&
    current.name !== 'cart';

  const activeTabName =
    current.name === 'home' ||
    current.name === 'categories' ||
    current.name === 'orders' ||
    current.name === 'cart' ||
    current.name === 'account'
      ? current.name
      : 'home';

  return (
    <div className="min-h-screen bg-[#F4F6F8] text-[#1F2937]">
      {/* Active Screen */}
      {current.name === 'home' && (
        <HomeScreen
          products={store.products}
          brands={store.brands}
          orders={store.orders}
          cartItems={store.cartItems}
          activeAddress={activeAddress}
          storeConfig={store.storeConfig}
          notifySet={store.notifySet}
          activeFilterCount={activeFilterCount}
          onOpenAddressPicker={() => setAddressPickerOpen(true)}
          onOpenSearchCatalog={openSearchCatalog}
          onOpenFilterModal={() => {
            store.resetFiltersCompletely();
            pushRoute({ name: 'catalog', title: 'Explore Groceries' });
            setFilterModalOpen(true);
          }}
          onOpenShopByCategory={() => replaceTab('categories')}
          onOpenShopCategoryProducts={openShopCategoryProducts}
          onOpenAllManufacturers={() => pushRoute({ name: 'manufacturers' })}
          onOpenManufacturer={(brandId) =>
            pushRoute({ name: 'manufacturerDetail', brandId })
          }
          onOpenProduct={openProduct}
          onOpenAdmin={() => pushRoute({ name: 'admin' })}
          onOpenOrders={() => replaceTab('orders')}
          onOpenAccount={() => replaceTab('account')}
          onAdd={store.addOrIncrementCart}
          onIncrement={store.addOrIncrementCart}
          onDecrement={store.decrementCart}
          onNotify={(p) => store.toggleNotifyMe(p.id, p.name)}
        />
      )}

      {current.name === 'categories' && (
        <ShopByCategoryScreen
          products={store.products}
          onBack={stack.length > 1 ? popRoute : undefined}
          onSelectShopCategory={(dept, sub) => openShopCategoryProducts(dept, sub)}
        />
      )}

      {current.name === 'manufacturers' && (
        <ShopByManufacturerScreen
          brands={store.brands}
          products={store.products}
          onBack={popRoute}
          onSelectManufacturer={(brandId) =>
            pushRoute({ name: 'manufacturerDetail', brandId })
          }
        />
      )}

      {current.name === 'manufacturerDetail' && (() => {
        const brand = store.brands.find((b) => b.id === current.brandId) ?? store.brands[0];
        return (
          <ManufacturerBrandsScreen
            brand={brand}
            products={store.products}
            cartItems={store.cartItems}
            notifySet={store.notifySet}
            onBack={popRoute}
            onOpenSubBrand={openSubBrandProducts}
            onOpenProduct={openProduct}
            onAdd={store.addOrIncrementCart}
            onIncrement={store.addOrIncrementCart}
            onDecrement={store.decrementCart}
            onNotify={(p) => store.toggleNotifyMe(p.id, p.name)}
          />
        );
      })()}

      {current.name === 'catalog' && (
        <CatalogScreen
          title={
            store.filterState.subCategory ||
            store.filterState.subBrand ||
            current.title
          }
          subtitle={current.subtitle}
          products={store.filteredProducts}
          brands={store.brands}
          categories={store.categories}
          filterState={store.filterState}
          cartItems={store.cartItems}
          notifySet={store.notifySet}
          onBack={popRoute}
          onUpdateQuery={store.updateSearchQuery}
          onSelectSubCategory={store.setSubCategoryWithinCurrentFilter}
          onSelectCategoryChip={store.setCategoryWithinCurrentFilter}
          onOpenFilterModal={() => setFilterModalOpen(true)}
          onClearFilters={store.clearAllFilters}
          onOpenProduct={openProduct}
          onAdd={store.addOrIncrementCart}
          onIncrement={store.addOrIncrementCart}
          onDecrement={store.decrementCart}
          onNotify={(p) => store.toggleNotifyMe(p.id, p.name)}
        />
      )}

      {current.name === 'productDetail' && (() => {
        const product =
          store.products.find((p) => p.id === current.productId) ?? store.products[0];
        const brand = store.brands.find((b) => b.id === product.brandId);
        return (
          <ProductDetailScreen
            product={product}
            brand={brand}
            cartItems={store.cartItems}
            totalCartCount={store.cartSummary.totalCount}
            etaMinutes={store.storeConfig.etaMinutes}
            isSaved={store.savedSet.has(product.id)}
            isNotified={store.notifySet.has(product.id)}
            onBack={popRoute}
            onOpenSearch={() => openSearchCatalog('')}
            onOpenCart={() => replaceTab('cart')}
            onSeeMoreBrand={openSubBrandProducts}
            onToggleSave={store.toggleSaveForLater}
            onAdd={store.addOrIncrementCart}
            onIncrement={store.addOrIncrementCart}
            onDecrement={store.decrementCart}
            onNotify={(p) => store.toggleNotifyMe(p.id, p.name)}
          />
        );
      })()}

      {current.name === 'cart' && (
        <CartScreen
          cartSummary={store.cartSummary}
          etaMinutes={store.storeConfig.etaMinutes}
          onBack={stack.length > 1 ? popRoute : undefined}
          onBrowseGroceries={() => replaceTab('home')}
          onOpenProduct={openProduct}
          onIncrement={store.addOrIncrementCart}
          onDecrement={store.decrementCart}
          onClearCart={store.clearCart}
          onProceedToCheckout={() => {
            store.clearLastPlacedOrder();
            pushRoute({ name: 'checkout' });
          }}
        />
      )}

      {current.name === 'checkout' && (
        <CheckoutScreen
          cartSummary={store.cartSummary}
          addresses={store.addresses}
          deliverySlots={store.deliverySlots}
          walletBalance={store.userProfile.walletBalance}
          isProcessingOrder={store.isProcessingOrder}
          lastPlacedOrder={store.lastPlacedOrder}
          onBack={popRoute}
          onAddNewAddress={() => setAddressFormTarget('new')}
          onPlaceOrder={store.placeOrder}
          onViewOrders={() => replaceTab('orders')}
          onContinueShopping={() => replaceTab('home')}
        />
      )}

      {current.name === 'orders' && (
        <OrdersScreen
          orders={store.orders}
          onOrderAgain={(order) =>
            store.orderAgain(order, () => replaceTab('cart'))
          }
          onBrowseGroceries={() => replaceTab('home')}
        />
      )}

      {current.name === 'account' && (
        <AccountScreen
          userProfile={store.userProfile}
          addresses={store.addresses}
          savedProducts={savedProducts}
          onUpdateProfile={store.updateProfile}
          onTopUpWallet={store.topUpWallet}
          onAddAddress={() => setAddressFormTarget('new')}
          onEditAddress={(addr) => setAddressFormTarget(addr)}
          onDeleteAddress={store.deleteAddress}
          onSetDefaultAddress={store.setDefaultAddress}
          onOpenProduct={openProduct}
          onAddSavedToCart={(prod) =>
            store.addOrIncrementCart(prod, getDefaultVariant(prod).id)
          }
          onRemoveSaved={store.toggleSaveForLater}
          onOpenAdmin={() => pushRoute({ name: 'admin' })}
          onLogout={store.logout}
        />
      )}

      {current.name === 'admin' && (
        <AdminScreen
          products={store.products}
          categories={store.categories}
          brands={store.brands}
          orders={store.orders}
          deliverySlots={store.deliverySlots}
          storeConfig={store.storeConfig}
          onBack={popRoute}
          onSaveProduct={store.adminSaveProduct}
          onDeleteProduct={store.adminDeleteProduct}
          onSaveCategory={store.adminSaveCategory}
          onDeleteCategory={store.adminDeleteCategory}
          onSaveBrand={store.adminSaveBrand}
          onDeleteBrand={store.adminDeleteBrand}
          onUpdateOrderStatus={store.adminUpdateOrderStatus}
          onSaveStoreConfig={store.adminSaveStoreConfig}
          onSaveDeliverySlot={store.adminSaveDeliverySlot}
          onDeleteDeliverySlot={store.adminDeleteDeliverySlot}
        />
      )}

      {/* Floating QuickGreen View Cart Banner */}
      {showFloatingCartBar && (
        <div className="pointer-events-none fixed inset-x-0 bottom-[68px] z-30 flex justify-center px-4">
          <button
            type="button"
            onClick={() => replaceTab('cart')}
            aria-label={`View Cart: ${store.cartSummary.totalCount} items totaling ${formatInr(store.cartSummary.grandTotal)}`}
            className="pointer-events-auto flex w-full max-w-md items-center justify-between rounded-2xl bg-[#5D9923] px-4 py-3 text-white shadow-xl ring-2 ring-white transition hover:bg-[#437416]"
          >
            <div className="flex items-center gap-3 text-left">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 font-display text-sm font-extrabold">
                {store.cartSummary.totalCount}
              </span>
              <div className="leading-tight">
                <div className="text-xs font-semibold text-white/85">
                  {store.cartSummary.totalCount}{' '}
                  {store.cartSummary.totalCount === 1 ? 'item' : 'items'} in basket
                </div>
                <div className="font-display text-sm font-extrabold">
                  {formatInr(store.cartSummary.grandTotal)}
                  {store.cartSummary.itemSavings > 0 && (
                    <span className="ml-1.5 rounded bg-[#FACC15] px-1.5 py-0.5 text-[10px] font-extrabold text-[#284D09]">
                      Save {formatInr(store.cartSummary.itemSavings)}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 text-xs font-extrabold">
              View Cart
              <ChevronRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      )}

      {/* Persistent Bottom Navigation Bar */}
      {showBottomNav && (
        <nav
          aria-label="Primary Navigation"
          className="fixed inset-x-0 bottom-0 z-30 border-t border-gray-200 bg-white/95 backdrop-blur-md"
        >
          <div className="mx-auto grid max-w-4xl grid-cols-5">
            {PRIMARY_TABS.map(({ id, label, Icon }) => {
              const active = activeTabName === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => replaceTab(id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex flex-col items-center justify-center gap-0.5 py-2.5 text-[11px] font-bold transition ${
                    active
                      ? 'text-[#5D9923]'
                      : 'text-[#6B7280] hover:text-[#1F2937]'
                  }`}
                >
                  <div className="relative">
                    <Icon className="h-5 w-5" />
                    {id === 'cart' && store.cartSummary.totalCount > 0 && (
                      <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E05353] px-1 text-[10px] font-extrabold text-white">
                        {store.cartSummary.totalCount}
                      </span>
                    )}
                  </div>
                  <span>{label}</span>
                  {active && (
                    <span className="absolute top-0 h-0.5 w-10 rounded-full bg-[#5D9923]" />
                  )}
                </button>
              );
            })}
          </div>
        </nav>
      )}

      {/* Filter & Sort Modal */}
      {filterModalOpen && (
        <FilterSortModal
          filterState={store.filterState}
          brands={store.brands}
          availablePackSizes={store.availablePackSizes}
          onApply={(next) => store.setFilterState(next)}
          onClear={store.clearAllFilters}
          onClose={() => setFilterModalOpen(false)}
        />
      )}

      {/* Address Picker Modal */}
      {addressPickerOpen && (
        <AddressPickerModal
          addresses={store.addresses}
          onSelectDefault={store.setDefaultAddress}
          onAddAddress={() => setAddressFormTarget('new')}
          onClose={() => setAddressPickerOpen(false)}
        />
      )}

      {/* Add/Edit Address Modal */}
      {addressFormTarget !== null && (
        <AddEditAddressModal
          initial={addressFormTarget === 'new' ? null : addressFormTarget}
          onSave={store.saveAddress}
          onClose={() => setAddressFormTarget(null)}
        />
      )}

      {/* Global Toast Notification */}
      {store.toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed left-1/2 top-4 z-50 -translate-x-1/2 rounded-xl bg-[#1F2937] px-4 py-2.5 text-xs font-bold text-white shadow-xl"
        >
          {store.toastMessage}
        </div>
      )}
    </div>
  );
}
