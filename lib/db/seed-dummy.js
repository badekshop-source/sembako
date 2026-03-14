/**
 * Seed Dummy Data
 * Adds customers, orders, reviews, discounts, and blogs
 * so the admin dashboard looks populated
 */

const postgres = require("postgres");

const sql = postgres(process.env.DATABASE_URL, { connect_timeout: 15 });

// Existing admin ID
const ADMIN_ID = "516f1d09-b2bf-4aed-a5df-c2e03bc9a153";

async function seed() {
  console.log("🌱 Seeding dummy data...\n");

  // ── 1. CUSTOMERS ──────────────────────────────────────────────────
  console.log("👤 Creating customers...");
  const customerRows = await sql`
    INSERT INTO profiles (email, phone, name, role, is_email_verified) VALUES
      ('budi.santoso@gmail.com',   '081234567001', 'Budi Santoso',   'customer', true),
      ('siti.aminah@gmail.com',    '081234567002', 'Siti Aminah',    'customer', true),
      ('ahmad.hidayat@gmail.com',  '081234567003', 'Ahmad Hidayat',  'customer', true),
      ('dewi.lestari@gmail.com',   '081234567004', 'Dewi Lestari',   'customer', true),
      ('hasan.basri@gmail.com',    '081234567005', 'Hasan Basri',    'customer', true),
      ('rina.wati@gmail.com',      '081234567006', 'Rina Wati',      'customer', true),
      ('agus.prasetyo@gmail.com',  '081234567007', 'Agus Prasetyo',  'customer', true),
      ('maya.sari@gmail.com',      '081234567008', 'Maya Sari',      'customer', true),
      ('bambang.eko@gmail.com',    '081234567009', 'Bambang Eko',    'customer', true),
      ('fitri.handayani@gmail.com','081234567010', 'Fitri Handayani', 'customer', true)
    ON CONFLICT (email) DO NOTHING
    RETURNING id, name
  `;
  const customers = customerRows.length > 0 ? customerRows : await sql`
    SELECT id, name FROM profiles WHERE role = 'customer' LIMIT 10
  `;
  console.log(`  ✅ ${customers.length} customers ready`);

  // ── 2. ADDRESSES ──────────────────────────────────────────────────
  console.log("📍 Creating addresses...");
  for (const c of customers) {
    await sql`
      INSERT INTO addresses (user_id, label, recipient_name, phone, address, province, city, district, postal_code, is_default)
      VALUES (${c.id}, 'Rumah', ${c.name}, '081234567000',
        ${"Jl. Merdeka No. " + Math.floor(Math.random() * 200 + 1)},
        'Jawa Timur', 'Situbondo',
        ${["Panji", "Panarukan", "Situbondo Kota", "Asembagus", "Mangaran"][Math.floor(Math.random() * 5)]},
        '68312', true)
      ON CONFLICT DO NOTHING
    `;
  }
  console.log("  ✅ Addresses created");

  // ── 3. PRODUCTS (get all) ─────────────────────────────────────────
  const productList = await sql`SELECT id, name, price FROM products WHERE is_active = true`;
  console.log(`  📦 ${productList.length} active products found`);

  // ── 4. ORDERS ─────────────────────────────────────────────────────
  console.log("🛒 Creating orders...");
  const statuses = ["pending", "paid", "processing", "shipped", "delivered", "delivered", "delivered"];
  const payStatuses = { pending: "pending", paid: "paid", processing: "paid", shipped: "paid", delivered: "paid" };
  const methods = ["transfer_bank", "cod", "ewallet"];
  const now = new Date();

  for (let i = 0; i < 25; i++) {
    const customer = customers[i % customers.length];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const payStatus = payStatuses[status] || "pending";
    const method = methods[Math.floor(Math.random() * methods.length)];
    const daysAgo = Math.floor(Math.random() * 30);
    const orderDate = new Date(now.getTime() - daysAgo * 86400000);
    const orderNum = `ORD-${String(orderDate.getFullYear()).slice(2)}${String(orderDate.getMonth() + 1).padStart(2, "0")}${String(i + 1).padStart(4, "0")}`;

    // Pick 1-4 random products
    const numItems = Math.floor(Math.random() * 3) + 1;
    const shuffled = [...productList].sort(() => 0.5 - Math.random());
    const items = shuffled.slice(0, numItems);
    let subtotal = 0;
    const orderItems = items.map((p) => {
      const qty = Math.floor(Math.random() * 3) + 1;
      const totalPrice = p.price * qty;
      subtotal += totalPrice;
      return { productId: p.id, productName: p.name, price: p.price, quantity: qty, totalPrice };
    });
    const deliveryCost = subtotal >= 150000 ? 0 : 10000;
    const total = subtotal + deliveryCost;
    const deliveryType = Math.random() > 0.3 ? "delivery" : "pickup";

    const [order] = await sql`
      INSERT INTO orders (order_number, user_id, customer_name, customer_email, customer_phone,
        delivery_address, delivery_type, delivery_cost, subtotal, discount, total,
        status, payment_method, payment_status, created_at, updated_at)
      VALUES (${orderNum}, ${customer.id}, ${customer.name}, ${customer.name.toLowerCase().replace(/ /g, ".") + "@gmail.com"},
        '081234567000',
        ${"Jl. Merdeka No. " + Math.floor(Math.random() * 200 + 1) + ", Situbondo"},
        ${deliveryType}, ${deliveryCost}, ${subtotal}, ${0}, ${total},
        ${status}, ${method}, ${payStatus}, ${orderDate}, ${orderDate})
      ON CONFLICT (order_number) DO NOTHING
      RETURNING id
    `;

    if (order) {
      for (const item of orderItems) {
        await sql`
          INSERT INTO order_items (order_id, product_id, product_name, price, quantity, total_price)
          VALUES (${order.id}, ${item.productId}, ${item.productName}, ${item.price}, ${item.quantity}, ${item.totalPrice})
        `;
      }
    }
  }
  console.log("  ✅ 25 orders created with items");

  // ── 5. REVIEWS ────────────────────────────────────────────────────
  console.log("⭐ Creating reviews...");
  const reviewData = [
    { rating: 5, comment: "Berasnya sangat bagus, pulen dan wangi. Akan pesan lagi!" },
    { rating: 5, comment: "Kualitas produk sangat baik, pengiriman cepat." },
    { rating: 4, comment: "Minyak gorengnya jernih dan awet. Pengiriman cepat." },
    { rating: 4, comment: "Bagus, harga terjangkau dan kualitas oke." },
    { rating: 5, comment: "Gula manis dan kualitas baik. Sangat recommended!" },
    { rating: 3, comment: "Produknya lumayan, tapi packaging bisa lebih rapi." },
    { rating: 5, comment: "Telur segar, tidak ada yang pecah. Puas sekali!" },
    { rating: 4, comment: "Bumbu dapurnya lengkap dan fresh. Suka belanja di sini." },
    { rating: 5, comment: "Harga paling murah dibanding toko lain. Mantap!" },
    { rating: 4, comment: "Susu UHT-nya fresh, anak-anak suka. Terima kasih!" },
    { rating: 3, comment: "Pengiriman agak lama tapi produknya bagus." },
    { rating: 5, comment: "Selalu puas belanja di sini. Kualitas dan harga terbaik!" },
    { rating: 4, comment: "Kopi dan teh-nya enak. Akan beli lagi." },
    { rating: 5, comment: "Snack-nya lengkap, anak-anak senang. Recommended!" },
    { rating: 4, comment: "Gratis ongkir-nya mantap! Hemat banyak." },
  ];

  for (let i = 0; i < reviewData.length; i++) {
    const customer = customers[i % customers.length];
    const product = productList[i % productList.length];
    const r = reviewData[i];
    const daysAgo = Math.floor(Math.random() * 30);
    await sql`
      INSERT INTO reviews (product_id, user_id, rating, comment, is_verified, is_visible, created_at)
      VALUES (${product.id}, ${customer.id}, ${r.rating}, ${r.comment}, true, true,
        ${new Date(now.getTime() - daysAgo * 86400000)})
    `;
  }
  console.log("  ✅ 15 reviews created");

  // ── 6. DISCOUNTS ──────────────────────────────────────────────────
  console.log("🏷️  Creating discounts...");
  const futureDate = new Date(now.getTime() + 30 * 86400000);
  const pastDate = new Date(now.getTime() - 30 * 86400000);
  await sql`
    INSERT INTO discounts (code, type, value, min_order_amount, max_discount_amount, usage_limit, used_count, valid_from, valid_to, is_active, description) VALUES
      ('WELCOME10',  'percentage', 10, 100000,  50000,  100, 23, ${pastDate}, ${futureDate}, true, 'Diskon 10% untuk pelanggan baru'),
      ('HEMAT20',    'percentage', 20, 200000, 100000,   50, 12, ${pastDate}, ${futureDate}, true, 'Diskon 20% untuk belanja minimal Rp200rb'),
      ('GRATIS15K',  'fixed',  15000,  150000,   NULL,  200, 45, ${pastDate}, ${futureDate}, true, 'Potongan Rp15.000 untuk belanja Rp150rb+'),
      ('MEMBER5',    'percentage',  5,   50000,  25000, NULL,  0, ${pastDate}, ${futureDate}, true, 'Diskon khusus member 5%'),
      ('LEBARAN50',  'percentage', 50, 500000, 250000,   30,  30, ${pastDate}, ${new Date(now.getTime() - 5 * 86400000)}, false, 'Promo Lebaran sudah berakhir')
    ON CONFLICT (code) DO NOTHING
  `;
  console.log("  ✅ 5 discounts created");

  // ── 7. BLOG POSTS ────────────────────────────────────────────────
  console.log("📝 Creating blog posts...");
  const blogCats = await sql`SELECT id FROM blog_categories LIMIT 4`;
  const blogPosts = [
    {
      title: "5 Resep Masakan Rumahan yang Mudah dan Praktis",
      slug: "5-resep-masakan-rumahan-mudah-praktis",
      excerpt: "Kumpulan resep masakan rumahan yang bisa Anda coba di rumah dengan bahan-bahan yang mudah didapat.",
      content: "Memasak di rumah tidak harus sulit. Berikut 5 resep masakan sederhana yang bisa dicoba siapa saja...\n\n1. **Nasi Goreng Spesial** - Bahan: nasi, telur, kecap manis, bawang putih, cabai.\n\n2. **Sayur Asem Segar** - Bahan: jagung manis, kacang panjang, labu siam, asam jawa.\n\n3. **Ayam Goreng Kremes** - Bahan: ayam, bumbu kuning, tepung beras.\n\n4. **Tumis Kangkung** - Bahan: kangkung, bawang putih, cabai, terasi.\n\n5. **Sup Telur** - Bahan: telur, wortel, tomat, bawang goreng.",
      status: "published",
      views: 1234,
    },
    {
      title: "Tips Memilih Beras yang Berkualitas",
      slug: "tips-memilih-beras-berkualitas",
      excerpt: "Panduan lengkap memilih beras terbaik untuk keluarga Anda.",
      content: "Beras adalah makanan pokok yang dikonsumsi setiap hari. Berikut tips memilih beras berkualitas:\n\n- **Warna**: Beras berkualitas berwarna putih bersih, tidak kusam.\n- **Aroma**: Beras bagus memiliki aroma khas yang segar.\n- **Tekstur**: Butiran utuh, tidak banyak yang patah.\n- **Kemasan**: Pilih yang tertutup rapat dan ada label SNI.",
      status: "published",
      views: 856,
    },
    {
      title: "Promo Spesial Bulan Ini: Diskon Hingga 20%",
      slug: "promo-spesial-bulan-ini",
      excerpt: "Nikmati diskon besar-besaran untuk berbagai produk sembako pilihan selama bulan ini.",
      content: "Kabar gembira untuk pelanggan setia! Bulan ini kami mengadakan promo besar-besaran:\n\n- Beras Premium diskon 15%\n- Minyak Goreng beli 2 gratis 1\n- Gula Pasir diskon Rp5.000/kg\n\nPromo berlaku selama bulan ini atau selama persediaan masih ada. Jangan sampai ketinggalan!",
      status: "published",
      views: 2341,
    },
    {
      title: "Cara Menyimpan Beras agar Tahan Lama",
      slug: "cara-menyimpan-beras-tahan-lama",
      excerpt: "Simpan beras dengan benar agar tetap segar dan tidak mudah berkutu.",
      content: "Menyimpan beras dengan benar sangat penting agar kualitasnya terjaga:\n\n1. Gunakan wadah tertutup rapat\n2. Simpan di tempat kering dan sejuk\n3. Tambahkan daun pandan untuk mengusir kutu\n4. Jangan campur beras lama dengan beras baru\n5. Hindari paparan sinar matahari langsung",
      status: "draft",
      views: 0,
    },
    {
      title: "Manfaat Minyak Goreng Kelapa untuk Kesehatan",
      slug: "manfaat-minyak-goreng-kelapa",
      excerpt: "Ketahui berbagai manfaat minyak kelapa untuk masakan dan kesehatan Anda.",
      content: "Minyak kelapa memiliki banyak manfaat kesehatan yang sering diabaikan. Berbeda dengan minyak sawit, minyak kelapa mengandung asam laurat yang baik untuk imunitas tubuh...",
      status: "published",
      views: 567,
    },
  ];

  for (let i = 0; i < blogPosts.length; i++) {
    const bp = blogPosts[i];
    const catId = blogCats[i % blogCats.length]?.id || null;
    const daysAgo = (blogPosts.length - i) * 5;
    const createdAt = new Date(now.getTime() - daysAgo * 86400000);
    await sql`
      INSERT INTO blogs (title, slug, excerpt, content, category_id, author_id, status, views, published_at, created_at, updated_at)
      VALUES (${bp.title}, ${bp.slug}, ${bp.excerpt}, ${bp.content}, ${catId}, ${ADMIN_ID},
        ${bp.status}, ${bp.views},
        ${bp.status === "published" ? createdAt : null},
        ${createdAt}, ${createdAt})
      ON CONFLICT (slug) DO NOTHING
    `;
  }
  console.log("  ✅ 5 blog posts created");

  // ── 8. NOTIFICATIONS ──────────────────────────────────────────────
  console.log("🔔 Creating notifications...");
  await sql`
    INSERT INTO notifications (user_id, type, title, message, is_read, created_at) VALUES
      (${ADMIN_ID}, 'order_created', 'Pesanan Baru', 'Pesanan ORD-2603001 masuk dari Budi Santoso', false, ${new Date(now.getTime() - 1 * 3600000)}),
      (${ADMIN_ID}, 'order_paid', 'Pembayaran Diterima', 'Pesanan ORD-2603002 sudah dibayar oleh Siti Aminah', false, ${new Date(now.getTime() - 3 * 3600000)}),
      (${ADMIN_ID}, 'low_stock', 'Stok Rendah', 'Beras Premium 5kg tersisa 3 unit', false, ${new Date(now.getTime() - 6 * 3600000)}),
      (${ADMIN_ID}, 'order_delivered', 'Pesanan Diterima', 'Pesanan ORD-2603003 sudah diterima oleh Ahmad Hidayat', true, ${new Date(now.getTime() - 24 * 3600000)}),
      (${ADMIN_ID}, 'order_cancelled', 'Pesanan Dibatalkan', 'Pesanan ORD-2603004 dibatalkan oleh Dewi Lestari', true, ${new Date(now.getTime() - 48 * 3600000)})
  `;
  console.log("  ✅ 5 notifications created");

  console.log("\n✅ Semua dummy data berhasil dibuat!");
  console.log("   - 10 pelanggan");
  console.log("   - 25 pesanan dengan item");
  console.log("   - 15 review produk");
  console.log("   - 5 kode diskon");
  console.log("   - 5 artikel blog");
  console.log("   - 5 notifikasi admin");

  await sql.end();
}

seed().catch((e) => {
  console.error("❌ Seed error:", e.message);
  sql.end();
  process.exit(1);
});
