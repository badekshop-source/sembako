import type { Product, User, PriceCalculation } from '@/types';

/**
 * Pricing Calculation for Sembako Situbondo
 *
 * Priority System (from highest to lowest):
 * 1. PROMO PRICE - Special promotional pricing
 * 2. MEMBER DISCOUNT - For logged-in members
 * 3. FIRST ORDER DISCOUNT - 5% for first-time customers
 * 4. STANDARD PRICE - Default price
 */

const FIRST_ORDER_DISCOUNT_PERCENTAGE = 5; // 5% for first order
const FREE_SHIPPING_THRESHOLD = 150000; // Rp 150.000 for free shipping

/**
 * Check if promo is currently active
 */
function isPromoActive(product: Product): boolean {
  if (!product.promoPrice) return false;
  if (!product.promoFrom || !product.promoTo) return false;

  const now = new Date();
  return now >= product.promoFrom && now <= product.promoTo;
}

/**
 * Calculate final price for a product
 *
 * @param product - The product to calculate price for
 * @param user - Optional user object (for member discount)
 * @param isFirstOrder - Whether this is the user's first order
 * @returns The final price to display
 */
export function calculateFinalPrice(
  product: Product,
  user?: User | null,
  isFirstOrder?: boolean
): number {
  // 1. Promo Price (Highest Priority)
  if (product.promoPrice && isPromoActive(product)) {
    return product.promoPrice;
  }

  // 2. Member Discount (for logged users)
  if (user && product.memberDiscount && product.memberDiscount > 0) {
    const discountAmount = (product.price * product.memberDiscount) / 100;
    return Math.round(product.price - discountAmount);
  }

  // 3. First Order Discount (5% for guests/first orders)
  if (isFirstOrder && !user) {
    const discountAmount = (product.price * FIRST_ORDER_DISCOUNT_PERCENTAGE) / 100;
    return Math.round(product.price - discountAmount);
  }

  // 4. Standard Price (Default)
  return product.price;
}

/**
 * Calculate complete pricing information including badges
 *
 * @param product - The product to calculate pricing for
 * @param user - Optional user object
 * @param isFirstOrder - Whether this is the user's first order
 * @returns Complete price calculation with all details
 */
export function calculatePriceDetails(
  product: Product,
  user?: User | null,
  isFirstOrder?: boolean
): PriceCalculation {
  const originalPrice = product.price;
  let finalPrice = originalPrice;
  let priceType: PriceCalculation['priceType'] = 'standard';
  const badges: PriceCalculation['badges'] = [];

  // 1. Check Promo Price
  if (product.promoPrice && isPromoActive(product)) {
    finalPrice = product.promoPrice;
    priceType = 'promo';
    badges.push('promo');
  }
  // 2. Check Member Discount
  else if (user && product.memberDiscount && product.memberDiscount > 0) {
    const discountAmount = Math.round((product.price * product.memberDiscount) / 100);
    finalPrice = product.price - discountAmount;
    priceType = 'member';
    badges.push('member');
  }
  // 3. Check First Order Discount
  else if (isFirstOrder && !user) {
    const discountAmount = Math.round((product.price * FIRST_ORDER_DISCOUNT_PERCENTAGE) / 100);
    finalPrice = product.price - discountAmount;
    priceType = 'first_order';
    badges.push('first_order');
  }
  // 4. Standard Price
  else {
    finalPrice = product.price;
    priceType = 'standard';
  }

  const discountAmount = originalPrice - finalPrice;
  const discountPercentage = originalPrice > 0
    ? Math.round((discountAmount / originalPrice) * 100)
    : 0;

  return {
    finalPrice,
    originalPrice,
    discountAmount,
    discountPercentage,
    priceType,
    badges,
  };
}

/**
 * Format price to Indonesian Rupiah
 *
 * @param price - Price in number
 * @returns Formatted price string (e.g., "Rp 100.000")
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

/**
 * Calculate cart subtotal
 *
 * @param items - Cart items with quantity and price
 * @returns Total subtotal
 */
export function calculateSubtotal(
  items: Array<{ price: number; quantity: number }>
): number {
  return items.reduce((total, item) => total + (item.price * item.quantity), 0);
}

/**
 * Calculate delivery cost
 *
 * @param subtotal - Cart subtotal
 * @param deliveryType - 'delivery' or 'pickup'
 * @returns Delivery cost (0 if free shipping or pickup)
 */
export function calculateDeliveryCost(
  subtotal: number,
  deliveryType: 'delivery' | 'pickup'
): number {
  if (deliveryType === 'pickup') return 0;
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0;

  // Base delivery cost (can be adjusted based on location/distance)
  const baseDeliveryCost = 15000;
  return baseDeliveryCost;
}

/**
 * Check if order qualifies for free shipping
 *
 * @param subtotal - Cart subtotal
 * @returns Whether free shipping applies
 */
export function isFreeShipping(subtotal: number): boolean {
  return subtotal >= FREE_SHIPPING_THRESHOLD;
}

/**
 * Calculate amount needed for free shipping
 *
 * @param subtotal - Cart subtotal
 * @returns Amount needed to reach free shipping threshold
 */
export function calculateFreeShippingRemaining(subtotal: number): number {
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal;
  return Math.max(0, remaining);
}

/**
 * Calculate free shipping progress percentage
 *
 * @param subtotal - Cart subtotal
 * @returns Progress percentage (0-100)
 */
export function calculateFreeShippingProgress(subtotal: number): number {
  const progress = (subtotal / FREE_SHIPPING_THRESHOLD) * 100;
  return Math.min(100, Math.max(0, progress));
}

/**
 * Calculate order total
 *
 * @param subtotal - Cart subtotal
 * @param deliveryCost - Delivery cost
 * @param discount - Discount amount
 * @returns Order total
 */
export function calculateOrderTotal(
  subtotal: number,
  deliveryCost: number,
  discount: number = 0
): number {
  return Math.max(0, subtotal + deliveryCost - discount);
}

/**
 * Export constants
 */
export {
  FIRST_ORDER_DISCOUNT_PERCENTAGE,
  FREE_SHIPPING_THRESHOLD,
};
