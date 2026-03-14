# Rencana Implementasi - Pusat Sembako Situbondo
**Domain:** sembakositubondo.com
**Tech Stack:** Next.js 15 (App Router) + TypeScript + Tailwind CSS + Shadcn UI + Supabase + Drizzle ORM + Better Auth + Midtrans + Resend + Vercel

---

## RENCANA IMPLEMENTASI FRONTEND

### Fase 1: Project Setup & Configuration

#### 1.1 Initial Setup
```
- [ ] Create Next.js 15 project with TypeScript
- [ ] Setup Tailwind CSS
- [ ] Install and configure Shadcn UI components
- [ ] Setup environment variables (.env.local)
- [ ] Configure ESLint & Prettier
- [ ] Setup directory structure
```

#### 1.2 Directory Structure
```
sembako/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   ├── register/
│   │   └── layout.tsx
│   ├── (public)/
│   │   ├── page.tsx (Landing Page)
│   │   ├── produk/
│   │   │   ├── page.tsx (Catalog)
│   │   │   └── [slug]/
│   │   │       └── page.tsx (Product Detail)
│   │   ├── keranjang/
│   │   │   └── page.tsx (Cart)
│   │   ├── checkout/
│   │   │   └── page.tsx
│   │   ├── pesanan/
│   │   │   ├── page.tsx (Order History)
│   │   │   └── [id]/
│   │   │       └── page.tsx (Order Detail)
│   │   └── blog/
│   │       ├── page.tsx (Blog Listing)
│   │       └── [slug]/
│   │           └── page.tsx (Blog Detail)
│   ├── (admin)/
│   │   ├── dashboard/
│   │   ├── produk/
│   │   ├── pesanan/
│   │   ├── pelanggan/
│   │   ├── diskon/
│   │   ├── blog/
│   │   └── review/
│   ├── api/
│   │   ├── auth/
│   │   ├── products/
│   │   ├── orders/
│   │   ├── payments/
│   │   ├── checkout/
│   │   └── midtrans/
│   ├── layout.tsx
│   ├── globals.css
│   └── not-found.tsx
├── components/
│   ├── ui/ (Shadcn components)
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── MobileNav.tsx
│   ├── products/
│   │   ├── ProductCard.tsx
│   │   ├── ProductGrid.tsx
│   │   ├── ProductFilter.tsx
│   │   └── ProductQuickView.tsx
│   ├── cart/
│   │   ├── CartItem.tsx
│   │   ├── CartSummary.tsx
│   │   └── CartDrawer.tsx
│   ├── checkout/
│   │   ├── CheckoutForm.tsx
│   │   ├── DeliveryTypeSelector.tsx
│   │   └── PaymentMethodSelector.tsx
│   ├── pricing/
│   │   ├── PriceBadge.tsx
│   │   ├── PriceDisplay.tsx
│   │   └── DiscountBadge.tsx
│   ├── admin/
│   │   ├── AdminSidebar.tsx
│   │   ├── ProductForm.tsx
│   │   ├── OrderTable.tsx
│   │   └── DashboardStats.tsx
│   └── common/
│       ├── LoadingSpinner.tsx
│       ├── ErrorBoundary.tsx
│       └── Toast.tsx
├── lib/
│   ├── db/
│   │   └── drizzle.ts
│   ├── auth/
│   │   └── auth.config.ts
│   ├── pricing/
│   │   └── calculate-price.ts
│   ├── email/
│   │   └── resend.ts
│   ├── payment/
│   │   └── midtrans.ts
│   └── utils.ts
├── hooks/
│   ├── useCart.ts
│   ├── useAuth.ts
│   ├── useProducts.ts
│   └── useOrders.ts
├── store/
│   ├── cart-store.ts
│   └── auth-store.ts
├── types/
│   ├── index.ts
│   └── database.ts
└── public/
    ├── images/
    └── icons/
```

#### 1.3 Environment Variables
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Midtrans
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=
MIDTRANS_SERVER_KEY=
MIDTRANS_MERCHANT_ID=

# Resend
RESEND_API_KEY=
RESEND_FROM_EMAIL=
NEXT_PUBLIC_FROM_EMAIL=

# Auth
AUTH_SECRET=
NEXTAUTH_URL=

# App
NEXT_PUBLIC_APP_URL=https://sembakositubondo.com
NEXT_PUBLIC_APP_NAME=Pusat Sembako Situbondo
NEXT_PUBLIC_STRIPE_PUBLIC_KEY= (optional for future)

# Better Auth
BETTER_AUTH_SECRET=
```

---

### Fase 2: Core UI Components (Shadcn UI Setup)

#### 2.1 Install Shadcn UI Components
```
- [ ] Button
- [ ] Input
- [ ] Label
- [ ] Select
- [ ] Textarea
- [ ] Checkbox
- [ ] Radio
- [ ] Dialog
- [ ] Sheet (Drawer)
- [ ] Toast
- [ ] Table
- [ ] Badge
- [ ] Avatar
- [ ] Dropdown Menu
- [ ] Tabs
- [ ] Card
- [ ] Form
- [ ] Separator
- [ ] Skeleton
```

#### 2.2 Custom Theme Configuration
```
- [ ] Define color palette (brand colors: orange, green, yellow)
- [ ] Configure dark mode
- [ ] Setup responsive breakpoints
- [ ] Custom font setup (Inter or Plus Jakarta Sans)
```

---

### Fase 3: Authentication & User Management

#### 3.1 Better Auth Configuration
```
- [ ] Install better-auth
- [ ] Setup auth config with Supabase adapter
- [ ] Configure OAuth providers (Google, Facebook)
- [ ] Email/password authentication
- [ ] Phone number authentication (for SMS OTP)
```

#### 3.2 Auth Pages
```
- [ ] Login Page (/login)
- [ ] Register Page (/register)
- [ ] Forgot Password (/forgot-password)
- [ ] Reset Password (/reset-password/[token])
- [ ] Email Verification
```

#### 3.3 Auth Components
```
- [ ] LoginForm component
- [ ] RegisterForm component
- [ ] AuthHeader component
- [ ] UserMenu dropdown
- [ ] ProtectedRoute HOC
```

---

### Fase 4: Public Pages

#### 4.1 Landing Page (/)
```
Components needed:
- [ ] Hero Section (with CTA)
- [ ] Featured Products carousel
- [ ] Categories grid
- [ ] Benefits/features section
- [ ] Testimonials/Reviews
- [ ] Newsletter signup
- [ ] Footer with contact info
```

#### 4.2 Product Catalog (/produk)
```
Components needed:
- [ ] ProductFilter sidebar (by category, price range)
- [ ] ProductGrid with infinite scroll/pagination
- [ ] Search bar
- [ ] Sort dropdown (name, price, popularity)
- [ ] ProductCard with price badge
```

#### 4.3 Product Detail (/produk/[slug])
```
Components needed:
- [ ] ProductImages gallery
- [ ] ProductInfo (name, description, stock)
- [ ] PriceDisplay with pricing calculation
- [ ] Quantity selector
- [ ] Add to Cart button
- [ ] Buy Now button
- [ ] Related products
- [ ] Product reviews
- [ ] Delivery info
```

---

### Fase 5: Cart & Checkout System

#### 5.1 Cart System
```
- [ ] useCart hook (Zustand for state)
- [ ] CartDrawer (mobile)
- [ ] CartPage (/keranjang)
- [ ] LocalStorage persistence
- [ ] Cart operations: add, remove, update quantity
```

#### 5.2 Cart Components
```
- [ ] CartItem component
- [ ] CartSummary with price breakdown
- [ ] FreeShippingProgress component
- [ ] Coupon/Discount input
```

#### 5.3 Checkout Flow (/checkout)
```
Steps:
1. [ ] Customer Info (name, email, phone)
2. [ ] Delivery Type (delivery / pickup)
3. [ ] Delivery Address (if delivery)
4. [ ] Payment Method
5. [ ] Order Review
6. [ ] Redirect to Midtrans
```

#### 5.4 Checkout Components
```
- [ ] CheckoutForm with multi-step wizard
- [ ] DeliveryTypeSelector
- [ ] AddressForm
- [ ] PaymentMethodSelector
- [ ] OrderSummary
```

---

### Fase 6: Pricing System Implementation

#### 6.1 Price Calculation Logic
```
- [ ] Create calculateFinalPrice() function
- [ ] Handle promo pricing (highest priority)
- [ ] Handle member discount (for logged users)
- [ ] Handle first order discount (5% for guests)
- [ ] Format Indonesian Rupiah
```

#### 6.2 Pricing Components
```
- [ ] PriceBadge (shows promo/member/first badge)
- [ ] PriceDisplay (shows strikethrough + current price)
- [ ] DiscountBadge (percentage discount)
- [ ] FreeShippingBadge
```

#### 6.3 Pricing Display Rules
```
Priority:
1. PROMO PRICE (for all users)
2. MEMBER DISCOUNT (for logged users)
3. FIRST ORDER DISCOUNT (5% for guests)
4. STANDARD PRICE (default)

Free shipping: Orders >= Rp 150.000
```

---

### Fase 7: Order Management

#### 7.1 Order Pages
```
- [ ] Order History (/pesanan)
- [ ] Order Detail (/pesanan/[id])
- [ ] Order Tracking page
```

#### 7.2 Order Components
```
- [ ] OrderCard
- [ ] OrderStatusTracker
- [ ] OrderItemsList
- [ ] Invoice/Receipt download
```

---

### Fase 8: Blog System

#### 8.1 Blog Pages
```
- [ ] Blog Listing (/blog)
- [ ] Blog Detail (/blog/[slug])
```

#### 8.2 Blog Components
```
- [ ] BlogCard
- [ ] BlogGrid
- [ ] BlogContent with MDX support
- [ ] RelatedPosts
- [ ] BlogSidebar (categories, recent posts)
```

---

### Fase 9: Admin Dashboard

#### 9.1 Admin Layout
```
- [ ] AdminSidebar with navigation
- [ ] AdminHeader with user menu
- [ ] Protected admin routes
```

#### 9.2 Dashboard Overview (/admin/dashboard)
```
Components:
- [ ] DashboardStats cards (sales, orders, customers, products)
- [ ] RecentOrders table
- [ ] SalesChart (revenue over time)
- [ ] TopProducts list
- [ ] LowStockAlert
```

#### 9.3 Product Management (/admin/produk)
```
- [ ] ProductTable with search/filter
- [ ] ProductForm (add/edit)
- [ ] Bulk actions
- [ ] Image upload
```

#### 9.4 Order Management (/admin/pesanan)
```
- [ ] OrderTable with status filter
- [ ] OrderDetail view
- [ ] OrderStatusUpdate
- [ ] Export orders
```

#### 9.5 Customer Management (/admin/pelanggan)
```
- [ ] CustomerTable
- [ ] CustomerDetail
- [ ] Customer orders history
```

#### 9.6 Discount Management (/admin/diskon)
```
- [ ] DiscountTable
- [ ] DiscountForm
- [ ] Bulk discount creator
```

#### 9.7 Blog Management (/admin/blog)
```
- [ ] PostTable
- [ ] PostEditor (with MDX)
- [ ] Category management
```

#### 9.8 Review Management (/admin/review)
```
- [ ] ReviewTable
- [ ] Moderation actions
```

---

### Fase 10: Payment Integration

#### 10.1 Midtrans Integration
```
- [ ] Install midtrans-client
- [ ] Create payment API routes
- [ ] Snap token generation
- [ ] Payment status webhook
- [ ] Payment result handler
```

#### 10.2 Payment Flow
```
1. User completes checkout
2. Server creates Snap token via Midtrans
3. User redirected to Midtrans payment page
4. Midtrans sends webhook notification
5. Server updates order status
6. User redirected to success/failure page
```

---

### Fase 11: Email System

#### 11.1 Resend Integration
```
- [ ] Install resend
- [ ] Create email templates
- [ ] Email sending API
```

#### 11.2 Email Types
```
- [ ] Order confirmation email
- [ ] Payment received email
- [ ] Order shipped email
- [ ] Order delivered email
- [ ] Password reset email
- [ ] Email verification email
- [ ] Newsletter welcome email
```

---

### Fase 12: Responsive Design & Mobile Optimization

#### 12.1 Mobile Components
```
- [ ] MobileNav (hamburger menu)
- [ ] MobileCartDrawer
- [ ] MobileFilterSheet
- [ ] Bottom navigation (optional)
```

#### 12.2 Responsive Breakpoints
```
- [ ] XS: < 640px
- [ ] SM: 640px - 768px
- [ ] MD: 768px - 1024px
- [ ] LG: 1024px - 1280px
- [ ] XL: >= 1280px
```

---

### Fase 13: SEO & Performance

#### 13.1 SEO
```
- [ ] Metadata API configuration
- [ ] Dynamic metadata for products
- [ ] Sitemap generation
- [ ] Robots.txt
- [ ] Structured data (JSON-LD) for products
- [ ] Open Graph tags
```

#### 13.2 Performance
```
- [ ] Image optimization (next/image)
- [ ] Lazy loading components
- [ ] Code splitting
- [ ] Server components optimization
- [ ] Cache configuration
```

---

### Fase 14: Testing

#### 14.1 Unit Tests
```
- [ ] Price calculation tests
- [ ] Cart logic tests
- [ ] Utility function tests
```

#### 14.2 Integration Tests
```
- [ ] Auth flow tests
- [ ] Checkout flow tests
- [ ] Payment flow tests
```

---

---

## RENCANA IMPLEMENTASI BACKEND

### Fase 1: Database Setup (Supabase + Drizzle ORM)

#### 1.1 Supabase Setup
```
- [ ] Create Supabase project
- [ ] Configure database connection
- [ ] Setup storage buckets (product images, blog images)
- [ ] Configure RLS (Row Level Security) policies
```

#### 1.2 Drizzle ORM Configuration
```
- [ ] Install drizzle-orm, drizzle-kit
- [ ] Create drizzle.config.ts
- [ ] Setup database connection
```

#### 1.3 Database Schema (using Drizzle)

##### Tables to Create:
```
- [ ] categories
- [ ] products
- [ ] product_images
- [ ] users / profiles
- [ ] orders
- [ ] order_items
- [ ] addresses
- [ ] discounts
- [ ] blogs
- [ ] blog_categories
- [ ] reviews
- [ ] cart_items
- [ ] notifications
```

#### 1.4 Database Migrations
```
- [ ] Write initial migration
- [ ] Push to Supabase
- [ ] Create seed data script
```

---

### Fase 2: Authentication System (Better Auth)

#### 2.1 Better Auth Setup
```
- [ ] Install better-auth
- [ ] Create auth configuration
- [ ] Setup Supabase adapter
- [ ] Configure session management
```

#### 2.2 Auth Providers
```
- [ ] Email/password auth
- [ ] Google OAuth
- [ ] Facebook OAuth
- [ ] Phone number auth (with SMS OTP)
```

#### 2.3 Auth Middleware
```
- [ ] Server-side auth middleware
- [ ] Client-side auth hooks
- [ ] Protected route middleware
```

---

### Fase 3: API Routes

#### 3.1 Product APIs
```
- [ ] GET /api/products - List products with filters
- [ ] GET /api/products/[id] - Get single product
- [ ] GET /api/products/slug/[slug] - Get by slug
- [ ] POST /api/products - Create product (admin)
- [ ] PUT /api/products/[id] - Update product (admin)
- [ ] DELETE /api/products/[id] - Delete product (admin)
- [ ] PATCH /api/products/[id]/stock - Update stock
```

#### 3.2 Category APIs
```
- [ ] GET /api/categories - List categories
- [ ] GET /api/categories/[id] - Get single category
- [ ] POST /api/categories - Create category (admin)
- [ ] PUT /api/categories/[id] - Update category (admin)
- [ ] DELETE /api/categories/[id] - Delete category (admin)
```

#### 3.3 Cart APIs
```
- [ ] GET /api/cart - Get user cart
- [ ] POST /api/cart - Add item to cart
- [ ] PUT /api/cart/[id] - Update cart item
- [ ] DELETE /api/cart/[id] - Remove from cart
- [ ] DELETE /api/cart - Clear cart
```

#### 3.4 Order APIs
```
- [ ] GET /api/orders - List user orders
- [ ] GET /api/orders/[id] - Get order details
- [ ] POST /api/orders - Create order
- [ ] PUT /api/orders/[id]/status - Update status (admin)
- [ ] PUT /api/orders/[id]/cancel - Cancel order
```

#### 3.5 Checkout APIs
```
- [ ] POST /api/checkout - Initiate checkout
- [ ] GET /api/checkout/[orderId] - Get checkout status
- [ ] POST /api/checkout/validate - Validate checkout data
```

#### 3.6 Payment APIs (Midtrans)
```
- [ ] POST /api/payment/create - Create Snap token
- [ ] POST /api/payment/webhook - Midtrans webhook handler
- [ ] GET /api/payment/status/[orderId] - Check payment status
- [ ] POST /api/payment/cancel - Cancel payment
```

#### 3.7 Admin APIs
```
- [ ] GET /api/admin/stats - Dashboard statistics
- [ ] GET /api/admin/orders - List all orders
- [ ] GET /api/admin/customers - List customers
- [ ] GET /api/admin/reviews - List reviews (moderation)
```

#### 3.8 Blog APIs
```
- [ ] GET /api/blogs - List blogs
- [ ] GET /api/blogs/[slug] - Get blog by slug
- [ ] POST /api/blogs - Create blog (admin)
- [ ] PUT /api/blogs/[id] - Update blog (admin)
- [ ] DELETE /api/blogs/[id] - Delete blog (admin)
```

#### 3.9 Discount APIs
```
- [ ] GET /api/discounts - List active discounts
- [ ] POST /api/discounts - Create discount (admin)
- [ ] PUT /api/discounts/[id] - Update discount (admin)
- [ ] DELETE /api/discounts/[id] - Delete discount (admin)
```

---

### Fase 4: Payment Gateway Integration (Midtrans)

#### 4.1 Midtrans Setup
```
- [ ] Create Midtrans account
- [ ] Get API keys (Client Key, Server Key)
- [ ] Configure Midtrans settings
```

#### 4.2 Midtrans Integration
```
- [ ] Install midtrans-client
- [ ] Create payment service
- [ ] Implement Snap.js for frontend
```

#### 4.3 Payment Flow
```
1. Create order in database (pending status)
2. Generate Snap token
3. Show Midtrans payment page
4. Handle user payment
5. Webhook receives payment notification
6. Update order status (paid/settled)
7. Send confirmation email
8. Update stock
```

#### 4.4 Webhook Handler
```
- [ ] Validate Midtrans signature
- [ ] Handle payment success
- [ ] Handle payment failure
- [ ] Handle payment pending
- [ ] Handle fraud notification
```

---

### Fase 5: Email Service (Resend)

#### 5.1 Resend Setup
```
- [ ] Create Resend account
- [ ] Get API key
- [ ] Verify domain
- [ ] Configure DNS records
```

#### 5.2 Email Templates
```
- [ ] Order confirmation template
- [ ] Payment received template
- [ ] Order shipped template
- [ ] Order delivered template
- [ ] Password reset template
- [ ] Email verification template
- [ ] Newsletter template
```

#### 5.3 Email Service
```
- [ ] Create email sending function
- [ ] Queue system for bulk emails
- [ ] Email tracking (opens, clicks)
```

---

### Fase 6: File Upload & Storage

#### 6.1 Storage Setup
```
- [ ] Create Supabase storage buckets
- [ ] Configure bucket policies (public/private)
```

#### 6.2 Image Upload Service
```
- [ ] Upload product images
- [ ] Upload blog images
- [ ] Image optimization
- [ ] Generate thumbnails
```

---

### Fase 7: Background Jobs & Webhooks

#### 7.1 Scheduled Jobs
```
- [ ] Update expired promos
- [ ] Send abandoned cart emails
- [ ] Generate daily sales report
- [ ] Update product stock alerts
```

#### 7.2 Webhooks
```
- [ ] Midtrans payment webhook
- [ ] Custom webhook for order updates (for integrations)
```

---

### Fase 8: Admin Dashboard API

#### 8.1 Statistics Endpoints
```
- [ ] Total revenue (daily, weekly, monthly)
- [ ] Total orders
- [ ] Total customers
- [ ] Top products
- [ ] Low stock products
- [ ] Order status breakdown
```

#### 8.2 Export Endpoints
```
- [ ] Export orders to CSV
- [ ] Export products to CSV
- [ ] Export customers to CSV
```

---

### Fase 9: Security Implementation

#### 9.1 API Security
```
- [ ] Rate limiting
- [ ] API authentication
- [ ] Input validation
- [ ] SQL injection prevention (Drizzle ORM handles this)
- [ ] XSS prevention
- [ ] CSRF protection
```

#### 9.2 Database Security
```
- [ ] Row Level Security (RLS) policies
- [ ] Encrypted sensitive data
- [ ] Regular backups
```

---

### Fase 10: Monitoring & Logging

#### 10.1 Error Tracking
```
- [ ] Setup error tracking (Sentry or similar)
- [ ] API error logging
```

#### 10.2 Analytics
```
- [ ] Track user events
- [ ] Track conversions
- [ ] Track checkout funnel
```

---

## DATABASE SCHEMA DETAILS (Drizzle ORM)

### Core Tables

#### products
```typescript
{
  id: uuid,
  categoryId: uuid (FK → categories),
  name: text,
  slug: text (unique),
  description: text,
  price: integer,
  basePrice: bigint,
  originalPrice: integer,
  memberDiscount: integer (0-100),
  isDynamicPrice: boolean,
  promoPrice: bigint,
  promoFrom: timestamp,
  promoTo: timestamp,
  promoPriority: integer,
  stock: integer,
  minOrderQuantity: integer,
  unit: text,
  images: text[],
  isFeatured: boolean,
  isActive: boolean,
  weight: decimal,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

#### orders
```typescript
{
  id: uuid,
  orderNumber: text (unique),
  userId: uuid (FK → profiles),
  customerName: text,
  customerEmail: text,
  customerPhone: text,
  deliveryAddress: text,
  deliveryType: enum('delivery', 'pickup'),
  deliveryCost: integer,
  subtotal: integer,
  discount: integer,
  total: integer,
  status: enum('pending', 'paid', 'processing', 'shipped', 'delivered', 'cancelled'),
  paymentMethod: text,
  paymentStatus: enum('pending', 'paid', 'failed', 'refunded'),
  midtransOrderId: text,
  midtransTransactionId: text,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

#### order_items
```typescript
{
  id: uuid,
  orderId: uuid (FK → orders),
  productId: uuid (FK → products),
  productName: text,
  productImage: text,
  price: integer,
  quantity: integer,
  totalPrice: integer
}
```

#### categories
```typescript
{
  id: uuid,
  name: text,
  slug: text (unique),
  description: text,
  image: text,
  parentId: uuid (FK → categories, self-reference),
  order: integer,
  isActive: boolean
}
```

#### profiles (users)
```typescript
{
  id: uuid (FK → auth.users),
  email: text,
  phone: text,
  name: text,
  avatar: text,
  role: enum('customer', 'admin', 'superadmin'),
  isEmailVerified: boolean,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

#### addresses
```typescript
{
  id: uuid,
  userId: uuid (FK → profiles),
  label: text,
  recipientName: text,
  phone: text,
  address: text,
  province: text,
  city: text,
  district: text,
  postalCode: text,
  isDefault: boolean
}
```

#### discounts
```typescript
{
  id: uuid,
  code: text (unique),
  type: enum('percentage', 'fixed'),
  value: integer,
  minOrderAmount: integer,
  maxDiscountAmount: integer,
  usageLimit: integer,
  usedCount: integer,
  validFrom: timestamp,
  validTo: timestamp,
  isActive: boolean,
  createdAt: timestamp
}
```

#### blogs
```typescript
{
  id: uuid,
  title: text,
  slug: text (unique),
  excerpt: text,
  content: text,
  coverImage: text,
  categoryId: uuid (FK → blog_categories),
  authorId: uuid (FK → profiles),
  status: enum('draft', 'published'),
  views: integer,
  publishedAt: timestamp,
  createdAt: timestamp,
  updatedAt: timestamp
}
```

#### reviews
```typescript
{
  id: uuid,
  productId: uuid (FK → products),
  orderId: uuid (FK → orders),
  userId: uuid (FK → profiles),
  rating: integer (1-5),
  comment: text,
  images: text[],
  isVerified: boolean,
  isVisible: boolean,
  createdAt: timestamp
}
```

---

## DEPLOYMENT PLAN

### Vercel Deployment Steps

#### 1. Environment Setup
```
- [ ] Add all environment variables to Vercel
- [ ] Configure build command: npm run build
- [ ] Configure output directory: .next
```

#### 2. Database Migration
```
- [ ] Run migrations on production Supabase
- [ ] Seed initial data if needed
```

#### 3. Domain Setup
```
- [ ] Configure sembakositubondo.com in Vercel
- [ ] Configure SSL certificate (automatic)
- [ ] Configure DNS records
```

#### 4. Deployment
```
- [ ] Deploy to Vercel
- [ ] Test all functionality
- [ ] Configure CDN for static assets
```

---

## POST-DEPLOYMENT TASKS

#### 1. Monitoring
```
- [ ] Setup Uptime monitoring
- [ ] Configure error tracking (Sentry)
- [ ] Setup analytics (Google Analytics, PostHog)
```

#### 2. Performance Optimization
```
- [ ] Enable caching headers
- [ ] Optimize images
- [ ] Configure CDN
- [ ] Enable serverless functions warmup
```

#### 3. Maintenance
```
- [ ] Setup regular backups
- [ ] Configure database maintenance
- [ ] Setup automated tests on deployment
```

---

## ESTIMATED TIMELINE

| Fase | Frontend | Backend | Estimasi Waktu |
|------|----------|---------|----------------|
| Setup | Fase 1 | Fase 1 | 2-3 hari |
| Core Components | Fase 2-3 | Fase 2 | 3-4 hari |
| Public Pages | Fase 4 | - | 4-5 hari |
| Cart & Checkout | Fase 5-6 | Fase 3-4 | 5-6 hari |
| Admin Dashboard | Fase 9 | Fase 8-9 | 5-6 hari |
| Payment & Email | Fase 10-11 | Fase 4-5 | 3-4 hari |
| Blog & Reviews | Fase 8 | Fase 8 | 2-3 hari |
| Testing & Deploy | Fase 13-14 | Fase 10 | 3-4 hari |
| **TOTAL** | | | **27-35 hari** |

---

## NOTES

1. **Tech Stack Confirmation:**
   - Next.js 15 (App Router) with TypeScript
   - Tailwind CSS + Shadcn UI for styling
   - Supabase + Drizzle ORM for database
   - Better Auth for authentication
   - Midtrans for payments
   - Resend for emails
   - Vercel for hosting

2. **Pricing System:**
   - Hybrid pricing with 4-tier priority system
   - Promo price (highest) → Member discount → First order discount → Standard price
   - Free shipping threshold: Rp 150.000

3. **Delivery Options:**
   - Delivery (with cost calculation)
   - Pickup at store

4. **Admin Features:**
   - Full CRUD for products, orders, customers
   - Discount management
   - Blog management
   - Review moderation
   - Dashboard analytics

5. **SEO Ready:**
   - Metadata API
   - Sitemap
   - Structured data
   - Blog for content marketing
