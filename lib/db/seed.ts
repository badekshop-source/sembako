/**
 * Database Seed Data
 *
 * Initial data for Pusat Sembako Situbondo
 */

import { db } from "./drizzle";
import {
  categories,
  products,
  profiles,
  discounts,
  blogCategories,
  blogs,
} from "./schema";
import { eq } from "drizzle-orm";

/**
 * Seed categories
 */
export async function seedCategories() {
  const categoryData = [
    {
      name: "Beras",
      slug: "beras",
      description: "Berbagai jenis beras berkualitas",
      order: 1,
    },
    {
      name: "Minyak Goreng",
      slug: "minyak-goreng",
      description: "Minyak goreng sehat untuk keluarga",
      order: 2,
    },
    {
      name: "Gula",
      slug: "gula",
      description: "Gula pasir dan gula merah",
      order: 3,
    },
    {
      name: "Telur",
      slug: "telur",
      description: "Telur segar berkualitas",
      order: 4,
    },
    {
      name: "Bumbu Dapur",
      slug: "bumbu-dapur",
      description: "Bumbu dapur lengkap",
      order: 5,
    },
    {
      name: "Mie & Pasta",
      slug: "mie-pasta",
      description: "Mie instan dan pasta",
      order: 6,
    },
    {
      name: "Susu & Dairy",
      slug: "susu-dairy",
      description: "Susu dan produk dairy",
      order: 7,
    },
    {
      name: "Kopi & Teh",
      slug: "kopi-teh",
      description: "Kopi dan teh pilihan",
      order: 8,
    },
    { name: "Snack", slug: "snack", description: "Camilan lezat", order: 9 },
    {
      name: "Minuman",
      slug: "minuman",
      description: "Aneka minuman segar",
      order: 10,
    },
  ];

  console.log("Seeding categories...");

  for (const cat of categoryData) {
    const existing = await db
      .select()
      .from(categories)
      .where(eq(categories.slug, cat.slug));

    if (existing.length === 0) {
      await db.insert(categories).values(cat);
      console.log(`✓ Created category: ${cat.name}`);
    } else {
      console.log(`- Category already exists: ${cat.name}`);
    }
  }
}

/**
 * Seed products
 */
export async function seedProducts() {
  // Get category IDs
  const allCategories = await db.select().from(categories);
  const categoryMap = new Map(allCategories.map((c) => [c.slug, c.id]));

  const productData = [
    // Beras
    {
      categoryId: categoryMap.get("beras")!,
      name: "Beras Premium 5kg",
      slug: "beras-premium-5kg",
      description:
        "Beras premium berkualitas terbaik, pulen dan wangi. Cocok untuk nasi sehari-hari.",
      price: 75000,
      basePrice: 75000,
      originalPrice: 80000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 50,
      minOrderQuantity: 1,
      unit: "kg",
      images: ["/placeholder-product.svg"],
      isFeatured: true,
      isActive: true,
      weight: 5000,
    },
    {
      categoryId: categoryMap.get("beras")!,
      name: "Beras Setra Ramos 10kg",
      slug: "beras-setra-ramos-10kg",
      description: "Beras Setra Ramos 10kg, kualitas super pulen dan wangi.",
      price: 140000,
      basePrice: 140000,
      originalPrice: 150000,
      memberDiscount: 3,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 30,
      minOrderQuantity: 1,
      unit: "kg",
      images: ["/placeholder-product.svg"],
      isFeatured: true,
      isActive: true,
      weight: 10000,
    },
    {
      categoryId: categoryMap.get("beras")!,
      name: "Beras Rojolele 5kg",
      slug: "beras-rojolele-5kg",
      description: "Beras Rojolele 5kg, nasi gurih dan pulen.",
      price: 85000,
      basePrice: 85000,
      originalPrice: 90000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 40,
      minOrderQuantity: 1,
      unit: "kg",
      images: ["/placeholder-product.svg"],
      isFeatured: false,
      isActive: true,
      weight: 5000,
    },
    // Minyak Goreng
    {
      categoryId: categoryMap.get("minyak-goreng")!,
      name: "Minyak Goreng Bimoli 2L",
      slug: "minyak-goreng-bimoli-2l",
      description: "Minyak goreng Bimoli 2 liter, jernih dan tahan panas.",
      price: 35000,
      basePrice: 35000,
      originalPrice: 38000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: 32000,
      promoFrom: new Date(),
      promoTo: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      promoPriority: 1,
      stock: 100,
      minOrderQuantity: 1,
      unit: "liter",
      images: ["/placeholder-product.svg"],
      isFeatured: true,
      isActive: true,
      weight: 2000,
    },
    {
      categoryId: categoryMap.get("minyak-goreng")!,
      name: "Minyak Goreng Tropical 2L",
      slug: "minyak-goreng-tropical-2l",
      description: "Minyak goreng Tropical 2 liter, minyak goreng sehat.",
      price: 34000,
      basePrice: 34000,
      originalPrice: 37000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 80,
      minOrderQuantity: 1,
      unit: "liter",
      images: ["/placeholder-product.svg"],
      isFeatured: false,
      isActive: true,
      weight: 2000,
    },
    // Gula
    {
      categoryId: categoryMap.get("gula")!,
      name: "Gula Pasir Gulaku 1kg",
      slug: "gula-pasir-gulaku-1kg",
      description: "Gula pasir Gulaku 1kg, manis alami dan berkualitas.",
      price: 16000,
      basePrice: 16000,
      originalPrice: 18000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 200,
      minOrderQuantity: 1,
      unit: "kg",
      images: ["/placeholder-product.svg"],
      isFeatured: false,
      isActive: true,
      weight: 1000,
    },
    // Telur
    {
      categoryId: categoryMap.get("telur")!,
      name: "Telur Ayam Negeri 1kg",
      slug: "telur-ayam-negeri-1kg",
      description: "Telur ayam negeri segar 1kg (±16-17 butir).",
      price: 28000,
      basePrice: 28000,
      originalPrice: 30000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 150,
      minOrderQuantity: 1,
      unit: "kg",
      images: ["/placeholder-product.svg"],
      isFeatured: true,
      isActive: true,
      weight: 1000,
    },
    // Bumbu Dapur
    {
      categoryId: categoryMap.get("bumbu-dapur")!,
      name: "Bawang Merah 500g",
      slug: "bawang-merah-500g",
      description: "Bawang merah segar 500gram.",
      price: 15000,
      basePrice: 15000,
      originalPrice: 17000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 100,
      minOrderQuantity: 1,
      unit: "gram",
      images: ["/placeholder-product.svg"],
      isFeatured: false,
      isActive: true,
      weight: 500,
    },
    {
      categoryId: categoryMap.get("bumbu-dapur")!,
      name: "Bawang Putih 500g",
      slug: "bawang-putih-500g",
      description: "Bawang putih segar 500gram.",
      price: 22000,
      basePrice: 22000,
      originalPrice: 25000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 80,
      minOrderQuantity: 1,
      unit: "gram",
      images: ["/placeholder-product.svg"],
      isFeatured: false,
      isActive: true,
      weight: 500,
    },
    // Mie & Pasta
    {
      categoryId: categoryMap.get("mie-pasta")!,
      name: "Indomie Goreng 1 Dus (40 pcs)",
      slug: "indomie-goreng-1-dus",
      description: "Indomie Goreng 1 dus isi 40 pcs.",
      price: 120000,
      basePrice: 120000,
      originalPrice: 130000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 50,
      minOrderQuantity: 1,
      unit: "dus",
      images: ["/placeholder-product.svg"],
      isFeatured: true,
      isActive: true,
      weight: 5000,
    },
    {
      categoryId: categoryMap.get("mie-pasta")!,
      name: "Indomie Goreng 1 Pack (5 pcs)",
      slug: "indomie-goreng-1-pack",
      description: "Indomie Goreng 1 pack isi 5 pcs.",
      price: 15500,
      basePrice: 15500,
      originalPrice: 16500,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 200,
      minOrderQuantity: 1,
      unit: "pack",
      images: ["/placeholder-product.svg"],
      isFeatured: false,
      isActive: true,
      weight: 500,
    },
    // Susu & Dairy
    {
      categoryId: categoryMap.get("susu-dairy")!,
      name: "Susu UHT Indomilk 1L",
      slug: "susu-uht-indomilk-1l",
      description: "Susu UHT Indomilk Full Cream 1 liter.",
      price: 18500,
      basePrice: 18500,
      originalPrice: 20000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: 17000,
      promoFrom: new Date(),
      promoTo: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days from now
      promoPriority: 1,
      stock: 150,
      minOrderQuantity: 1,
      unit: "liter",
      images: ["/placeholder-product.svg"],
      isFeatured: true,
      isActive: true,
      weight: 1050,
    },
    // Kopi & Teh
    {
      categoryId: categoryMap.get("kopi-teh")!,
      name: "Kopi Kapal Api 1 Dus (12 sachet)",
      slug: "kopi-kapal-api-1-dus",
      description: "Kopi Kapal Api Special 1 dus isi 12 sachet.",
      price: 22000,
      basePrice: 22000,
      originalPrice: 24000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 100,
      minOrderQuantity: 1,
      unit: "dus",
      images: ["/placeholder-product.svg"],
      isFeatured: false,
      isActive: true,
      weight: 200,
    },
    // Snack
    {
      categoryId: categoryMap.get("snack")!,
      name: "Chitato 68g",
      slug: "chitato-68g",
      description: "Chitato kentang goreng rasa keju 68g.",
      price: 8500,
      basePrice: 8500,
      originalPrice: 9500,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 200,
      minOrderQuantity: 1,
      unit: "pack",
      images: ["/placeholder-product.svg"],
      isFeatured: false,
      isActive: true,
      weight: 100,
    },
    // Minuman
    {
      categoryId: categoryMap.get("minuman")!,
      name: "Aqua 600ml 1 Dus (24 pcs)",
      slug: "aqua-600ml-1-dus",
      description: "Air mineral Aqua 600ml 1 dus isi 24 pcs.",
      price: 35000,
      basePrice: 35000,
      originalPrice: 38000,
      memberDiscount: 5,
      isDynamicPrice: false,
      promoPrice: null,
      stock: 80,
      minOrderQuantity: 1,
      unit: "dus",
      images: ["/placeholder-product.svg"],
      isFeatured: false,
      isActive: true,
      weight: 15000,
    },
  ];

  console.log("Seeding products...");

  for (const prod of productData) {
    const existing = await db
      .select()
      .from(products)
      .where(eq(products.slug, prod.slug));

    if (existing.length === 0) {
      await db.insert(products).values(prod);
      console.log(`✓ Created product: ${prod.name}`);
    } else {
      console.log(`- Product already exists: ${prod.name}`);
    }
  }
}

/**
 * Seed discounts
 */
export async function seedDiscounts() {
  const discountData = [
    {
      code: "SEMBAKO10",
      type: "percentage" as const,
      value: 10,
      minOrderAmount: 100000,
      maxDiscountAmount: 20000,
      usageLimit: 1000,
      usedCount: 0,
      validFrom: new Date(),
      validTo: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      isActive: true,
      description: "Diskon 10% untuk pembelian minimal Rp 100.000",
    },
    {
      code: "FREESHIP",
      type: "fixed" as const,
      value: 15000,
      minOrderAmount: 150000,
      usageLimit: 500,
      usedCount: 0,
      validFrom: new Date(),
      validTo: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days from now
      isActive: true,
      description: "Gratis ongkir Rp 15.000 untuk pembelian minimal Rp 150.000",
    },
    {
      code: "NEWUSER",
      type: "fixed" as const,
      value: 25000,
      minOrderAmount: 50000,
      usageLimit: 1000,
      usedCount: 0,
      validFrom: new Date(),
      validTo: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000), // 90 days from now
      isActive: true,
      description: "Diskon Rp 25.000 untuk pengguna baru",
    },
  ];

  console.log("Seeding discounts...");

  for (const disc of discountData) {
    const existing = await db
      .select()
      .from(discounts)
      .where(eq(discounts.code, disc.code));

    if (existing.length === 0) {
      await db.insert(discounts).values(disc);
      console.log(`✓ Created discount: ${disc.code}`);
    } else {
      console.log(`- Discount already exists: ${disc.code}`);
    }
  }
}

/**
 * Seed admin user
 */
export async function seedAdminUser() {
  const adminEmail = "admin@sembakositubondo.com";
  const existing = await db
    .select()
    .from(profiles)
    .where(eq(profiles.email, adminEmail));

  if (existing.length === 0) {
    await db.insert(profiles).values({
      email: adminEmail,
      phone: "081234567890",
      name: "Admin",
      role: "admin",
      isEmailVerified: true,
    });
    console.log("✓ Created admin user: admin@sembakositubondo.com");
  } else {
    console.log("- Admin user already exists");
  }
}

/**
 * Seed blog categories
 */
export async function seedBlogCategories() {
  const blogCategoryData = [
    { name: "Resep", slug: "resep", description: "Resep masakan lezat" },
    {
      name: "Tips Masak",
      slug: "tips-masak",
      description: "Tips dan trik memasak",
    },
    { name: "Berita", slug: "berita", description: "Berita terbaru" },
    { name: "Promo", slug: "promo", description: "Info promo menarik" },
  ];

  console.log("Seeding blog categories...");

  for (const cat of blogCategoryData) {
    const existing = await db
      .select()
      .from(blogCategories)
      .where(eq(blogCategories.slug, cat.slug));

    if (existing.length === 0) {
      await db.insert(blogCategories).values(cat);
      console.log(`✓ Created blog category: ${cat.name}`);
    } else {
      console.log(`- Blog category already exists: ${cat.name}`);
    }
  }
}

/**
 * Seed blogs
 */
export async function seedBlogs() {
  const allBlogCategories = await db.select().from(blogCategories);
  const allUsers = await db.select().from(profiles);
  const categoryMap = new Map(allBlogCategories.map((c) => [c.slug, c.id]));
  const adminUser = allUsers.find((u) => u.role === "admin") || allUsers[0];

  if (!adminUser) {
    console.log("- No admin user found, skipping blog seeding");
    return;
  }

  const blogData = [
    {
      title: "5 Resep Masakan Rumahan yang Mudah dan Praktis",
      slug: "5-resep-masakan-rumahan-yang-mudah-dan-praktis",
      excerpt:
        "Temukan 5 resep masakan rumahan yang mudah dan praktis untuk keluarga Anda.",
      content: `## 5 Resep Masakan Rumahan yang Mudah dan Praktis

Masak di rumah tidak harus sulit. Berikut 5 resep masakan rumahan yang mudah dan praktis:

### 1. Nasi Goreng Spesial
Bahan-bahan:
- Nasi putih 2 piring
- Telur 2 butir
- Bawang putih 3 siung
- Kecap manis secukupnya
- Garam dan merica secukupnya

Cara membuat:
1. Tumis bawang putih hingga harum
2. Masukkan telur, orak-arik
3. Masukkan nasi, aduk rata
4. Tambahkan kecap, garam, dan merica
5. Aduk hingga matang dan sajikan

### 2. Ayam Goreng Crispy
Bahan-bahan:
- Ayam 500g
- Tepung terigu 200g
- Bumbu ayam siap pakai
- Minyak goreng secukupnya

Cara membuat:
1. Marinasi ayam dengan bumbu selama 30 menit
2. Lumuri ayam dengan tepung
3. Goreng hingga kecoklatan
4. Sajikan dengan nasi hangat

### 3. Capcay Sayur
Bahan-bahan:
- Sayur campur 500g
- Tahu 4 buah
- Saus tiram 2 sdm
- Bawang putih 3 siung

Cara membuat:
1. Tumis bawang putih hingga harum
2. Masukkan tahu, goreng sebentar
3. Masukkan sayur campur
4. Tambahkan saus tiram
5. Aduk hingga matang

### 4. Sop Ayam
Bahan-bahan:
- Ayam 500g
- Wortel 2 buah
- Kentang 2 buah
- Bawang putih 4 siung
- Daun bawang secukupnya

Cara membuat:
1. Rebus ayam hingga matang, ambil kaldunya
2. Tumis bawang putih hingga harum
3. Masukkan ayam dan kaldu
4. Masukkan wortel dan kentang
5. Masak hingga semua matang
6. Taburi daun bawang sebelum diangkat

### 5. Telur Dadar Padang
Bahan-bahan:
- Telur 4 butir
- Cabai merah 3 buah
- Bawang merah 5 siung
- Bawang putih 3 siung
- Garam secukupnya

Cara membuat:
1. Haluskan cabai, bawang merah, dan bawang putih
2. Campurkan dengan telur dan garam
3. Tuang ke wajan yang sudah dipanaskan
4. Goreng hingga matang kedua sisi
5. Sajikan dengan sambal

Selamat mencoba!`,
      categoryId: categoryMap.get("resep")!,
      authorId: adminUser.id,
      status: "published" as const,
      views: 0,
      publishedAt: new Date(),
      metaTitle:
        "5 Resep Masakan Rumahan yang Mudah dan Praktis | Pusat Sembako Situbondo",
      metaDescription:
        "Temukan 5 resep masakan rumahan yang mudah dan praktis untuk keluarga Anda.",
    },
    {
      title: "Tips Memilih Beras yang Berkualitas",
      slug: "tips-memilih-beras-yang-berkualitas",
      excerpt: "Panduan lengkap memilih beras yang berkualitas untuk keluarga.",
      content: `## Tips Memilih Beras yang Berkualitas

Memilih beras yang berkualitas sangat penting untuk menghasilkan nasi yang enak dan sehat. Berikut tipsnya:

### 1. Perhatikan Warna Beras
Beras yang berkualitas biasanya memiliki warna yang cerah dan bersih. Hindari beras yang terlalu putih pucat atau memiliki noda.

### 2. Cek Aroma
Beras berkualitas memiliki aroma yang segar dan wangi. Beras yang bau apek menunjukkan kualitas yang buruk.

### 3. Lihat Butiran Beras
Pilih beras dengan butiran yang utuh dan tidak pecah. Butiran yang utuh akan menghasilkan nasi yang lebih pulen.

### 4. Hindari Beras yang Terlalu Banyak Menir
Menir adalah butir beras yang pecah atau hancur. Beras dengan terlalu banyak menir akan menghasilkan nasi yang lembek.

### 5. Cek Tanggal Kemasan
Untuk beras kemasan, selalu cek tanggal kemasan dan tanggal kedaluwarsa. Pilih beras yang masih baru.

### 6. Perhatikan Jenis Beras
- **Beras Pandan Wangi**: Wangi dan pulen, cocok untuk nasi sehari-hari
- **Beras Rojolele**: Pulen dan gurih, cocok untuk acara spesial
- **Beras Setra Ramos**: Super pulen, kualitas premium
- **Beras IR 64**: Cukup pulen, harga terjangkau

### 7. Simpan dengan Benar
Simpan beras di tempat kering dan tertutup. Hindari tempat lembab yang dapat menyebabkan beras berjamur.

Semoga tips ini bermanfaat!`,
      categoryId: categoryMap.get("tips-masak")!,
      authorId: adminUser.id,
      status: "published" as const,
      views: 0,
      publishedAt: new Date(),
      metaTitle:
        "Tips Memilih Beras yang Berkualitas | Pusat Sembako Situbondo",
      metaDescription:
        "Panduan lengkap memilih beras yang berkualitas untuk keluarga.",
    },
  ];

  console.log("Seeding blogs...");

  for (const blog of blogData) {
    const existing = await db
      .select()
      .from(blogs)
      .where(eq(blogs.slug, blog.slug));

    if (existing.length === 0) {
      await db.insert(blogs).values(blog);
      console.log(`✓ Created blog: ${blog.title}`);
    } else {
      console.log(`- Blog already exists: ${blog.title}`);
    }
  }
}

/**
 * Run all seeds
 */
export async function seedAll() {
  console.log("Starting database seeding...\n");

  try {
    await seedAdminUser();
    console.log("");

    await seedCategories();
    console.log("");

    await seedProducts();
    console.log("");

    await seedDiscounts();
    console.log("");

    await seedBlogCategories();
    console.log("");

    await seedBlogs();
    console.log("");

    console.log("✅ Database seeding completed successfully!");
  } catch (error) {
    console.error("❌ Error during seeding:", error);
    throw error;
  }
}

// Run if called directly
if (require.main === module) {
  seedAll()
    .then(() => process.exit(0))
    .catch((error) => {
      console.error(error);
      process.exit(1);
    });
}
