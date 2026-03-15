import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '@/types';

interface DiscountInfo {
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  amount: number; // Calculated discount in IDR
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  discountCode?: string;
  discount?: DiscountInfo;
  discountError?: string;
  // Actions
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  setIsOpen: (isOpen: boolean) => void;
  applyDiscount: (code: string) => Promise<void>;
  removeDiscount: () => void;
  // Computed
  getSubtotal: () => number;
  getItemCount: () => number;
  getItemsCount: () => number;
  getDiscountAmount: () => number;
  getDiscountedTotal: (deliveryCost?: number) => number;
}

export const useCart = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      discountCode: undefined,
      discount: undefined,
      discountError: undefined,

      addItem: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.productId === product.id
          );
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? {
                      ...item,
                      quantity: item.quantity + quantity,
                      totalPrice: item.price * (item.quantity + quantity),
                    }
                  : item
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                id: `cart-${Date.now()}-${Math.random()}`,
                productId: product.id,
                productName: product.name,
                productImage: product.images?.[0] || '',
                price: product.price,
                quantity,
                totalPrice: product.price * quantity,
                product,
              },
            ],
            isOpen: true,
          };
        });
      },

      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }));
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId
              ? {
                  ...item,
                  quantity,
                  totalPrice: item.price * quantity,
                }
              : item
          ),
        }));
      },

      clearCart: () => {
        set({ items: [] });
      },

      setIsOpen: (isOpen) => {
        set({ isOpen });
      },

      applyDiscount: async (code) => {
        try {
          set({ discountError: undefined });

          const response = await fetch(`/api/discounts?code=${encodeURIComponent(code)}`);

          if (!response.ok) {
            const data = await response.json();
            set({ discountError: data.error || 'Kode promo tidak valid' });
            return;
          }

          const data = await response.json();
          const discount = data.discount;

          const subtotal = get().getSubtotal();

          // Calculate discount amount
          let discountAmount = 0;
          if (discount.type === 'percentage') {
            discountAmount = Math.floor(subtotal * (discount.value / 100));
          } else {
            discountAmount = discount.value;
          }

          // Check min order amount
          if (discount.minOrderAmount && subtotal < discount.minOrderAmount) {
            set({
              discountError: `Minimum pesanan ${discount.minOrderAmount} untuk menggunakan kode promo ini`,
            });
            return;
          }

          // Apply max discount cap
          if (discount.maxDiscountAmount && discountAmount > discount.maxDiscountAmount) {
            discountAmount = discount.maxDiscountAmount;
          }

          set({
            discountCode: discount.code,
            discount: {
              code: discount.code,
              type: discount.type,
              value: discount.value,
              amount: discountAmount,
            },
            discountError: undefined,
          });
        } catch (error) {
          set({ discountError: 'Gagal memvalidasi kode promo' });
        }
      },

      removeDiscount: () => {
        set({
          discountCode: undefined,
          discount: undefined,
          discountError: undefined,
        });
      },

      getSubtotal: () => {
        return get().items.reduce((total, item) => total + item.totalPrice, 0);
      },

      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },

      getItemsCount: () => {
        return get().items.length;
      },

      getDiscountAmount: () => {
        const discount = get().discount;
        return discount?.amount || 0;
      },

      getDiscountedTotal: (deliveryCost = 0) => {
        const subtotal = get().getSubtotal();
        const discountAmount = get().getDiscountAmount();
        return Math.max(0, subtotal + deliveryCost - discountAmount);
      },
    }),
    {
      name: 'sembako-cart',
      partialize: (state) => ({
        items: state.items,
        discountCode: state.discountCode,
        discount: state.discount,
      }),
    }
  )
);
