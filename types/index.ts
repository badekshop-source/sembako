// ============================================================================
// USER & PROFILE TYPES
// ============================================================================

export interface User {
  id: string;
  email: string;
  phone?: string;
  name: string;
  avatar?: string;
  role: 'customer' | 'admin' | 'superadmin';
  isEmailVerified: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export type UserRole = 'customer' | 'admin' | 'superadmin';

// ============================================================================
// CATEGORY TYPES
// ============================================================================

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  parentId?: string;
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// ============================================================================
// PRODUCT TYPES
// ============================================================================

export interface Product {
  id: string;
  categoryId: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  basePrice?: number;
  originalPrice?: number;
  memberDiscount?: number; // 0-100 percentage
  isDynamicPrice: boolean;
  promoPrice?: number;
  promoFrom?: Date;
  promoTo?: Date;
  promoPriority?: number;
  stock: number;
  minOrderQuantity: number;
  unit: string;
  images: string[];
  isFeatured: boolean;
  isActive: boolean;
  weight?: number;
  createdAt: Date;
  updatedAt: Date;
  category?: Category;
}

export interface ProductWithCategory extends Product {
  category: Category;
}

// ============================================================================
// CART TYPES
// ============================================================================

export interface CartItem {
  id: string;
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  totalPrice: number;
  product?: Product;
}

export interface CartSummary {
  subtotal: number;
  discount: number;
  deliveryCost: number;
  total: number;
  freeShippingThreshold: number;
  isFreeShipping: boolean;
}

// ============================================================================
// ORDER TYPES
// ============================================================================

export type OrderStatus =
  | 'pending'
  | 'paid'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export type PaymentStatus =
  | 'pending'
  | 'paid'
  | 'failed'
  | 'refunded';

export type DeliveryType = 'delivery' | 'pickup';

export interface Order {
  id: string;
  orderNumber: string;
  userId?: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryAddress?: string;
  deliveryType: DeliveryType;
  deliveryCost: number;
  subtotal: number;
  discount: number;
  total: number;
  status: OrderStatus;
  paymentMethod?: string;
  paymentStatus: PaymentStatus;
  midtransOrderId?: string;
  midtransTransactionId?: string;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
  items?: OrderItem[];
  user?: User;
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  totalPrice: number;
  product?: Product;
}

// ============================================================================
// ADDRESS TYPES
// ============================================================================

export interface Address {
  id: string;
  userId: string;
  label: string;
  recipientName: string;
  phone: string;
  address: string;
  province: string;
  city: string;
  district: string;
  postalCode: string;
  isDefault: boolean;
}

// ============================================================================
// DISCOUNT TYPES
// ============================================================================

export interface Discount {
  id: string;
  code: string;
  type: 'percentage' | 'fixed';
  value: number;
  minOrderAmount?: number;
  maxDiscountAmount?: number;
  usageLimit?: number;
  usedCount: number;
  validFrom: Date;
  validTo: Date;
  isActive: boolean;
  createdAt: Date;
}

// ============================================================================
// BLOG TYPES
// ============================================================================

export type BlogStatus = 'draft' | 'published';

export interface BlogCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  categoryId?: string;
  authorId: string;
  status: BlogStatus;
  views: number;
  publishedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
  category?: BlogCategory;
  author?: User;
}

// ============================================================================
// REVIEW TYPES
// ============================================================================

export interface Review {
  id: string;
  productId: string;
  orderId?: string;
  userId: string;
  rating: number; // 1-5
  comment?: string;
  images?: string[];
  isVerified: boolean;
  isVisible: boolean;
  createdAt: Date;
  user?: User;
  product?: Product;
}

// ============================================================================
// NOTIFICATION TYPES
// ============================================================================

export type NotificationType =
  | 'order_created'
  | 'order_paid'
  | 'order_shipped'
  | 'order_delivered'
  | 'order_cancelled'
  | 'promo_update'
  | 'low_stock';

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  link?: string;
  createdAt: Date;
}

// ============================================================================
// PRICING TYPES
// ============================================================================

export interface PriceCalculation {
  finalPrice: number;
  originalPrice: number;
  discountAmount: number;
  discountPercentage: number;
  priceType: 'promo' | 'member' | 'first_order' | 'standard';
  badges: ('promo' | 'member' | 'first_order')[];
}

// ============================================================================
// CHECKOUT TYPES
// ============================================================================

export interface CheckoutData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  deliveryType: DeliveryType;
  deliveryAddress?: Address;
  deliveryCost: number;
  items: CartItem[];
  subtotal: number;
  discount?: number;
  discountCode?: string;
  total: number;
}

export interface CheckoutResponse {
  orderId: string;
  orderNumber: string;
  snapToken: string;
  redirectUrl?: string;
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface ApiSuccess<T = any> {
  success: true;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  error: string;
  message?: string;
}

export type ApiResponse<T = any> = ApiSuccess<T> | ApiError;

// ============================================================================
// PAGINATION TYPES
// ============================================================================

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// ============================================================================
// FILTER TYPES
// ============================================================================

export interface ProductFilters {
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  search?: string;
  sortBy?: 'name' | 'price' | 'popularity' | 'newest';
  page?: number;
  limit?: number;
}

export interface OrderFilters {
  status?: OrderStatus;
  paymentStatus?: PaymentStatus;
  dateFrom?: Date;
  dateTo?: Date;
  page?: number;
  limit?: number;
}

// ============================================================================
// ADMIN DASHBOARD TYPES
// ============================================================================

export interface DashboardStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  totalProducts: number;
  pendingOrders: number;
  lowStockProducts: number;
  revenueThisMonth: number;
  revenueLastMonth: number;
  ordersThisMonth: number;
  ordersLastMonth: number;
}

export interface TopProduct {
  productId: string;
  productName: string;
  productImage: string;
  totalSold: number;
  totalRevenue: number;
}

export interface LowStockAlert {
  productId: string;
  productName: string;
  currentStock: number;
  minOrderQuantity: number;
}
