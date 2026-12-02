import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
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
import { INITIAL_FILTER_STATE } from '../types/models';
import { computeCartSummary, filterAndSortProducts, groupManufacturerSubBrands } from './commerce';
import { SHOP_CATEGORY_GROUPS, leafFiltersFor, matchesGroupQuery, matchesLeafFilter } from '../data/taxonomy';
import { LoginScreen } from '../screens/LoginScreen';
import { HomeScreen } from '../screens/HomeScreen';
import { ShopByCategoryScreen } from '../screens/ShopByCategoryScreen';
import { ManufacturerBrandsScreen, ShopByManufacturerScreen } from '../screens/ManufacturersScreens';
import { CatalogScreen } from '../screens/CatalogScreen';
import { ProductDetailScreen } from '../screens/ProductDetailScreen';
import { CartScreen } from '../screens/CartScreen';
import { CheckoutScreen } from '../screens/CheckoutScreen';
import { OrdersScreen } from '../screens/OrdersScreen';
import { AccountScreen } from '../screens/AccountScreen';
import { AdminScreen } from '../screens/AdminScreen';
import App from '../App';

const noop = () => {};

test('Full seed catalog integrity: 12 categories, 23 brands, 281 products', () => {
  assert.equal(SEED_CATEGORIES.length, 12);
  assert.equal(SEED_BRANDS.length, 23);
  assert.equal(SEED_PRODUCTS.length, 281);
  assert.equal(SHOP_CATEGORY_GROUPS.length, 16);
  for (const p of SEED_PRODUCTS) {
    assert.ok(p.variants.length > 0, `Product ${p.id} must have at least one variant`);
  }
});

test('Taxonomy search aliases and leaf filters match catalog products', () => {
  const matchedAyurveda = SHOP_CATEGORY_GROUPS.filter((g) => matchesGroupQuery(g, 'ayurveda'));
  assert.ok(matchedAyurveda.length >= 1);

  const dalLeafs = leafFiltersFor('Dals & Pulses');
  assert.ok(dalLeafs.includes('Toor, Channa & Moong Dal'));
  const dals = SEED_PRODUCTS.filter(
    (p) => p.subCategory === 'Dals & Pulses' && matchesLeafFilter(p, 'Toor, Channa & Moong Dal')
  );
  assert.ok(dals.length > 0);
});

test('Manufacturer sub-brand grouping returns non-empty groups for HUL', () => {
  const hul = SEED_BRANDS.find((b) => b.name.toLowerCase().includes('hindustan') || b.id === 'brand_hul') ?? SEED_BRANDS[0];
  const groups = groupManufacturerSubBrands(hul.id, SEED_PRODUCTS);
  assert.ok(groups.length > 0);
});

test('All QuickKart screens render cleanly without throwing', () => {
  const orders = createSampleOrders();
  const sampleProduct = SEED_PRODUCTS[0];
  const sampleBrand = SEED_BRANDS.find((b) => b.id === sampleProduct.brandId) ?? SEED_BRANDS[0];
  const filledCart = computeCartSummary(
    [{ productId: sampleProduct.id, variantId: sampleProduct.variants[0].id, quantity: 2 }],
    SEED_PRODUCTS,
    DEFAULT_STORE_CONFIG
  );
  const emptyCart = computeCartSummary([], SEED_PRODUCTS, DEFAULT_STORE_CONFIG);

  const loginHtml = renderToStaticMarkup(
    <LoginScreen defaultPhone="9876543210" onVerifyOtp={() => null} />
  );
  assert.ok(loginHtml.includes('Groceries delivered in 10 minutes'));

  const homeHtml = renderToStaticMarkup(
    <HomeScreen
      products={SEED_PRODUCTS}
      brands={SEED_BRANDS}
      orders={orders}
      cartItems={[]}
      activeAddress={DEFAULT_ADDRESSES[0]}
      storeConfig={DEFAULT_STORE_CONFIG}
      notifySet={new Set()}
      activeFilterCount={0}
      onOpenAddressPicker={noop}
      onOpenSearchCatalog={noop}
      onOpenFilterModal={noop}
      onOpenShopByCategory={noop}
      onOpenShopCategoryProducts={noop}
      onOpenAllManufacturers={noop}
      onOpenManufacturer={noop}
      onOpenProduct={noop}
      onOpenAdmin={noop}
      onOpenOrders={noop}
      onOpenAccount={noop}
      onAdd={noop}
      onIncrement={noop}
      onDecrement={noop}
      onNotify={noop}
    />
  );
  assert.ok(homeHtml.includes('Based on your Past Orders'));
  assert.ok(homeHtml.includes('Shop by category'));
  assert.ok(homeHtml.includes('Shop by Manufacturer'));

  const catHtml = renderToStaticMarkup(
    <ShopByCategoryScreen products={SEED_PRODUCTS} onSelectShopCategory={noop} />
  );
  assert.ok(catHtml.includes('Foodgrains, Oil &amp; Masala'));

  const mfgListHtml = renderToStaticMarkup(
    <ShopByManufacturerScreen
      brands={SEED_BRANDS}
      products={SEED_PRODUCTS}
      onBack={noop}
      onSelectManufacturer={noop}
    />
  );
  assert.ok(mfgListHtml.includes(SEED_BRANDS[0].name));

  const mfgDetailHtml = renderToStaticMarkup(
    <ManufacturerBrandsScreen
      brand={sampleBrand}
      products={SEED_PRODUCTS}
      cartItems={[]}
      notifySet={new Set()}
      onBack={noop}
      onOpenSubBrand={noop}
      onOpenProduct={noop}
      onAdd={noop}
      onIncrement={noop}
      onDecrement={noop}
      onNotify={noop}
    />
  );
  assert.ok(mfgDetailHtml.includes(sampleBrand.name));

  const catalogHtml = renderToStaticMarkup(
    <CatalogScreen
      title="Dals & Pulses"
      products={filterAndSortProducts(SEED_PRODUCTS, SEED_BRANDS, SEED_CATEGORIES, {
        ...INITIAL_FILTER_STATE,
        shopCategory: 'Foodgrains, Oil & Masala',
        subCategory: 'Dals & Pulses',
      })}
      brands={SEED_BRANDS}
      categories={SEED_CATEGORIES}
      filterState={{
        ...INITIAL_FILTER_STATE,
        shopCategory: 'Foodgrains, Oil & Masala',
        subCategory: 'Dals & Pulses',
      }}
      cartItems={[]}
      notifySet={new Set()}
      onBack={noop}
      onUpdateQuery={noop}
      onSelectSubCategory={noop}
      onSelectCategoryChip={noop}
      onOpenFilterModal={noop}
      onClearFilters={noop}
      onOpenProduct={noop}
      onAdd={noop}
      onIncrement={noop}
      onDecrement={noop}
      onNotify={noop}
    />
  );
  assert.ok(catalogHtml.includes('Toor, Channa &amp; Moong Dal'));

  const detailHtml = renderToStaticMarkup(
    <ProductDetailScreen
      product={sampleProduct}
      brand={sampleBrand}
      cartItems={[]}
      totalCartCount={0}
      etaMinutes={10}
      isSaved={false}
      isNotified={false}
      onBack={noop}
      onOpenSearch={noop}
      onOpenCart={noop}
      onSeeMoreBrand={noop}
      onToggleSave={noop}
      onAdd={noop}
      onIncrement={noop}
      onDecrement={noop}
      onNotify={noop}
    />
  );
  assert.ok(detailHtml.includes('Save For Later'));
  assert.ok(detailHtml.includes('Add to Cart'));

  const emptyCartHtml = renderToStaticMarkup(
    <CartScreen
      cartSummary={emptyCart}
      etaMinutes={10}
      onBrowseGroceries={noop}
      onOpenProduct={noop}
      onIncrement={noop}
      onDecrement={noop}
      onClearCart={noop}
      onProceedToCheckout={noop}
    />
  );
  assert.ok(emptyCartHtml.includes('Your QuickKart basket is empty'));

  const filledCartHtml = renderToStaticMarkup(
    <CartScreen
      cartSummary={filledCart}
      etaMinutes={10}
      onBrowseGroceries={noop}
      onOpenProduct={noop}
      onIncrement={noop}
      onDecrement={noop}
      onClearCart={noop}
      onProceedToCheckout={noop}
    />
  );
  assert.ok(filledCartHtml.includes('Proceed to Checkout'));

  const checkoutHtml = renderToStaticMarkup(
    <CheckoutScreen
      cartSummary={filledCart}
      addresses={DEFAULT_ADDRESSES}
      deliverySlots={DEFAULT_DELIVERY_SLOTS}
      walletBalance={450}
      isProcessingOrder={false}
      lastPlacedOrder={null}
      onBack={noop}
      onAddNewAddress={noop}
      onPlaceOrder={noop}
      onViewOrders={noop}
      onContinueShopping={noop}
    />
  );
  assert.ok(checkoutHtml.includes('Place Order'));

  const checkoutSuccessHtml = renderToStaticMarkup(
    <CheckoutScreen
      cartSummary={emptyCart}
      addresses={DEFAULT_ADDRESSES}
      deliverySlots={DEFAULT_DELIVERY_SLOTS}
      walletBalance={450}
      isProcessingOrder={false}
      lastPlacedOrder={orders[0]}
      onBack={noop}
      onAddNewAddress={noop}
      onPlaceOrder={noop}
      onViewOrders={noop}
      onContinueShopping={noop}
    />
  );
  assert.ok(checkoutSuccessHtml.includes('Order Placed!'));

  const ordersHtml = renderToStaticMarkup(
    <OrdersScreen orders={orders} onOrderAgain={noop} onBrowseGroceries={noop} />
  );
  assert.ok(ordersHtml.includes('Order Again'));

  const accountHtml = renderToStaticMarkup(
    <AccountScreen
      userProfile={DEFAULT_USER_PROFILE}
      addresses={DEFAULT_ADDRESSES}
      savedProducts={[sampleProduct]}
      onUpdateProfile={noop}
      onTopUpWallet={noop}
      onAddAddress={noop}
      onEditAddress={noop}
      onDeleteAddress={noop}
      onSetDefaultAddress={noop}
      onOpenProduct={noop}
      onAddSavedToCart={noop}
      onRemoveSaved={noop}
      onOpenAdmin={noop}
      onLogout={noop}
    />
  );
  assert.ok(accountHtml.includes('QuickKart Wallet Balance'));

  const adminHtml = renderToStaticMarkup(
    <AdminScreen
      products={SEED_PRODUCTS}
      categories={SEED_CATEGORIES}
      brands={SEED_BRANDS}
      orders={orders}
      deliverySlots={DEFAULT_DELIVERY_SLOTS}
      storeConfig={DEFAULT_STORE_CONFIG}
      onBack={noop}
      onSaveProduct={noop}
      onDeleteProduct={noop}
      onSaveCategory={noop}
      onDeleteCategory={noop}
      onSaveBrand={noop}
      onDeleteBrand={noop}
      onUpdateOrderStatus={noop}
      onSaveStoreConfig={noop}
      onSaveDeliverySlot={noop}
      onDeleteDeliverySlot={noop}
    />
  );
  assert.ok(adminHtml.includes('QuickKart Admin Console'));

  const appHtml = renderToStaticMarkup(<App />);
  assert.ok(appHtml.includes('Quick') && appHtml.includes('Kart'));
  assert.ok(appHtml.includes('Based on your Past Orders'));
});
