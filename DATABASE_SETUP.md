# Database Setup Guide

This guide covers setting up PostgreSQL/Supabase database for Pusat Sembako Situbondo.

## Prerequisites

- Node.js 18+ installed
- A Supabase account (or PostgreSQL database)
- Database URL (connection string)

## Step 1: Get Supabase Database URL

1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Create a new project or select an existing one
3. Go to **Project Settings** → **API**
4. Copy the **Project URL** and **anon key**
5. Scroll down to **Database URL** and copy it

The DATABASE_URL format is:
```
postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

## Step 2: Configure Environment Variables

Create a `.env.local` file in the project root:

```bash
# Copy from .env.local.example
cp .env.local.example .env.local
```

Edit `.env.local` and add your database URL:

```bash
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres
```

## Step 3: Generate Database Migrations

```bash
npm run db:generate
```

This will create SQL migration files in the `drizzle` folder.

## Step 4: Push Database Schema

```bash
npm run db:push
```

This will create all tables in your database.

## Step 5: Seed Initial Data

```bash
npm run db:seed
```

This will populate your database with:
- Default admin user (admin@sembakositubondo.com)
- Product categories
- Sample products
- Discount codes
- Blog categories and posts

## Step 6: Verify Setup

Start the development server:

```bash
npm run dev
```

Visit http://localhost:3000 to verify the application is working.

## Database Schema

The following tables are created:

| Table | Description |
|-------|-------------|
| `profiles` | User accounts and profiles |
| `addresses` | User delivery addresses |
| `categories` | Product categories |
| `products` | Product catalog |
| `orders` | Customer orders |
| `order_items` | Items in each order |
| `discounts` | Discount codes |
| `blog_categories` | Blog post categories |
| `blogs` | Blog posts |
| `reviews` | Product reviews |
| `notifications` | User notifications |

## Database Management

### Drizzle Studio (GUI)

```bash
npm run db:studio
```

Opens a web-based database management interface at http://localhost:4983

### Reset Database

To reset your database (delete all tables and data):

```bash
# Delete all tables manually in Supabase Dashboard
# OR run:
npm run db:push
```

### Backup Database

Go to Supabase Dashboard → **Database** → **Backups** to create backups.

## Troubleshooting

### Connection Errors

- **"DATABASE_URL is not defined"**: Make sure `.env.local` file exists with DATABASE_URL
- **"Connection refused"**: Check if your database is accessible and the URL is correct
- **"SSL required"**: Supabase requires SSL, make sure your connection string includes `?sslmode=require`

### Migration Errors

- **"Relation already exists"**: Tables might already exist. Check your database
- **"Column does not exist"**: Schema mismatch. Drop tables and re-run migrations

### Seed Errors

- **"Duplicate key value violates unique constraint"**: Data already exists. Safe to ignore

## Production Notes

For production:

1. Use environment variables (never commit `.env.local`)
2. Enable Row Level Security (RLS) in Supabase
3. Set up database backups
4. Monitor database usage and performance
5. Use connection pooling for high traffic

## Next Steps

After database setup:

1. Configure **Better Auth** for user authentication
2. Set up **Midtrans** for payment processing
3. Configure **Resend** for email notifications
4. Update admin credentials from defaults
5. Test checkout flow end-to-end
