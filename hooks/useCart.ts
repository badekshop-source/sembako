import { useCart as useCartStore } from '@/store/cart-store';
import type { CartItem } from '@/types';

/**
 * Cart Hook
 *
 * Provides access to cart state and operations
 */
export function useCart() {
  const cart = useCartStore();

  return {
    items: cart.items as CartItem[],
    isOpen: cart.isOpen,
    addItem: cart.addItem,
    removeItem: cart.removeItem,
    updateQuantity: cart.updateQuantity,
    clearCart: cart.clearCart,
    setIsOpen: cart.setIsOpen,
    getSubtotal: cart.getSubtotal,
    getItemCount: cart.getItemCount,
    getItemsCount: cart.getItemsCount,
  };
}
