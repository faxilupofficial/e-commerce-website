import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

// Types
export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  discount: number;
  image: string;
  images: string[];
  category: string;
  subcategory: string;
  brand: string;
  rating: number;
  reviewCount: number;
  description: string;
  features: string[];
  inStock: boolean;
  stockCount: number;
  seller: string;
  tags: string[];
  isFlashSale?: boolean;
  flashSaleEnds?: string;
  isFeatured?: boolean;
  isTrending?: boolean;
  colors?: string[];
  sizes?: string[];
}

export interface CartItem extends Product {
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'customer' | 'seller' | 'admin';
  addresses: Address[];
  phone?: string;
  joinDate: string;
}

export interface Address {
  id: string;
  label: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  date: string;
  address: Address;
  paymentMethod: string;
  trackingId?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'order' | 'promo' | 'system';
  read: boolean;
  date: string;
}

// Cart Slice
const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [] as CartItem[],
    coupon: null as { code: string; discount: number } | null,
  },
  reducers: {
    addToCart(state, action: PayloadAction<CartItem>) {
      const existing = state.items.find(i => i.id === action.payload.id);
      if (existing) {
        existing.quantity += action.payload.quantity;
      } else {
        state.items.push(action.payload);
      }
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
    updateQuantity(state, action: PayloadAction<{ id: string; quantity: number }>) {
      const item = state.items.find(i => i.id === action.payload.id);
      if (item) item.quantity = Math.max(1, action.payload.quantity);
    },
    clearCart(state) {
      state.items = [];
      state.coupon = null;
    },
    applyCoupon(state, action: PayloadAction<{ code: string; discount: number }>) {
      state.coupon = action.payload;
    },
    removeCoupon(state) {
      state.coupon = null;
    },
  },
});

// Wishlist Slice
const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: [] as Product[],
  },
  reducers: {
    toggleWishlist(state, action: PayloadAction<Product>) {
      const idx = state.items.findIndex(i => i.id === action.payload.id);
      if (idx >= 0) {
        state.items.splice(idx, 1);
      } else {
        state.items.push(action.payload);
      }
    },
    removeFromWishlist(state, action: PayloadAction<string>) {
      state.items = state.items.filter(i => i.id !== action.payload);
    },
  },
});

// Auth Slice
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null as User | null,
    isAuthenticated: false,
    orders: [] as Order[],
    notifications: [
      { id: '1', title: 'Welcome to NexCart!', message: 'Start exploring thousands of products.', type: 'system' as const, read: false, date: '2025-12-20' },
      { id: '2', title: '🎉 Flash Sale Live!', message: 'Up to 70% off on electronics. Limited time only!', type: 'promo' as const, read: false, date: '2025-12-21' },
    ] as Notification[],
    recentlyViewed: [] as Product[],
  },
  reducers: {
    login(state, action: PayloadAction<User>) {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logout(state) {
      state.user = null;
      state.isAuthenticated = false;
    },
    addOrder(state, action: PayloadAction<Order>) {
      state.orders.unshift(action.payload);
    },
    markNotificationRead(state, action: PayloadAction<string>) {
      const n = state.notifications.find(n => n.id === action.payload);
      if (n) n.read = true;
    },
    addRecentlyViewed(state, action: PayloadAction<Product>) {
      state.recentlyViewed = [action.payload, ...state.recentlyViewed.filter(p => p.id !== action.payload.id)].slice(0, 12);
    },
  },
});

// Theme Slice
const themeSlice = createSlice({
  name: 'theme',
  initialState: {
    mode: (typeof window !== 'undefined' && localStorage.getItem('theme')) || 'light' as 'light' | 'dark',
  },
  reducers: {
    toggleTheme(state) {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
      if (typeof window !== 'undefined') localStorage.setItem('theme', state.mode);
    },
    setTheme(state, action: PayloadAction<'light' | 'dark'>) {
      state.mode = action.payload;
      if (typeof window !== 'undefined') localStorage.setItem('theme', action.payload);
    },
  },
});

// UI Slice
const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    searchOpen: false,
    mobileMenuOpen: false,
    cartDrawerOpen: false,
    compareProducts: [] as Product[],
  },
  reducers: {
    toggleSearch(state) { state.searchOpen = !state.searchOpen; },
    toggleMobileMenu(state) { state.mobileMenuOpen = !state.mobileMenuOpen; },
    toggleCartDrawer(state) { state.cartDrawerOpen = !state.cartDrawerOpen; },
    setMobileMenu(state, action: PayloadAction<boolean>) { state.mobileMenuOpen = action.payload; },
    addToCompare(state, action: PayloadAction<Product>) {
      if (state.compareProducts.length < 4 && !state.compareProducts.find(p => p.id === action.payload.id)) {
        state.compareProducts.push(action.payload);
      }
    },
    removeFromCompare(state, action: PayloadAction<string>) {
      state.compareProducts = state.compareProducts.filter(p => p.id !== action.payload);
    },
    clearCompare(state) { state.compareProducts = []; },
  },
});

// Store
export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    wishlist: wishlistSlice.reducer,
    auth: authSlice.reducer,
    theme: themeSlice.reducer,
    ui: uiSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const { addToCart, removeFromCart, updateQuantity, clearCart, applyCoupon, removeCoupon } = cartSlice.actions;
export const { toggleWishlist, removeFromWishlist } = wishlistSlice.actions;
export const { login, logout, addOrder, markNotificationRead, addRecentlyViewed } = authSlice.actions;
export const { toggleTheme, setTheme } = themeSlice.actions;
export const { toggleSearch, toggleMobileMenu, toggleCartDrawer, setMobileMenu, addToCompare, removeFromCompare, clearCompare } = uiSlice.actions;
