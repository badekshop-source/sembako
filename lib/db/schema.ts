/**
 * Database Schema - Drizzle ORM
 *
 * Complete schema for Pusat Sembako Situbondo e-commerce platform
 */

import {
  pgTable,
  pgEnum,
  serial,
  uuid,
  text,
  integer,
  decimal,
  boolean,
  timestamp,
  index,
  unique,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// ============================================================================
// ENUMS
// ============================================================================

export const userRoleEnum = pgEnum("user_role", [
  "customer",
  "admin",
  "superadmin",
]);
export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "paid",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
]);
export const paymentStatusEnum = pgEnum("payment_status", [
  "pending",
  "paid",
  "failed",
  "refunded",
]);
export const deliveryTypeEnum = pgEnum("delivery_type", ["delivery", "pickup"]);
export const blogStatusEnum = pgEnum("blog_status", ["draft", "published"]);
export const discountTypeEnum = pgEnum("discount_type", [
  "percentage",
  "fixed",
]);
export const notificationTypeEnum = pgEnum("notification_type", [
  "order_created",
  "order_paid",
  "order_shipped",
  "order_delivered",
  "order_cancelled",
  "promo_update",
  "low_stock",
]);

// ============================================================================
// USERS & PROFILES
// ============================================================================

export const profiles = pgTable(
  "profiles",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    email: text("email").notNull().unique(),
    phone: text("phone"),
    name: text("name").notNull(),
    avatar: text("avatar"),
    passwordHash: text("password_hash"),
    role: userRoleEnum("role").notNull().default("customer"),
    isEmailVerified: boolean("is_email_verified").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    emailIdx: index("profiles_email_idx").on(table.email),
  }),
);

export const profilesRelations = relations(profiles, ({ many }) => ({
  addresses: many(addresses),
  orders: many(orders),
  reviews: many(reviews),
  notifications: many(notifications),
  blogs: many(blogs),
}));

// ============================================================================
// ADDRESSES
// ============================================================================

export const addresses = pgTable(
  "addresses",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    label: text("label").notNull(), // e.g., 'Rumah', 'Kantor'
    recipientName: text("recipient_name").notNull(),
    phone: text("phone").notNull(),
    address: text("address").notNull(),
    province: text("province").notNull(),
    city: text("city").notNull(),
    district: text("district").notNull(),
    postalCode: text("postal_code").notNull(),
    isDefault: boolean("is_default").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdIdx: index("addresses_user_id_idx").on(table.userId),
  }),
);

export const addressesRelations = relations(addresses, ({ one }) => ({
  user: one(profiles, {
    fields: [addresses.userId],
    references: [profiles.id],
  }),
}));

// ============================================================================
// CATEGORIES
// ============================================================================

export const categories = pgTable(
  "categories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description"),
    image: text("image"),
    parentId: uuid("parent_id").references((): any => categories.id),
    order: integer("order").notNull().default(0),
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    slugIdx: index("categories_slug_idx").on(table.slug),
    parentIdIdx: index("categories_parent_id_idx").on(table.parentId),
  }),
);

export const categoriesRelations = relations(categories, ({ many, one }) => ({
  products: many(products),
  subcategories: many(categories),
  parent: one(categories, {
    fields: [categories.parentId],
    references: [categories.id],
  }),
}));

// ============================================================================
// PRODUCTS
// ============================================================================

export const products = pgTable(
  "products",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    categoryId: uuid("category_id")
      .notNull()
      .references(() => categories.id),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description").notNull(),
    price: integer("price").notNull(), // In IDR (without decimal)
    basePrice: integer("base_price"), // In IDR
    originalPrice: integer("original_price"), // In IDR
    memberDiscount: integer("member_discount").default(0), // 0-100 percentage
    isDynamicPrice: boolean("is_dynamic_price").notNull().default(false),
    promoPrice: integer("promo_price"), // In IDR
    promoFrom: timestamp("promo_from"),
    promoTo: timestamp("promo_to"),
    promoPriority: integer("promo_priority").default(0),
    stock: integer("stock").notNull().default(0),
    minOrderQuantity: integer("min_order_quantity").notNull().default(1),
    unit: text("unit").notNull(), // e.g., 'kg', 'pcs', 'pack'
    images: text("images").array(),
    isFeatured: boolean("is_featured").notNull().default(false),
    isActive: boolean("is_active").notNull().default(true),
    weight: integer("weight"), // In grams
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    slugIdx: index("products_slug_idx").on(table.slug),
    categoryIdIdx: index("products_category_id_idx").on(table.categoryId),
    isActiveIdx: index("products_is_active_idx").on(table.isActive),
    isFeaturedIdx: index("products_is_featured_idx").on(table.isFeatured),
  }),
);

export const productsRelations = relations(products, ({ one, many }) => ({
  category: one(categories, {
    fields: [products.categoryId],
    references: [categories.id],
  }),
  orderItems: many(orderItems),
  reviews: many(reviews),
}));

// ============================================================================
// ORDERS
// ============================================================================

export const orders = pgTable(
  "orders",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderNumber: text("order_number").notNull().unique(),
    userId: uuid("user_id").references(() => profiles.id),
    customerName: text("customer_name").notNull(),
    customerEmail: text("customer_email").notNull(),
    customerPhone: text("customer_phone").notNull(),
    deliveryAddress: text("delivery_address"),
    deliveryType: deliveryTypeEnum("delivery_type")
      .notNull()
      .default("delivery"),
    deliveryCost: integer("delivery_cost").notNull().default(0),
    subtotal: integer("subtotal").notNull(),
    discount: integer("discount").notNull().default(0),
    total: integer("total").notNull(),
    status: orderStatusEnum("status").notNull().default("pending"),
    paymentMethod: text("payment_method"),
    paymentStatus: paymentStatusEnum("payment_status")
      .notNull()
      .default("pending"),
    midtransOrderId: text("midtrans_order_id"),
    midtransTransactionId: text("midtrans_transaction_id"),
    notes: text("notes"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    orderNumberIdx: index("orders_order_number_idx").on(table.orderNumber),
    userIdIdx: index("orders_user_id_idx").on(table.userId),
    statusIdx: index("orders_status_idx").on(table.status),
    createdAtIdx: index("orders_created_at_idx").on(table.createdAt),
  }),
);

export const ordersRelations = relations(orders, ({ one, many }) => ({
  user: one(profiles, {
    fields: [orders.userId],
    references: [profiles.id],
  }),
  items: many(orderItems),
}));

// ============================================================================
// ORDER ITEMS
// ============================================================================

export const orderItems = pgTable(
  "order_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("order_id")
      .notNull()
      .references(() => orders.id, { onDelete: "cascade" }),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id),
    productName: text("product_name").notNull(),
    productImage: text("product_image"),
    price: integer("price").notNull(), // Price at time of order
    quantity: integer("quantity").notNull(),
    totalPrice: integer("total_price").notNull(),
  },
  (table) => ({
    orderIdIdx: index("order_items_order_id_idx").on(table.orderId),
    productIdIdx: index("order_items_product_id_idx").on(table.productId),
  }),
);

export const orderItemsRelations = relations(orderItems, ({ one }) => ({
  order: one(orders, {
    fields: [orderItems.orderId],
    references: [orders.id],
  }),
  product: one(products, {
    fields: [orderItems.productId],
    references: [products.id],
  }),
}));

// ============================================================================
// DISCOUNTS
// ============================================================================

export const discounts = pgTable(
  "discounts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    code: text("code").notNull().unique(),
    type: discountTypeEnum("type").notNull(),
    value: integer("value").notNull(), // Percentage (0-100) or Fixed amount (IDR)
    minOrderAmount: integer("min_order_amount"),
    maxDiscountAmount: integer("max_discount_amount"),
    usageLimit: integer("usage_limit"),
    usedCount: integer("used_count").notNull().default(0),
    validFrom: timestamp("valid_from").notNull(),
    validTo: timestamp("valid_to").notNull(),
    isActive: boolean("is_active").notNull().default(true),
    description: text("description"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    codeIdx: index("discounts_code_idx").on(table.code),
    isActiveIdx: index("discounts_is_active_idx").on(table.isActive),
  }),
);

// ============================================================================
// BLOG CATEGORIES
// ============================================================================

export const blogCategories = pgTable(
  "blog_categories",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    description: text("description"),
  },
  (table) => ({
    slugIdx: index("blog_categories_slug_idx").on(table.slug),
  }),
);

export const blogCategoriesRelations = relations(
  blogCategories,
  ({ many }) => ({
    blogs: many(blogs),
  }),
);

// ============================================================================
// BLOGS
// ============================================================================

export const blogs = pgTable(
  "blogs",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    excerpt: text("excerpt").notNull(),
    content: text("content").notNull(),
    coverImage: text("cover_image"),
    categoryId: uuid("category_id").references(() => blogCategories.id),
    authorId: uuid("author_id")
      .notNull()
      .references(() => profiles.id),
    status: blogStatusEnum("status").notNull().default("draft"),
    views: integer("views").notNull().default(0),
    publishedAt: timestamp("published_at"),
    metaTitle: text("meta_title"),
    metaDescription: text("meta_description"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
  },
  (table) => ({
    slugIdx: index("blogs_slug_idx").on(table.slug),
    categoryIdIdx: index("blogs_category_id_idx").on(table.categoryId),
    authorIdIdx: index("blogs_author_id_idx").on(table.authorId),
    statusIdx: index("blogs_status_idx").on(table.status),
    publishedAtIdx: index("blogs_published_at_idx").on(table.publishedAt),
  }),
);

export const blogsRelations = relations(blogs, ({ one }) => ({
  category: one(blogCategories, {
    fields: [blogs.categoryId],
    references: [blogCategories.id],
  }),
  author: one(profiles, {
    fields: [blogs.authorId],
    references: [profiles.id],
  }),
}));

// ============================================================================
// REVIEWS
// ============================================================================

export const reviews = pgTable(
  "reviews",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    productId: uuid("product_id")
      .notNull()
      .references(() => products.id, { onDelete: "cascade" }),
    orderId: uuid("order_id").references(() => orders.id),
    userId: uuid("user_id")
      .notNull()
      .references(() => profiles.id),
    rating: integer("rating").notNull(), // 1-5
    comment: text("comment"),
    images: text("images").array(),
    isVerified: boolean("is_verified").notNull().default(false), // Verified purchase
    isVisible: boolean("is_visible").notNull().default(true),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    productIdIdx: index("reviews_product_id_idx").on(table.productId),
    userIdIdx: index("reviews_user_id_idx").on(table.userId),
    ratingIdx: index("reviews_rating_idx").on(table.rating),
  }),
);

export const reviewsRelations = relations(reviews, ({ one }) => ({
  product: one(products, {
    fields: [reviews.productId],
    references: [products.id],
  }),
  order: one(orders, {
    fields: [reviews.orderId],
    references: [orders.id],
  }),
  user: one(profiles, {
    fields: [reviews.userId],
    references: [profiles.id],
  }),
}));

// ============================================================================
// NOTIFICATIONS
// ============================================================================

export const notifications = pgTable(
  "notifications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => profiles.id, { onDelete: "cascade" }),
    type: notificationTypeEnum("type").notNull(),
    title: text("title").notNull(),
    message: text("message").notNull(),
    isRead: boolean("is_read").notNull().default(false),
    link: text("link"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => ({
    userIdIdx: index("notifications_user_id_idx").on(table.userId),
    isReadIdx: index("notifications_is_read_idx").on(table.isRead),
  }),
);

export const notificationsRelations = relations(notifications, ({ one }) => ({
  user: one(profiles, {
    fields: [notifications.userId],
    references: [profiles.id],
  }),
}));

// ============================================================================
// STORE SETTINGS
// ============================================================================

export const storeSettings = pgTable("store_settings", {
  id: uuid("id").defaultRandom().primaryKey(),
  key: text("key").notNull().unique(),
  value: text("value").notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// ============================================================================
// EXPORTS
// ============================================================================

export const schema = {
  profiles,
  addresses,
  categories,
  products,
  orders,
  orderItems,
  discounts,
  blogCategories,
  blogs,
  reviews,
  notifications,
  storeSettings,
};

export type Schema = typeof schema;
