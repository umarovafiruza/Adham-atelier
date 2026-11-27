import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { CartItem, Product, Order } from '@/types';
import { MOCK_PRODUCTS } from '@/data/mockProducts';
import { Locale, Currency } from '@/lib/i18n';

interface StoreState {
  // Storefront
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  orders: Order[];
  isLoadingData: boolean;
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  customerSizeProfile: string;
  isCustomerLoggedIn: boolean;
  setCustomerName: (name: string) => void;
  setCustomerProfile: (data: {
    name?: string;
    phone?: string;
    address?: string;
    sizeProfile?: string;
    isLoggedIn?: boolean;
  }) => void;
  logoutCustomer: () => void;
  
  // Admin Auth
  isAdminLoggedIn: boolean;
  locale: Locale;
  currency: Currency;
  setLocale: (locale: Locale) => void;
  setCurrency: (currency: Currency) => void;

  // Server Sync Actions
  fetchProducts: () => Promise<void>;
  fetchOrders: () => Promise<void>;

  // Cart Actions
  addToCart: (product: Product, selectedSize: string, selectedColor: string, quantity?: number) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;

  // Wishlist Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Order Actions
  createOrder: (orderData: {
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
    notes?: string;
    paymentMethod?: Order['paymentMethod'];
    items: CartItem[];
    totalAmount: number;
  }) => Promise<string>;
  updateOrderStatus: (orderId: string, status: Order['status']) => Promise<void>;

  // Product CRUD (Admin)
  addProduct: (product: Product) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;

  // Admin Auth Actions
  loginAdmin: (pass: string) => boolean;
  logoutAdmin: () => void;

  // Getters & Promo Codes
  promoCode: string;
  discountPercent: number;
  applyPromoCode: (code: string) => { ok: boolean; percent?: number; error?: string };
  removePromoCode: () => void;
  getCartTotal: () => number;
  getDiscountAmount: () => number;
  getCartCount: () => number;
}

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      products: MOCK_PRODUCTS,
      cart: [],
      wishlist: [],
      isCartOpen: false,
      orders: [],
      isLoadingData: false,
      isAdminLoggedIn: false,
      locale: 'uz',
      currency: 'UZS',
      setLocale: (locale) => set({ locale }),
      setCurrency: (currency) => set({ currency }),
      customerName: '',
      customerPhone: '',
      customerAddress: '',
      customerSizeProfile: '',
      isCustomerLoggedIn: false,

      setCustomerName: (name) => set({ customerName: name }),
      setCustomerProfile: (data) =>
        set((state) => ({
          customerName: data.name ?? state.customerName,
          customerPhone: data.phone ?? state.customerPhone,
          customerAddress: data.address ?? state.customerAddress,
          customerSizeProfile: data.sizeProfile ?? state.customerSizeProfile,
          isCustomerLoggedIn: data.isLoggedIn ?? state.isCustomerLoggedIn,
        })),
      logoutCustomer: () => set({ isCustomerLoggedIn: false }),

      fetchProducts: async () => {
        try {
          const res = await fetch('/api/products');
          if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data) && data.length > 0) {
              set({ products: data });
            }
          }
        } catch (e) {
          console.error('Failed to sync products from server:', e);
        }
      },

      fetchOrders: async () => {
        try {
          const res = await fetch('/api/orders');
          if (res.ok) {
            const data = await res.json();
            if (Array.isArray(data)) {
              set({ orders: data });
            }
          }
        } catch (e) {
          console.error('Failed to sync orders from server:', e);
        }
      },

      addToCart: (product, selectedSize, selectedColor, quantity = 1) => {
        const itemId = `${product.id}-${selectedSize}-${selectedColor}`;
        const existingIndex = get().cart.findIndex((item) => item.id === itemId);

        if (existingIndex > -1) {
          const updatedCart = [...get().cart];
          updatedCart[existingIndex].quantity += quantity;
          set({ cart: updatedCart, isCartOpen: true });
        } else {
          set({
            cart: [
              ...get().cart,
              {
                id: itemId,
                product,
                selectedSize,
                selectedColor,
                quantity,
              },
            ],
            isCartOpen: true,
          });
        }
      },

      removeFromCart: (itemId) => {
        set({ cart: get().cart.filter((item) => item.id !== itemId) });
      },

      updateQuantity: (itemId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(itemId);
          return;
        }
        set({
          cart: get().cart.map((item) =>
            item.id === itemId ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ cart: [] }),
      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      toggleCart: () => set({ isCartOpen: !get().isCartOpen }),

      toggleWishlist: (productId) => {
        const inList = get().wishlist.includes(productId);
        if (inList) {
          set({ wishlist: get().wishlist.filter((id) => id !== productId) });
        } else {
          set({ wishlist: [...get().wishlist, productId] });
        }
      },

      isInWishlist: (productId) => get().wishlist.includes(productId),

      createOrder: async (orderData) => {
        const tempId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
        const optimisticOrder: Order = {
          id: tempId,
          customerName: orderData.customerName,
          customerPhone: orderData.customerPhone,
          deliveryAddress: orderData.deliveryAddress,
          notes: orderData.notes,
          paymentMethod: orderData.paymentMethod || 'cash',
          paymentStatus: 'unpaid',
          items: orderData.items,
          totalAmount: orderData.totalAmount,
          status: 'pending',
          createdAt: new Date().toISOString(),
        };

        // Optimistic UI update
        set({
          orders: [optimisticOrder, ...get().orders],
          cart: [],
        });

        // Server persistent save
        try {
          const res = await fetch('/api/orders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(orderData),
          });
          if (res.ok) {
            const savedOrder: Order = await res.json();
            set({
              orders: get().orders.map((o) => (o.id === tempId ? savedOrder : o)),
            });
            return savedOrder.id;
          }
        } catch (e) {
          console.error('Server order save error:', e);
        }

        return tempId;
      },

      updateOrderStatus: async (orderId, status) => {
        // Optimistic UI update
        set({
          orders: get().orders.map((order) =>
            order.id === orderId ? { ...order, status } : order
          ),
        });

        // Server update
        try {
          await fetch(`/api/orders/${orderId}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
          });
        } catch (e) {
          console.error('Server status update error:', e);
        }
      },

      addProduct: async (product) => {
        // Optimistic update
        set({
          products: [product, ...get().products],
        });

        // Server save
        try {
          await fetch('/api/products', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product),
          });
        } catch (e) {
          console.error('Server product save error:', e);
        }
      },

      updateProduct: async (product) => {
        set({
          products: get().products.map((p) => (p.id === product.id ? product : p)),
        });

        try {
          await fetch(`/api/products/${product.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(product),
          });
        } catch (e) {
          console.error('Server product update error:', e);
        }
      },

      deleteProduct: async (productId) => {
        set({
          products: get().products.filter((p) => p.id !== productId),
        });

        try {
          await fetch(`/api/products/${productId}`, {
            method: 'DELETE',
          });
        } catch (e) {
          console.error('Server product delete error:', e);
        }
      },

      loginAdmin: (pass) => {
        if (pass === 'okajon2026') {
          set({ isAdminLoggedIn: true });
          return true;
        }
        return false;
      },

      logoutAdmin: () => {
        set({ isAdminLoggedIn: false });
      },

      promoCode: '',
      discountPercent: 0,

      applyPromoCode: (code) => {
        const clean = code.trim().toUpperCase();
        const PROMOS: Record<string, number> = {
          ADHAM10: 10,
          YANGI2026: 15,
          VIP20: 20,
        };
        if (PROMOS[clean]) {
          set({ promoCode: clean, discountPercent: PROMOS[clean] });
          return { ok: true, percent: PROMOS[clean] };
        }
        return { ok: false, error: 'Noto‘g‘ri promo-kod' };
      },

      removePromoCode: () => set({ promoCode: '', discountPercent: 0 }),

      getCartTotal: () => {
        return get().cart.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },

      getDiscountAmount: () => {
        const total = get().getCartTotal();
        const pct = get().discountPercent;
        return Math.round((total * pct) / 100);
      },

      getCartCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'adham-store-storage-v3',
      partialize: (state) => ({
        cart: state.cart,
        wishlist: state.wishlist,
        customerName: state.customerName,
        customerPhone: state.customerPhone,
        customerAddress: state.customerAddress,
        customerSizeProfile: state.customerSizeProfile,
        isCustomerLoggedIn: state.isCustomerLoggedIn,
        locale: state.locale,
        currency: state.currency,
      }),
    }
  )
);
