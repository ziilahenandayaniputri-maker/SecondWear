// SecondWear SPA Engine & State Manager

// i18n English Fallback Dictionary
const LOCAL_EN = {
  "logo": { "tagline": "Boutique" },
  "nav": {
    "home": "Home",
    "shop": "Shop",
    "inspiration": "Style Inspiration",
    "sell": "Sell Item",
    "history": "History",
    "admin": "Admin",
    "tooltip_wish": "Wishlist",
    "tooltip_cart": "Shopping Cart",
    "tooltip_theme": "Switch Theme",
    "tooltip_lang": "Switch Language"
  },
  "home": {
    "hero_tag": "Modern Vintage Boutique",
    "hero_title": "Vintage Never Goes<br>Out of Style",
    "hero_sub": "Find the best curated preloved, thrift, and local brand fashion at student-friendly prices.",
    "hero_cta": "Explore Collection",
    "cat_title": "Browse by Category",
    "cat_sub": "Curated style choices to complete your daily outfit",
    "cat_btn": "View All",
    "cat_count": "Items Available",
    "popular_title": "Popular Products",
    "popular_sub": "Most wanted thrift collections this week",
    "budget_title": "Budget Finds",
    "budget_sub": "Find cool garments under Rp50,000 only!",
    "test_title": "What They Say",
    "test_sub": "Real feedback from loyal SecondWear buyers"
  },
  "shop": {
    "filter_title": "Filters",
    "cat_title": "Categories",
    "price_title": "Price Range",
    "size_title": "Size",
    "condition_title": "Condition",
    "brand_title": "Brand & Labels",
    "reset_btn": "Reset Filters",
    "search_placeholder": "Search your dream thrift clothing...",
    "sort_label": "Sort by:",
    "sort_newest": "Newest",
    "sort_lowest": "Price: Lowest",
    "sort_highest": "Price: Highest",
    "sort_popular": "Most Popular",
    "empty_title": "No Products Found",
    "empty_sub": "Please modify your search filters.",
    "cond_10": "10/10 (Like New)",
    "cond_9": "9/10 (Very Good)",
    "cond_8": "8/10 (Good)",
    "cond_7": "7/10 (Gently Used)"
  },
  "detail": {
    "crumb_home": "Home",
    "crumb_shop": "Shop",
    "rating_text": "reviews",
    "attr_size": "Size",
    "attr_cond": "Condition",
    "attr_origin": "Item Origin",
    "stock": "Available stock:",
    "stock_out": "OUT OF STOCK",
    "btn_add_cart": "Add to Cart",
    "btn_buy_now": "Buy Now",
    "rec_title": "Recommended Picks"
  },
  "style": {
    "title": "Style Moodboard",
    "sub": "Find the best vintage style inspirations and shop the look instantly!",
    "shop_look": "Shop The Look",
    "btn_buy_outfit": "Buy Outfit",
    "out_of_stock": "OUT OF STOCK"
  },
  "wish": {
    "title": "My Wishlist",
    "empty_title": "Your Wishlist is Empty",
    "empty_sub": "Save your favorite vintage garments while browsing the store.",
    "btn_browse": "Browse Store",
    "th_img": "Photo",
    "th_detail": "Item Details",
    "th_price": "Price",
    "th_action": "Action",
    "th_remove": "Remove",
    "btn_move_cart": "Move to Cart"
  },
  "cart": {
    "title": "Shopping Cart",
    "empty_title": "Your Cart is Empty",
    "empty_sub": "Add your dream vintage garments to the cart to place an order.",
    "btn_shop": "Shop Now",
    "th_item": "Item",
    "th_detail": "Details",
    "th_price": "Price",
    "th_qty": "Quantity",
    "th_remove": "Remove",
    "summary_title": "Shopping Summary",
    "voucher_placeholder": "Voucher Code (MHS10 / FREEONGKIR)",
    "voucher_btn": "Apply",
    "subtotal": "Subtotal",
    "discount": "Voucher Discount",
    "shipping": "Est. Shipping",
    "total": "Total Payment",
    "btn_checkout": "Proceed to Checkout"
  },
  "checkout": {
    "title": "Checkout Process",
    "summary_title": "Order Summary",
    "subtotal": "Subtotal",
    "discount": "Voucher Discount",
    "shipping": "Shipping Fee",
    "total": "Total Payment",
    "btn_submit": "Complete Order",
    "form_ship_title": "Shipping Information",
    "label_name": "Recipient Full Name",
    "placeholder_name": "e.g., Zila Ramadhani",
    "label_phone": "Phone Number / WhatsApp",
    "placeholder_phone": "e.g., 081234567890",
    "label_address": "Full Shipping Address",
    "placeholder_address": "Street name, House number, District, City, Postal Code",
    "payment_title": "Payment Method",
    "pay_bca_title": "BCA Bank Transfer",
    "pay_bca_desc": "Automated confirmation. Account details will be shown after checkout.",
    "pay_dana_title": "E-Wallet DANA",
    "pay_dana_desc": "Pay instantly via DANA.",
    "pay_gopay_title": "E-Wallet GoPay",
    "pay_gopay_desc": "Pay instantly via GoPay.",
    "pay_cod_title": "Cash on Delivery (COD)",
    "pay_cod_desc": "Pay in cash upon delivery."
  },
  "inv": {
    "title": "Invoice Details",
    "logo_sub": "Vintage boutique e-commerce",
    "th_product": "Product",
    "th_total": "Total Price",
    "label_order_id": "Order ID",
    "label_ship": "Shipping Address",
    "label_pay": "Payment Method",
    "label_subtotal": "Subtotal",
    "label_discount": "Voucher Discount:",
    "label_shipping": "Shipping Fee:",
    "label_total": "Total Payment:",
    "btn_print": "Print Receipt",
    "btn_pdf": "Download PDF",
    "btn_home": "Back to Home",
    "status_unpaid": "Status: Awaiting Payment"
  },
  "history": {
    "title": "Transaction History",
    "empty_title": "No Transaction History Yet",
    "empty_sub": "Start shopping for aesthetic preloved fashion at SecondWear!",
    "btn_shop": "Visit Shop",
    "label_order_id": "ORDER ID",
    "label_date": "TRANSACTION DATE",
    "label_total": "TOTAL PAYMENT",
    "btn_invoice": "Invoice",
    "stage_pending": "Pending",
    "stage_processed": "Processed",
    "stage_shipped": "Shipped",
    "stage_completed": "Completed"
  },
  "seller": {
    "title": "Start Selling Clothes",
    "sub": "Help protect the planet by extending the life of your old garments. Upload your thrift/vintage items!",
    "upload_title": "Select Clothing Photos",
    "upload_sub": "Supports PNG, JPG. Maximum 4 product photos.",
    "upload_empty": "No photos selected yet",
    "label_name": "Garment Name / Product Title",
    "placeholder_name": "e.g., Vintage Knit Pattern Sweater Beige",
    "label_price": "Selling Price (Rupiah)",
    "placeholder_price": "e.g., 120000",
    "label_cat": "Category",
    "opt_cat_select": "Select Category",
    "label_size": "Size",
    "placeholder_size": "e.g., M / L / 30 / XL",
    "label_cond": "Garment Condition",
    "opt_cond_select": "Select Condition",
    "label_origin": "Label Origin",
    "label_desc": "Description & Flaw Details",
    "placeholder_desc": "Write material details, length x chest width, and flaw details if there are stains or tears...",
    "btn_submit": "Submit Sale for Admin Approval"
  },
  "admin": {
    "title": "Admin Dashboard",
    "sub": "Manage product database, order statuses, and verify sellers in real-time",
    "btn_add": "+ Add Product",
    "tab_stats": "Stats & Charts",
    "tab_products": "Product List",
    "tab_orders": "Manage Orders",
    "tab_approvals": "Seller Approvals",
    "stat_live": "Total Live Products",
    "stat_tx": "Total Transactions",
    "stat_rev": "Total Revenue",
    "stat_users": "Total Registered Members",
    "trend_products": "+8% from last month",
    "trend_orders": "+12% from last month",
    "trend_revenue": "+30% from last month",
    "trend_users": "+2% from last month",
    "chart_title": "Garment Stock Count per Category Chart",
    "info_title": "Quick Store Info",
    "info_target": "Monthly Target:",
    "info_conversion": "Cart Conversion Ratio:",
    "info_fulfillment": "Order Process Time:",
    "info_satisfaction": "Buyer Satisfaction:",
    "th_id": "ID",
    "th_name": "Garment Name",
    "th_cat": "Category",
    "th_price": "Price",
    "th_size": "Size",
    "th_stock": "Stock",
    "th_status": "Status",
    "th_action": "Actions",
    "th_date": "Date",
    "th_buyer": "Buyer",
    "th_items": "Items",
    "th_total": "Total",
    "th_status_order": "Order Status",
    "th_invoice": "Invoice",
    "th_cond": "Condition",
    "th_action_review": "Review Action",
    "empty_approvals": "No new product submissions from sellers to review.",
    "modal_title_add": "Add New Product",
    "modal_title_edit": "Edit Product - SecondWear",
    "modal_label_name": "Garment Name",
    "modal_label_price": "Selling Price",
    "modal_label_cat": "Category",
    "modal_label_size": "Size",
    "modal_label_stock": "Stock Quantity",
    "modal_label_cond": "Garment Condition",
    "modal_label_origin": "Label Origin",
    "modal_label_badge": "Promo Badge (Optional)",
    "modal_opt_no_badge": "No badge",
    "modal_label_desc": "Full Description",
    "modal_btn_cancel": "Cancel",
    "modal_btn_save": "Save Changes"
  },
  "common": {
    "bestseller": "Bestseller",
    "new": "New",
    "hot": "Hot",
    "rare": "Rare",
    "none": "",
    "low_stock": "Low Stock",
    "low_stock_fire": "Low Stock 🔥",
    "budget": "Budget Friendly",
    "vintage": "Vintage",
    "preloved": "Preloved",
    "brand_lokal": "Local Brand",
    "no_brand": "No Brand",
    "items": "items",
    "gratis": "FREE"
  },
  "vibe": {
    "streetwear": "Streetwear",
    "vintage": "Vintage",
    "luxury": "Luxury",
    "minimal": "Minimalist",
    "casual": "Casual"
  },
  "rarity": {
    "common": "Common",
    "rare": "Rare",
    "limited": "Limited Edition"
  }
};

// i18n Indonesian Fallback Dictionary
const LOCAL_ID = {
  "logo": { "tagline": "Butik" },
  "nav": {
    "home": "Home",
    "shop": "Shop",
    "inspiration": "Style Inspiration",
    "sell": "Jual Barang",
    "history": "Riwayat",
    "admin": "Admin",
    "tooltip_wish": "Wishlist",
    "tooltip_cart": "Keranjang Belanja",
    "tooltip_theme": "Ganti Tema",
    "tooltip_lang": "Ganti Bahasa"
  },
  "home": {
    "hero_tag": "Butik Vintage Modern",
    "hero_title": "Vintage Never Goes<br>Out of Style",
    "hero_sub": "Temukan fashion preloved, thrift, dan local brand kurasi terbaik dengan harga mahasiswa.",
    "hero_cta": "Jelajahi Koleksi",
    "cat_title": "Cari Berdasarkan Kategori",
    "cat_sub": "Pilihan style terkurasi untuk melengkapi outfit harianmu",
    "cat_btn": "Lihat Semua",
    "cat_count": "Barang Tersedia",
    "popular_title": "Produk Populer",
    "popular_sub": "Koleksi thrift paling banyak diminati minggu ini",
    "budget_title": "Budget Finds",
    "budget_sub": "Temukan pakaian keren di bawah Rp50.000 saja!",
    "test_title": "Apa Kata Mereka?",
    "test_sub": "Testimoni nyata dari pembeli setia SecondWear"
  },
  "shop": {
    "filter_title": "Filter",
    "cat_title": "Kategori",
    "price_title": "Rentang Harga",
    "size_title": "Ukuran",
    "condition_title": "Kondisi",
    "brand_title": "Brand & Label",
    "reset_btn": "Reset Filter",
    "search_placeholder": "Cari pakaian thrift impianmu...",
    "sort_label": "Urutkan:",
    "sort_newest": "Terbaru",
    "sort_lowest": "Harga: Termurah",
    "sort_highest": "Harga: Termahal",
    "sort_popular": "Terpopuler",
    "empty_title": "Tidak Ada Produk Ditemukan",
    "empty_sub": "Silakan ubah filter pencarian Anda.",
    "cond_10": "10/10 (Seperti Baru)",
    "cond_9": "9/10 (Sangat Bagus)",
    "cond_8": "8/10 (Bagus)",
    "cond_7": "7/10 (Layak Pakai)"
  },
  "detail": {
    "crumb_home": "Home",
    "crumb_shop": "Shop",
    "rating_text": "ulasan",
    "attr_size": "Ukuran",
    "attr_cond": "Kondisi",
    "attr_origin": "Asal Item",
    "stock": "Stok tersedia:",
    "stock_out": "HABIS (Out of Stock)",
    "btn_add_cart": "Tambah ke Keranjang",
    "btn_buy_now": "Beli Sekarang",
    "rec_title": "Rekomendasi Pilihan"
  },
  "style": {
    "title": "Style Moodboard",
    "sub": "Temukan inspirasi style vintage terbaik dan dapatkan langsung tampilannya!",
    "shop_look": "Dapatkan Tampilan Ini",
    "btn_buy_outfit": "Beli Outfit",
    "out_of_stock": "HABIS"
  },
  "wish": {
    "title": "Wishlist Saya",
    "empty_title": "Wishlist Anda Kosong",
    "empty_sub": "Simpan pakaian vintage favorit Anda saat browsing toko.",
    "btn_browse": "Lihat Toko",
    "th_img": "Foto",
    "th_detail": "Detail Barang",
    "th_price": "Harga",
    "th_action": "Tindakan",
    "th_remove": "Hapus",
    "btn_move_cart": "Pindahkan ke Keranjang"
  },
  "cart": {
    "title": "Keranjang Belanja",
    "empty_title": "Keranjang Belanja Kosong",
    "empty_sub": "Masukkan pakaian vintage impian Anda ke keranjang untuk memesan.",
    "btn_shop": "Belanja Sekarang",
    "th_item": "Barang",
    "th_detail": "Detail",
    "th_price": "Harga",
    "th_qty": "Jumlah",
    "th_remove": "Hapus",
    "summary_title": "Ringkasan Belanja",
    "voucher_placeholder": "Kode Voucher (MHS10 / FREEONGKIR)",
    "voucher_btn": "Gunakan",
    "subtotal": "Subtotal",
    "discount": "Diskon Voucher",
    "shipping": "Estimasi Ongkir",
    "total": "Total Bayar",
    "btn_checkout": "Lanjut ke Checkout"
  },
  "checkout": {
    "title": "Proses Checkout",
    "summary_title": "Ringkasan Pesanan",
    "subtotal": "Subtotal",
    "discount": "Diskon Voucher",
    "shipping": "Ongkos Kirim",
    "total": "Total Pembayaran",
    "btn_submit": "Selesaikan Pemesanan",
    "form_ship_title": "Informasi Pengiriman",
    "label_name": "Nama Lengkap Penerima",
    "placeholder_name": "Contoh: Zila Ramadhani",
    "label_phone": "Nomor Telepon / WhatsApp",
    "placeholder_phone": "Contoh: 081234567890",
    "label_address": "Alamat Lengkap Pengiriman",
    "placeholder_address": "Nama jalan, Nomor rumah, RT/RW, Kecamatan, Kota, Kode Pos",
    "payment_title": "Metode Pembayaran",
    "pay_bca_title": "Transfer Bank BCA",
    "pay_bca_desc": "Konfirmasi otomatis. Detail rekening akan tertera setelah checkout.",
    "pay_dana_title": "E-Wallet DANA",
    "pay_dana_desc": "Bayar instan via DANA.",
    "pay_gopay_title": "E-Wallet GoPay",
    "pay_gopay_desc": "Bayar instan via GoPay.",
    "pay_cod_title": "Cash on Delivery (COD)",
    "pay_cod_desc": "Bayar tunai di tempat saat kurir mengantarkan paket."
  },
  "inv": {
    "title": "Detail Invoice",
    "logo_sub": "Butik vintage e-commerce",
    "th_product": "Produk",
    "th_total": "Total Harga",
    "label_order_id": "Nomor Pesanan",
    "label_ship": "Alamat Pengiriman",
    "label_pay": "Metode Pembayaran",
    "label_subtotal": "Subtotal",
    "label_discount": "Diskon Voucher:",
    "label_shipping": "Ongkos Kirim:",
    "label_total": "Total Bayar:",
    "btn_print": "Cetak Struk",
    "btn_pdf": "Unduh PDF",
    "btn_home": "Kembali ke Home",
    "status_unpaid": "Status: Menunggu Pembayaran"
  },
  "history": {
    "title": "Riwayat Transaksi",
    "empty_title": "Belum Ada Riwayat Transaksi",
    "empty_sub": "Mulai berbelanja fashion preloved aesthetic di SecondWear!",
    "btn_shop": "Kunjungi Shop",
    "label_order_id": "ID PESANAN",
    "label_date": "TANGGAL TRANSAKSI",
    "label_total": "TOTAL BAYAR",
    "btn_invoice": "Invoice",
    "stage_pending": "Menunggu",
    "stage_processed": "Diproses",
    "stage_shipped": "Dikirim",
    "stage_completed": "Selesai"
  },
  "seller": {
    "title": "Mulai Jual Pakaian",
    "sub": "Bantu jaga bumi dengan memperpanjang masa pakai pakaian lamamu. Unggah barang thrift/vintage barumu!",
    "upload_title": "Pilih Foto Pakaian",
    "upload_sub": "Mendukung PNG, JPG. Maksimal 4 file foto produk.",
    "upload_empty": "Belum ada foto terpilih",
    "label_name": "Nama Pakaian / Judul Produk",
    "placeholder_name": "Contoh: Vintage Knit Pattern Sweater Beige",
    "label_price": "Harga Jual (Rupiah)",
    "placeholder_price": "Contoh: 120000",
    "label_cat": "Kategori",
    "opt_cat_select": "Pilih Kategori",
    "label_size": "Ukuran (Size)",
    "placeholder_size": "Contoh: M / L / 30 / XL",
    "label_cond": "Kondisi Barang",
    "opt_cond_select": "Pilih Kondisi",
    "label_origin": "Asal Label",
    "label_desc": "Deskripsi & Detail Minus",
    "placeholder_desc": "Tuliskan detail serat bahan, ukuran panjang x lebar dada, dan detail kekurangan jika ada minus noda atau robek...",
    "btn_submit": "Ajukan Penjualan ke Admin"
  },
  "admin": {
    "title": "Admin Dashboard",
    "sub": "Kelola database produk, status pesanan, dan verifikasi seller secara real-time",
    "btn_add": "+ Tambah Produk",
    "tab_stats": "Statistik & Grafik",
    "tab_products": "Daftar Produk",
    "tab_orders": "Kelola Pesanan",
    "tab_approvals": "Persetujuan Seller",
    "stat_live": "Total Produk Live",
    "stat_tx": "Total Transaksi",
    "stat_rev": "Total Pendapatan",
    "stat_users": "Total Anggota Terdaftar",
    "trend_products": "+8% dari bulan lalu",
    "trend_orders": "+12% dari bulan lalu",
    "trend_revenue": "+30% dari bulan lalu",
    "trend_users": "+2% dari bulan lalu",
    "chart_title": "Grafik Jumlah Stok per Kategori",
    "info_title": "Informasi Cepat Toko",
    "info_target": "Target Bulanan:",
    "info_conversion": "Rasio Konversi Cart:",
    "info_fulfillment": "Waktu Proses Pesanan:",
    "info_satisfaction": "Kepuasan Pembeli:",
    "th_id": "ID",
    "th_name": "Nama Pakaian",
    "th_cat": "Kategori",
    "th_price": "Harga",
    "th_size": "Size",
    "th_stock": "Stok",
    "th_status": "Status",
    "th_action": "Aksi",
    "th_date": "Tanggal",
    "th_buyer": "Pembeli",
    "th_items": "Barang",
    "th_total": "Total",
    "th_status_order": "Status Pesanan",
    "th_invoice": "Invoice",
    "th_cond": "Kondisi",
    "th_action_review": "Aksi Review",
    "empty_approvals": "Tidak ada usulan produk baru dari seller yang perlu direview.",
    "modal_title_add": "Tambah Produk Baru",
    "modal_title_edit": "Edit Produk - SecondWear",
    "modal_label_name": "Nama Pakaian",
    "modal_label_price": "Harga Jual",
    "modal_label_cat": "Kategori",
    "modal_label_size": "Ukuran (Size)",
    "modal_label_stock": "Jumlah Stok",
    "modal_label_cond": "Kondisi Barang",
    "modal_label_origin": "Asal Label",
    "modal_label_badge": "Badge Promo (Opsional)",
    "modal_opt_no_badge": "Tidak ada badge",
    "modal_label_desc": "Deskripsi Lengkap",
    "modal_btn_cancel": "Batal",
    "modal_btn_save": "Simpan Perubahan"
  },
  "common": {
    "bestseller": "Terlaris",
    "new": "Baru",
    "hot": "Hot",
    "rare": "Rare",
    "none": "",
    "low_stock": "Stok Rendah",
    "low_stock_fire": "Stok Menipis 🔥",
    "budget": "Budget Friendly",
    "vintage": "Vintage",
    "preloved": "Preloved",
    "brand_lokal": "Brand Lokal",
    "no_brand": "No Brand",
    "items": "barang",
    "gratis": "GRATIS"
  },
  "vibe": {
    "streetwear": "Streetwear",
    "vintage": "Vintage",
    "luxury": "Mewah",
    "minimal": "Minimalis",
    "casual": "Kasual"
  },
  "rarity": {
    "common": "Biasa",
    "rare": "Langka",
    "limited": "Terbatas"
  }
};

// Core Application State
let state = {
  products: [],
  cart: [],
  wishlist: [],
  orders: [],
  currentUser: {
    name: "Zila Ramadhani",
    phone: "081234567890",
    address: "Jl. Melati No. 10, Bandung, Jawa Barat"
  },
  activePage: "home",
  selectedProductId: null,
  selectedOrderId: null,
  selectedStyleId: "old-money",
  theme: "light",
  lang: "id", // Default language code
  translations: null, // Holds active translations
  filters: {
    search: "",
    categories: [],
    minPrice: 0,
    maxPrice: 300000,
    sizes: [],
    conditions: [],
    labels: []
  },
  sort: "terbaru",
  voucherCode: "",
  voucherDiscount: 0,
  shippingFee: 15000
};

// Vouchers DB
const VOUCHERS = {
  "MHS10": { type: "percent", value: 10, code: "MHS10", desc: "Diskon Pelajar 10%" },
  "FREEONGKIR": { type: "shipping", value: 15000, code: "FREEONGKIR", desc: "Gratis Ongkir Seluruh Indonesia" },
  "THRIFTY": { type: "fixed", value: 20000, code: "THRIFTY", desc: "Potongan Rp20.000" }
};

// -------------------------------------------------------------
// Translation Engine
// -------------------------------------------------------------
function detectLanguage() {
  let lang = localStorage.getItem("secondwear_lang");
  if (!lang) {
    const browserLang = navigator.language || navigator.userLanguage;
    lang = browserLang && browserLang.startsWith("en") ? "en" : "id";
    localStorage.setItem("secondwear_lang", lang);
  }
  return lang;
}

async function loadTranslations(lang) {
  try {
    const response = await fetch(`locales/${lang}.json`);
    if (!response.ok) throw new Error("Translation file load error");
    state.translations = await response.json();
  } catch (err) {
    console.warn("Fetch locales failed (Direct file CORS block fallback). Using preloaded state.", err);
    state.translations = lang === "en" ? LOCAL_EN : LOCAL_ID;
  }
}

function handleImageError(img) {
  img.onerror = null;
  const name = img.getAttribute("data-name") || "Aesthetic Thrift Item";
  const category = img.getAttribute("data-category") || "accessories";
  const id = img.getAttribute("data-id") || "";
  const seed = id ? hashString(id) : 0;
  img.src = generateAestheticPlaceholder(name, category, seed);
}

function t(key, variables = {}) {
  if (!state.translations) return key;
  
  const parts = key.split(".");
  let current = state.translations;
  for (let part of parts) {
    if (current && current[part] !== undefined) {
      current = current[part];
    } else {
      current = null;
      break;
    }
  }
  
  if (typeof current !== "string") {
    // Fallback search in LOCAL_ID
    let fallback = LOCAL_ID;
    for (let part of parts) {
      if (fallback && fallback[part] !== undefined) {
        fallback = fallback[part];
      } else {
        fallback = null;
        break;
      }
    }
    if (typeof fallback === "string") current = fallback;
    else return key;
  }
  
  let translated = current;
  Object.keys(variables).forEach(vKey => {
    translated = translated.replace(new RegExp(`\\{${vKey}\\}`, "g"), variables[vKey]);
  });
  
  return translated;
}

function updateLanguageDOM() {
  // Translate elements text content
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    const translation = t(key);
    if (translation !== key) {
      if (key.includes("title") || key.includes("subtitle") || key.includes("desc") || key.includes("hero") || key.includes("tagline") || key.includes("sub")) {
        el.innerHTML = translation;
      } else {
        el.textContent = translation;
      }
    }
  });
  
  // Translate input placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    const translation = t(key);
    if (translation !== key) {
      el.setAttribute("placeholder", translation);
    }
  });

  // Switcher UI Highlights
  document.querySelectorAll(".lang-dropdown-item").forEach(btn => {
    btn.classList.remove("active");
    if (btn.dataset.lang === state.lang) {
      btn.classList.add("active");
    }
  });

  // Current language tag in navbar button
  const flagEl = document.getElementById("current-lang-flag");
  const nameEl = document.getElementById("current-lang-name");
  if (flagEl) {
    flagEl.textContent = state.lang === "id" ? "🇮🇩" : "🇺🇸";
  }
  if (nameEl) {
    nameEl.textContent = state.lang === "id" ? "Indonesia" : "English";
  }
  
  // Re-run renderer of currently active page to catch dynamic Javascript strings
  renderActivePageContent(state.activePage);
}

async function switchLanguage(langCode) {
  if (langCode === state.lang) return;
  
  document.body.classList.add("body-fade-out");
  
  setTimeout(async () => {
    state.lang = langCode;
    localStorage.setItem("secondwear_lang", langCode);
    
    await loadTranslations(langCode);
    updateLanguageDOM();
    
    document.body.classList.remove("body-fade-out");
    showToast(langCode === "id" ? "Bahasa diubah ke Indonesia" : "Language changed to English", "info");
  }, 150);
}

// -------------------------------------------------------------
// State Helpers & Storage Management
// -------------------------------------------------------------
function saveStateToStorage() {
  localStorage.setItem("secondwear_state", JSON.stringify({
    products: state.products,
    cart: state.cart,
    wishlist: state.wishlist,
    orders: state.orders,
    theme: state.theme,
    lang: state.lang
  }));
}

function loadStateFromStorage() {
  const saved = localStorage.getItem("secondwear_state");
  if (saved) {
    const parsed = JSON.parse(saved);
    state.products = (parsed.products || []).map((p, idx) => sanitizeProduct(p, idx + 1));
    state.cart = parsed.cart || [];
    state.wishlist = parsed.wishlist || [];
    state.orders = parsed.orders || [];
    state.theme = parsed.theme || "light";
    state.lang = parsed.lang || detectLanguage();
  } else {
    // Fresh launch, load default products
    state.products = [...INITIAL_PRODUCTS];
    state.orders = [
      {
        id: "SW-2026-0001",
        date: "2026-06-05 14:30",
        items: [
          { productId: "prod-001", quantity: 1, price: 150000, name: "Vintage Denim Jacket" },
          { productId: "prod-008", quantity: 1, price: 75000, name: "Retro Striped Shirt" }
        ],
        subtotal: 225000,
        discount: 0,
        shipping: 15000,
        total: 240000,
        paymentMethod: "DANA",
        shippingDetails: {
          name: "Zila Ramadhani",
          address: "Jl. Melati No. 10, Bandung, Jawa Barat",
          phone: "081234567890"
        },
        status: "Pending" // Pending, Processed, Shipped, Completed
      }
    ];
    state.lang = detectLanguage();
    saveStateToStorage();
  }
}


// -------------------------------------------------------------
// Toast & Loading Notifications
// -------------------------------------------------------------
function showToast(message, type = "success") {
  const container = document.getElementById("toast-container");
  if (!container) return;
  
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  let icon = "";
  if (type === "success") icon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>';
  else if (type === "error") icon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>';
  else icon = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>';
  
  toast.innerHTML = `${icon}<span>${message}</span>`;
  container.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = "toastEnter 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse forwards";
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function showLoading(duration = 600, callback = null) {
  const loader = document.getElementById("loading-overlay");
  if (!loader) {
    if (callback) callback();
    return;
  }
  loader.classList.remove("hidden");
  setTimeout(() => {
    loader.classList.add("hidden");
    if (callback) callback();
  }, duration);
}

// -------------------------------------------------------------
// SPA Router
// -------------------------------------------------------------
function navigateTo(pageId, extraParam = null) {
  showLoading(400, () => {
    // Hide all view pages
    document.querySelectorAll(".page-view").forEach(p => p.classList.remove("active"));
    
    // De-activate all navbar links
    document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
    
    // Set extra parameters based on navigation target
    if (pageId === "product-detail" && extraParam) {
      state.selectedProductId = extraParam;
    } else if (pageId === "invoice" && extraParam) {
      state.selectedOrderId = extraParam;
    } else if (pageId === "style-inspiration" && extraParam) {
      state.selectedStyleId = extraParam;
    } else if (pageId === "shop" && extraParam) {
      // Direct category filtering from homepage
      resetFilters();
      state.filters.categories = [extraParam];
      // Sync checkbox in DOM if it exists
      setTimeout(() => {
        const check = document.querySelector(`.filter-category-checkbox[value="${extraParam}"]`);
        if (check) check.checked = true;
      }, 50);
    }
    
    state.activePage = pageId;
    
    // Active navbar highlight
    const matchingNavLink = document.querySelector(`.nav-link[data-page="${pageId}"]`);
    if (matchingNavLink) matchingNavLink.classList.add("active");
    
    // Render target view
    const viewContainer = document.getElementById(`${pageId}-view`);
    if (viewContainer) {
      viewContainer.classList.add("active");
      renderActivePageContent(pageId);
    }
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: "instant" });
    
    // Update count badges
    updateNavBadges();
  });
}

function updateNavBadges() {
  const cartBadge = document.getElementById("cart-count");
  if (cartBadge) {
    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    cartBadge.textContent = totalItems;
    cartBadge.style.display = totalItems > 0 ? "flex" : "none";
  }
  
  const wishBadge = document.getElementById("wishlist-count");
  if (wishBadge) {
    const totalWish = state.wishlist.length;
    wishBadge.textContent = totalWish;
    wishBadge.style.display = totalWish > 0 ? "flex" : "none";
  }
}

// -------------------------------------------------------------
// Routing Sub-Renderers
// -------------------------------------------------------------
function renderActivePageContent(pageId) {
  switch (pageId) {
    case "home":
      renderHome();
      break;
    case "shop":
      renderShop();
      break;
    case "product-detail":
      renderProductDetail();
      break;
    case "style-inspiration":
      renderStyleInspiration();
      break;
    case "wishlist":
      renderWishlist();
      break;
    case "cart":
      renderCart();
      break;
    case "checkout":
      renderCheckout();
      break;
    case "invoice":
      renderInvoice();
      break;
    case "history":
      renderHistory();
      break;
    case "seller-upload":
      // Upload is mainly standard form, check and render if needed
      break;
    case "admin":
      renderAdminDashboard();
      break;
  }
}

// -------------------------------------------------------------
// 1. HOME VIEW RENDER
// -------------------------------------------------------------
function renderHome() {
  // Render Categories
  const categoryContainer = document.getElementById("home-category-grid");
  if (categoryContainer) {
    categoryContainer.innerHTML = CATEGORIES.map(cat => {
      // Calculate count dynamically from products list
      const actualCount = state.products.filter(p => p.category === cat.id && p.stock > 0).length;
      const catTranslatedName = t('category.' + cat.id.replace('-', '_'));
      return `
        <div class="category-card" onclick="navigateTo('shop', '${cat.id}')">
          <img src="${cat.cover}" alt="${catTranslatedName}" loading="lazy">
          <div class="category-card-overlay">
            <h3 class="serif-title category-card-title">${catTranslatedName}</h3>
            <span class="category-card-count">${actualCount} ${t('home.cat_count')}</span>
          </div>
        </div>
      `;
    }).join("");
  }
  
  // Render Bestsellers / Popular Grid (Take up to 4 bestsellers)
  const popularContainer = document.getElementById("home-popular-grid");
  if (popularContainer) {
    const popularItems = state.products
      .filter(p => p.stock > 0 && (p.badge === "Bestseller" || p.badge === "New"))
      .slice(0, 4);
    popularContainer.innerHTML = renderProductGridCards(popularItems);
  }
  
  // Render Budget Finds (< Rp50.000)
  const budgetContainer = document.getElementById("home-budget-grid");
  if (budgetContainer) {
    const budgetItems = state.products
      .filter(p => p.price <= 50000 && p.stock > 0)
      .slice(0, 4);
    budgetContainer.innerHTML = renderProductGridCards(budgetItems);
  }
  
  // Render Testimonials
  const testContainer = document.getElementById("home-testimonial-grid");
  if (testContainer) {
    testContainer.innerHTML = TESTIMONIALS.map(t => {
      const starsHtml = Array(t.stars).fill('<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" style="display:inline;"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"/></svg>').join("");
      return `
        <div class="testimonial-card">
          <div class="testimonial-stars">${starsHtml}</div>
          <p class="testimonial-quote">"${t.quote}"</p>
          <div class="testimonial-user">
            <img class="testimonial-avatar" src="${t.avatar}" alt="${t.name}">
            <div>
              <h4 class="testimonial-username">${t.name}</h4>
              <span class="testimonial-userrole">${t.role}</span>
            </div>
          </div>
        </div>
      `;
    }).join("");
  }
}

// -------------------------------------------------------------
// 2. SHOP VIEW RENDER & FILTERING SYSTEM
// -------------------------------------------------------------
function resetFilters() {
  state.filters = {
    search: "",
    categories: [],
    minPrice: 0,
    maxPrice: 300000,
    sizes: [],
    conditions: [],
    labels: []
  };
  state.sort = "terbaru";
  state.voucherCode = "";
  state.voucherDiscount = 0;
  
  // Reset filter controls in UI
  document.querySelectorAll('.filter-category-checkbox').forEach(c => c.checked = false);
  document.querySelectorAll('.filter-condition-checkbox').forEach(c => c.checked = false);
  document.querySelectorAll('.filter-label-checkbox').forEach(c => c.checked = false);
  document.querySelectorAll('.size-chip').forEach(c => c.classList.remove('active'));
  
  const minPriceInput = document.getElementById("price-min");
  const maxPriceInput = document.getElementById("price-max");
  if (minPriceInput) minPriceInput.value = 0;
  if (maxPriceInput) maxPriceInput.value = 300000;
  
  const searchInput = document.getElementById("shop-search");
  if (searchInput) searchInput.value = "";
  
  const sortSelect = document.getElementById("shop-sort");
  if (sortSelect) sortSelect.value = "terbaru";
}

function renderShop() {
  const shopGrid = document.getElementById("shop-grid");
  if (!shopGrid) return;
  
  // Apply filtering logic
  let filtered = state.products.filter(p => {
    // 1. Live status checks (only show approved products in public shop)
    if (p.approved === false) return false;
    
    // 2. Search Text
    if (state.filters.search) {
      const q = state.filters.search.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q)) return false;
    }
    
    // 3. Category
    if (state.filters.categories.length > 0) {
      if (!state.filters.categories.includes(p.category)) return false;
    }
    
    // 4. Price range
    if (p.price < state.filters.minPrice || p.price > state.filters.maxPrice) return false;
    
    // 5. Size
    if (state.filters.sizes.length > 0) {
      const getStandardSize = (sizeStr) => {
        const s = (sizeStr || "").trim();
        if (!isNaN(s) && s !== "") {
          const num = parseInt(s, 10);
          if (num < 30) return "S";
          if (num <= 32) return "M";
          if (num <= 35) return "L";
          return "XL";
        }
        const lower = s.toLowerCase();
        if (lower === "s" || lower === "m" || lower === "l" || lower === "xl") {
          return s.toUpperCase();
        }
        return "All Size";
      };
      
      const normalizedProductSize = getStandardSize(p.size);
      if (!state.filters.sizes.includes(normalizedProductSize)) return false;
    }
    
    // 6. Condition
    if (state.filters.conditions.length > 0) {
      // Condition might be "9/10", extract the base rating e.g., 9
      const ratingVal = parseFloat(p.condition.split("/")[0]);
      let match = false;
      state.filters.conditions.forEach(cond => {
        if (cond === "10" && ratingVal === 10) match = true;
        if (cond === "9" && ratingVal >= 9 && ratingVal < 10) match = true;
        if (cond === "8" && ratingVal >= 8 && ratingVal < 9) match = true;
        if (cond === "7" && ratingVal >= 7 && ratingVal < 8) match = true;
      });
      if (!match) return false;
    }
    
    // 7. Label
    if (state.filters.labels.length > 0) {
      if (!state.filters.labels.includes(p.label)) return false;
    }
    
    return true;
  });
  
  // Apply Sorting Logic
  if (state.sort === "terbaru") {
    // Simulating newest using product id sequence (descending)
    filtered.sort((a, b) => b.id.localeCompare(a.id));
  } else if (state.sort === "termurah") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (state.sort === "termahal") {
    filtered.sort((a, b) => b.price - a.price);
  } else if (state.sort === "terpopuler") {
    // Bestseller first
    filtered.sort((a, b) => {
      const rankA = a.badge === "Bestseller" ? 2 : (a.badge === "New" ? 1 : 0);
      const rankB = b.badge === "Bestseller" ? 2 : (b.badge === "New" ? 1 : 0);
      return rankB - rankA;
    });
  }
  
  shopGrid.classList.remove("grid-update-animate");
  void shopGrid.offsetWidth; // Force reflow
  shopGrid.classList.add("grid-update-animate");

  if (filtered.length === 0) {
    shopGrid.innerHTML = `
      <div class="empty-shop-state">
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="margin: 0 auto 16px;"><circle cx="12" cy="12" r="10"></circle><path d="M8 12h8"></path></svg>
        <h3 class="serif-title" style="font-size: 1.5rem; margin-bottom: 8px;">${t('shop.empty_title')}</h3>
        <p style="font-size: 0.875rem;">${t('shop.empty_sub')}</p>
        <button class="btn btn-secondary" onclick="resetFilters(); renderShop();" style="margin-top: 16px; padding: 8px 16px;">${t('shop.reset_btn')}</button>
      </div>
    `;
  } else {
    shopGrid.innerHTML = renderProductGridCards(filtered);
  }
}

// Helper: Common Grid Card Renderer
function renderProductGridCards(itemsList) {
  return itemsList.map(p => {
    // 5. IMAGE VALIDATION RULE
    const fallbackImage = getRealisticFallbackImage(p.brand, p.category, p.name, p.id);
    if (!p.image || p.image.trim() === "" || p.image.startsWith("data:image/svg+xml")) {
      p.image = fallbackImage;
    }
    
    // 1. IMAGE RENDERING DEBUG REQUIREMENT
    console.log("Product image:", p.image);
    
    const isWished = state.wishlist.some(w => w.id === p.id);
    const hasBadge = p.badge && p.badge !== "NONE";
    const badgeLabel = hasBadge ? t(`common.${p.badge.toLowerCase().replace(" ", "_")}`) : "";
    const badgeHtml = hasBadge ? `<span class="badge badge-${p.badge.toLowerCase().replace(" ", "-")} product-card-badge">${badgeLabel}</span>` : "";
    const formattedPrice = formatRupiah(p.price);
    const isOutOfStock = p.stock <= 0;
    
    // Stock alert or display
    let stockInfoHtml = "";
    if (isOutOfStock) {
      stockInfoHtml = `<span class="product-card-stock" style="color: var(--accent-red); font-weight: 600;">${t('style.out_of_stock')}</span>`;
    } else if (p.stock < 5) {
      stockInfoHtml = `<span class="product-card-stock stock-fire" style="color: var(--accent-red); font-weight: 600;">${t('common.low_stock_fire')}</span>`;
    } else {
      stockInfoHtml = `<span class="product-card-stock">${state.lang === 'id' ? 'Stok ' : 'Stock '}${p.stock}</span>`;
    }
    
    return `
      <div class="product-card vibe-${p.vibe} rarity-${p.rarity}">
        <div class="product-card-image-wrapper" onclick="navigateTo('product-detail', '${p.id}')">
          <img class="product-card-image" src="${p.image}" data-name="${p.name.replace(/"/g, '&quot;')}" data-category="${p.category}" data-id="${p.id}" onerror="handleImageError(this)" alt="${p.name}" loading="lazy">
          ${badgeHtml}
          <div class="vibe-tag-overlay">${t('vibe.' + p.vibe)}</div>
        </div>
        <button class="product-card-wishlist ${isWished ? 'active' : ''}" onclick="toggleWishlist('${p.id}', event)">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="${isWished ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
        </button>
        <div class="product-card-info">
          <div class="product-card-meta">
            <span>${t('admin.th_size')}: ${p.size}</span>
            <span>${t('admin.th_cond')}: ${p.condition}</span>
            <span class="rarity-badge rarity-text-${p.rarity}">${t('rarity.' + p.rarity)}</span>
          </div>
          <h3 class="product-card-title" onclick="navigateTo('product-detail', '${p.id}')">${p.name}</h3>
          <div class="product-card-brand">${p.brand}</div>
          <div class="product-card-footer">
            <span class="product-card-price">${formattedPrice}</span>
            <div style="display: flex; align-items: center; gap: 8px;">
              ${stockInfoHtml}
              <button class="product-card-add" onclick="addToCart('${p.id}', 1, event)" ${isOutOfStock ? 'disabled' : ''}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// -------------------------------------------------------------
// 3. PRODUCT DETAIL VIEW RENDER
// -------------------------------------------------------------
function renderProductDetail() {
  const p = state.products.find(item => item.id === state.selectedProductId);
  if (!p) {
    showToast("Produk tidak ditemukan", "error");
    navigateTo("shop");
    return;
  }
  
  // 5. IMAGE VALIDATION RULE
  const fallbackImage = getRealisticFallbackImage(p.brand, p.category, p.name, p.id);
  if (!p.image || p.image.trim() === "" || p.image.startsWith("data:image/svg+xml")) {
    p.image = fallbackImage;
  }
  
  // 1. IMAGE RENDERING DEBUG REQUIREMENT
  console.log("Product image:", p.image);
  
  // Set vibe and rarity container styling classes
  const detailView = document.getElementById("product-detail-view");
  if (detailView) {
    detailView.className = "page-view";
    detailView.classList.add(`vibe-${p.vibe}`, `rarity-${p.rarity}`);
  }
  
  // Set Breadcrumbs & Detail Content
  document.getElementById("detail-category-crumb").textContent = p.category;
  document.getElementById("detail-product-crumb").textContent = p.name;
  
  // Set Images
  const mainImg = document.getElementById("detail-main-image");
  mainImg.setAttribute("data-name", p.name);
  mainImg.setAttribute("data-category", p.category);
  mainImg.setAttribute("data-id", p.id);
  mainImg.onerror = function() {
    handleImageError(this);
  };
  mainImg.src = p.image;
  mainImg.alt = p.name;
  
  // Thumbnails Grid (Generates active state thumbs)
  const thumbsContainer = document.getElementById("detail-thumbs-grid");
  if (thumbsContainer) {
    const t1 = p.image;
    const t2 = getAlternativeThumb(p.category, 0, p.image);
    const t3 = getAlternativeThumb(p.category, 1, p.image);
    
    const escapedName = p.name.replace(/"/g, '&quot;');
    thumbsContainer.innerHTML = `
      <img class="detail-thumb active" src="${t1}" data-name="${escapedName}" data-category="${p.category}" data-id="${p.id}" onerror="handleImageError(this)" onclick="changeDetailImage(this)" alt="view 1">
      <img class="detail-thumb" src="${t2}" data-name="${escapedName}" data-category="${p.category}" data-id="${p.id}" onerror="handleImageError(this)" onclick="changeDetailImage(this)" alt="view 2">
      <img class="detail-thumb" src="${t3}" data-name="${escapedName}" data-category="${p.category}" data-id="${p.id}" onerror="handleImageError(this)" onclick="changeDetailImage(this)" alt="view 3">
    `;
  }
  
  document.getElementById("detail-brand").textContent = p.brand;
  document.getElementById("detail-title").textContent = p.name;
  document.getElementById("detail-price").textContent = formatRupiah(p.price);
  document.getElementById("detail-description-short").textContent = p.description_short;
  document.getElementById("detail-description").textContent = p.description;
  
  // Attributes
  document.getElementById("detail-attr-size").textContent = p.size;
  document.getElementById("detail-attr-condition").textContent = p.condition;
  document.getElementById("detail-attr-label").textContent = p.label;
  
  // Badges list
  const labelsContainer = document.getElementById("detail-labels-container");
  if (labelsContainer) {
    const originLabel = t(`common.${p.label.toLowerCase().replace(" ", "_")}`);
    let badgesStr = `<span class="badge badge-new" style="background-color: var(--primary-light); color: var(--primary);">${originLabel}</span>`;
    
    // Add Vibe badge
    badgesStr += ` <span class="badge vibe-badge-${p.vibe}">${t('vibe.' + p.vibe)}</span>`;
    
    // Add Rarity badge
    badgesStr += ` <span class="badge rarity-badge-${p.rarity}">${t('rarity.' + p.rarity)}</span>`;
    
    if (p.badge && p.badge !== "NONE") {
      const badgeLabel = t(`common.${p.badge.toLowerCase().replace(" ", "_")}`);
      badgesStr += ` <span class="badge badge-${p.badge.toLowerCase().replace(" ", "-")}">${badgeLabel}</span>`;
    }
    
    if (p.stock < 5 && p.stock > 0) {
      badgesStr += ` <span class="badge badge-low-stock-fire" style="background-color: var(--accent-red-light); color: var(--accent-red); font-weight: 600;">${t('common.low_stock_fire')}</span>`;
    }
    
    labelsContainer.innerHTML = badgesStr;
  }
  
  // Stock text
  const stockEl = document.getElementById("detail-stock-value");
  const isOutOfStock = p.stock <= 0;
  if (isOutOfStock) {
    stockEl.innerHTML = `<span style="color: var(--accent-red); font-weight: 600;">${t('detail.stock_out')}</span>`;
  } else if (p.stock < 5) {
    stockEl.innerHTML = `<span style="color: var(--accent-red); font-weight: 600;">${t('common.low_stock_fire')} (${p.stock} pcs)</span>`;
  } else {
    stockEl.innerHTML = `<span>${t('detail.stock')} <strong>${p.stock} pcs</strong></span>`;
  }
  
  // Set actions state
  const qtyInput = document.getElementById("detail-qty-input");
  if (qtyInput) {
    qtyInput.value = 1;
    qtyInput.max = p.stock;
    qtyInput.disabled = isOutOfStock;
  }
  
  const addToCartBtn = document.getElementById("detail-add-cart-btn");
  if (addToCartBtn) {
    addToCartBtn.disabled = isOutOfStock;
    addToCartBtn.onclick = () => {
      const qVal = parseInt(qtyInput.value) || 1;
      addToCart(p.id, qVal);
      
      // Visual feedback checkmark animation
      const originalText = addToCartBtn.innerHTML;
      addToCartBtn.classList.add("added-feedback");
      addToCartBtn.innerHTML = state.lang === 'id' ? "Berhasil! ✓" : "Added! ✓";
      addToCartBtn.style.pointerEvents = "none";
      
      setTimeout(() => {
        addToCartBtn.innerHTML = originalText;
        addToCartBtn.classList.remove("added-feedback");
        addToCartBtn.style.pointerEvents = "auto";
      }, 1200);
    };
  }
  
  const buyNowBtn = document.getElementById("detail-buy-now-btn");
  if (buyNowBtn) {
    buyNowBtn.disabled = isOutOfStock;
    buyNowBtn.onclick = () => {
      const qVal = parseInt(qtyInput.value) || 1;
      // Clear cart first to buy now directly, or append to cart then checkout
      const cartItem = state.cart.find(c => c.productId === p.id);
      if (cartItem) {
        cartItem.quantity = Math.min(p.stock, cartItem.quantity + qVal);
      } else {
        state.cart.push({ productId: p.id, quantity: qVal, price: p.price, name: p.name });
      }
      saveStateToStorage();
      navigateTo("cart");
    };
  }
  
  // Wishlist btn active status
  const wishBtn = document.getElementById("detail-wish-btn");
  if (wishBtn) {
    const isWished = state.wishlist.some(w => w.id === p.id);
    wishBtn.className = `btn btn-secondary detail-wishlist-btn ${isWished ? 'active' : ''}`;
    wishBtn.onclick = () => {
      toggleWishlist(p.id);
      // Re-trigger details to sync active class
      renderProductDetail();
    };
  }
  
  // Render Recommendations (other items of same category or similar price range)
  const recContainer = document.getElementById("detail-recommendations-grid");
  if (recContainer) {
    const recs = state.products
      .filter(item => item.id !== p.id && item.category === p.category && item.stock > 0 && item.approved !== false)
      .slice(0, 4);
    
    // If fewer than 4, fill with random items
    if (recs.length < 4) {
      const fills = state.products.filter(item => item.id !== p.id && !recs.includes(item) && item.stock > 0 && item.approved !== false);
      recs.push(...fills.slice(0, 4 - recs.length));
    }
    
    recContainer.innerHTML = renderProductGridCards(recs);
  }
}

function changeDetailImage(thumbEl) {
  document.querySelectorAll(".detail-thumb").forEach(t => t.classList.remove("active"));
  thumbEl.classList.add("active");
  document.getElementById("detail-main-image").src = thumbEl.src;
}

// Qty selectors helper details
function adjustDetailQty(delta) {
  const p = state.products.find(item => item.id === state.selectedProductId);
  if (!p) return;
  
  const input = document.getElementById("detail-qty-input");
  let val = parseInt(input.value) || 1;
  val = Math.max(1, Math.min(p.stock, val + delta));
  input.value = val;
}

// -------------------------------------------------------------
// 4. STYLE INSPIRATION VIEW RENDER
// -------------------------------------------------------------
function renderStyleInspiration() {
  const tabContainer = document.getElementById("style-tabs-list");
  if (tabContainer) {
    tabContainer.innerHTML = STYLE_INSPIRATIONS.map(style => {
      const isActive = style.id === state.selectedStyleId;
      return `<button class="style-tab ${isActive ? 'active' : ''}" onclick="selectStyleTab('${style.id}')">${style.name}</button>`;
    }).join("");
  }
  
  const activeStyle = STYLE_INSPIRATIONS.find(s => s.id === state.selectedStyleId);
  if (!activeStyle) return;
  
  document.getElementById("style-moodboard-title").textContent = activeStyle.name;
  document.getElementById("style-moodboard-desc").textContent = activeStyle.desc;
  
  // Render moodboard photos
  const img1 = document.getElementById("style-img-1");
  const img2 = document.getElementById("style-img-2");
  const img3 = document.getElementById("style-img-3");
  if (img1) img1.src = activeStyle.images[0];
  if (img2) img2.src = activeStyle.images[1];
  if (img3) img3.src = activeStyle.images[2];
  
  // Render shop look products
  const productsContainer = document.getElementById("style-moodboard-products");
  if (productsContainer) {
    // Map list of ids to real products
    const relatedProducts = state.products.filter(p => activeStyle.productIds.includes(p.id));
    
    productsContainer.innerHTML = relatedProducts.map(p => {
      // 5. IMAGE VALIDATION RULE
      const fallbackImage = getRealisticFallbackImage(p.brand, p.category, p.name, p.id);
      if (!p.image || p.image.trim() === "" || p.image.startsWith("data:image/svg+xml")) {
        p.image = fallbackImage;
      }
      
      // 1. IMAGE RENDERING DEBUG REQUIREMENT
      console.log("Product image:", p.image);
      
      const isOutOfStock = p.stock <= 0;
      return `
        <div class="moodboard-product-card">
          <img class="moodboard-product-img" src="${p.image}" data-name="${p.name.replace(/"/g, '&quot;')}" data-category="${p.category}" data-id="${p.id}" onerror="handleImageError(this)" alt="${p.name}" onclick="navigateTo('product-detail', '${p.id}')">
          <div class="moodboard-product-info">
            <h4 class="moodboard-product-name" onclick="navigateTo('product-detail', '${p.id}')">${p.name}</h4>
            <span class="moodboard-product-price">${formatRupiah(p.price)}</span>
          </div>
          <button class="moodboard-product-btn" onclick="addToCart('${p.id}', 1)" ${isOutOfStock ? 'disabled style="background:var(--text-muted);"' : ''}>
            ${isOutOfStock ? t('style.out_of_stock') : t('style.btn_buy_outfit')}
          </button>
        </div>
      `;
    }).join("");
  }
}

function selectStyleTab(styleId) {
  state.selectedStyleId = styleId;
  renderStyleInspiration();
}

// -------------------------------------------------------------
// 5. WISHLIST VIEW RENDER
// -------------------------------------------------------------
function renderWishlist() {
  const container = document.getElementById("wishlist-table-body");
  const contentSection = document.getElementById("wishlist-has-items");
  const emptySection = document.getElementById("wishlist-empty-state");
  
  if (!container) return;
  
  if (state.wishlist.length === 0) {
    contentSection.style.display = "none";
    emptySection.style.display = "block";
    return;
  }
  
  contentSection.style.display = "block";
  emptySection.style.display = "none";
  
  container.innerHTML = state.wishlist.map(p => {
    // 5. IMAGE VALIDATION RULE
    const fallbackImage = getRealisticFallbackImage(p.brand, p.category, p.name, p.id);
    if (!p.image || p.image.trim() === "" || p.image.startsWith("data:image/svg+xml")) {
      p.image = fallbackImage;
    }
    
    // 1. IMAGE RENDERING DEBUG REQUIREMENT
    console.log("Product image:", p.image);
    
    const isOutOfStock = p.stock <= 0;
    return `
      <div class="wishlist-item">
        <img class="wishlist-item-img" src="${p.image}" data-name="${p.name.replace(/"/g, '&quot;')}" data-category="${p.category}" data-id="${p.id}" onerror="handleImageError(this)" alt="${p.name}" onclick="navigateTo('product-detail', '${p.id}')">
        <div>
          <h4 class="wishlist-item-name" onclick="navigateTo('product-detail', '${p.id}')">${p.name}</h4>
          <span style="font-size:0.75rem; color:var(--text-secondary);">${t('admin.th_size')}: ${p.size} | ${t('admin.th_cond')}: ${p.condition}</span>
        </div>
        <span class="wishlist-item-price">${formatRupiah(p.price)}</span>
        <div>
          <button class="btn btn-primary" onclick="moveWishToCart('${p.id}')" ${isOutOfStock ? 'disabled style="background-color:var(--text-muted);"' : ''} style="padding: 8px 16px; font-size: 0.75rem;">
            ${isOutOfStock ? t('style.out_of_stock') : t('wish.btn_move_cart')}
          </button>
        </div>
        <div>
          <button class="btn-icon delete" onclick="toggleWishlist('${p.id}'); renderWishlist();" style="width:36px; height:36px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function toggleWishlist(productId, event = null) {
  if (event) event.stopPropagation();
  
  const p = state.products.find(item => item.id === productId);
  if (!p) return;
  
  const wishIdx = state.wishlist.findIndex(w => w.id === productId);
  if (wishIdx > -1) {
    state.wishlist.splice(wishIdx, 1);
    showToast("Dihapus dari Wishlist");
  } else {
    state.wishlist.push(p);
    showToast("Ditambahkan ke Wishlist");
  }
  
  saveStateToStorage();
  updateNavBadges();
  
  // Re-sync icon displays if shop is open
  if (state.activePage === "shop") {
    renderShop();
  } else if (state.activePage === "home") {
    renderHome();
  }
}

function moveWishToCart(productId) {
  const p = state.products.find(item => item.id === productId);
  if (!p) return;
  
  // Verify stock
  if (p.stock <= 0) {
    showToast("Stock habis!", "error");
    return;
  }
  
  // Add to cart
  addToCart(productId, 1);
  
  // Remove from wishlist
  state.wishlist = state.wishlist.filter(w => w.id !== productId);
  saveStateToStorage();
  renderWishlist();
  updateNavBadges();
}

// -------------------------------------------------------------
// 6. CART VIEW RENDER
// -------------------------------------------------------------
function renderCart() {
  const container = document.getElementById("cart-items-body");
  const contentSection = document.getElementById("cart-has-items");
  const emptySection = document.getElementById("cart-empty-state");
  
  if (!container) return;
  
  if (state.cart.length === 0) {
    contentSection.style.display = "none";
    emptySection.style.display = "block";
    return;
  }
  
  contentSection.style.display = "block";
  emptySection.style.display = "none";
  
  // Fill items list
  container.innerHTML = state.cart.map(c => {
    // Find real product data to check stock limits
    const prod = state.products.find(p => p.id === c.productId);
    const maxStock = prod ? prod.stock : 20;
    
    // 5. IMAGE VALIDATION RULE
    const fallbackImage = prod ? getRealisticFallbackImage(prod.brand, prod.category, prod.name, prod.id) : "https://images.unsplash.com/photo-1521334884684-d80222895322";
    let imgPath = prod ? prod.image : "";
    if (!imgPath || imgPath.trim() === "" || imgPath.startsWith("data:image/svg+xml")) {
      imgPath = fallbackImage;
    }
    
    // 1. IMAGE RENDERING DEBUG REQUIREMENT
    console.log("Product image:", imgPath);
    
    return `
      <div class="cart-item">
        <img class="cart-item-img" src="${imgPath}" data-name="${c.name.replace(/"/g, '&quot;')}" data-category="${prod ? prod.category : 'accessories'}" data-id="${c.productId}" onerror="handleImageError(this)" alt="${c.name}" onclick="navigateTo('product-detail', '${c.productId}')">
        <div class="cart-item-info">
          <h4 class="cart-item-name" onclick="navigateTo('product-detail', '${c.productId}')">${c.name}</h4>
          <span class="cart-item-meta">${t('admin.th_size')}: ${prod ? prod.size : '-'} | Label: ${prod ? t('common.' + prod.label.toLowerCase().replace(' ', '_')) : '-'}</span>
        </div>
        <span class="cart-item-price">${formatRupiah(c.price)}</span>
        <div class="qty-selector" style="height:36px;">
          <button class="qty-btn" onclick="adjustCartQty('${c.productId}', -1)">-</button>
          <input class="qty-input" type="text" value="${c.quantity}" readonly>
          <button class="qty-btn" onclick="adjustCartQty('${c.productId}', 1, ${maxStock})">+</button>
        </div>
        <div>
          <button class="btn-icon delete" onclick="removeFromCart('${c.productId}')" style="width:36px; height:36px;">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
          </button>
        </div>
      </div>
    `;
  }).join("");
  
  // Calculate Totals
  calculateCartTotals();
}

function addToCart(productId, quantity, event = null) {
  if (event) event.stopPropagation();
  
  const p = state.products.find(item => item.id === productId);
  if (!p) return;
  
  if (p.stock <= 0) {
    showToast("Produk ini sudah habis terjual!", "error");
    return;
  }
  
  const cartItem = state.cart.find(c => c.productId === productId);
  const currentQty = cartItem ? cartItem.quantity : 0;
  
  // Validate total requested stock
  if (currentQty + quantity > p.stock) {
    showToast(`Stok tidak mencukupi. Hanya ada sisa ${p.stock} pcs.`, "error");
    return;
  }
  
  if (cartItem) {
    cartItem.quantity += quantity;
  } else {
    state.cart.push({
      productId: p.id,
      name: p.name,
      price: p.price,
      quantity: quantity
    });
  }
  
  showToast("Ditambahkan ke Keranjang");
  saveStateToStorage();
  updateNavBadges();
  
  // Re-sync public screens
  if (state.activePage === "shop") renderShop();
}

function removeFromCart(productId) {
  state.cart = state.cart.filter(c => c.productId !== productId);
  saveStateToStorage();
  renderCart();
  updateNavBadges();
  showToast("Item dihapus dari keranjang");
}

function adjustCartQty(productId, delta, maxLimit) {
  const item = state.cart.find(c => c.productId === productId);
  if (!item) return;
  
  const newVal = item.quantity + delta;
  if (newVal < 1) {
    removeFromCart(productId);
    return;
  }
  
  if (delta > 0 && newVal > maxLimit) {
    showToast(`Maksimum stok produk ini hanya ${maxLimit} pcs.`, "error");
    return;
  }
  
  item.quantity = newVal;
  saveStateToStorage();
  renderCart();
  updateNavBadges();
}

function applyVoucher() {
  const code = document.getElementById("voucher-input").value.trim().toUpperCase();
  const alertEl = document.getElementById("voucher-alert");
  
  if (!code) {
    state.voucherCode = "";
    state.voucherDiscount = 0;
    state.shippingFee = 15000;
    calculateCartTotals();
    return;
  }
  
  if (VOUCHERS[code]) {
    const vc = VOUCHERS[code];
    state.voucherCode = vc.code;
    
    // Compute discount
    const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (vc.type === "percent") {
      state.voucherDiscount = Math.round(subtotal * (vc.value / 100));
      state.shippingFee = 15000; // Reset
    } else if (vc.type === "fixed") {
      state.voucherDiscount = vc.value;
      state.shippingFee = 15000; // Reset
    } else if (vc.type === "shipping") {
      state.voucherDiscount = 0;
      state.shippingFee = 0; // Free shipping
    }
    
    const successMsg = state.lang === 'id' ? `Voucher <strong>${vc.desc}</strong> berhasil diterapkan!` : `Voucher <strong>${vc.desc}</strong> successfully applied!`;
    alertEl.innerHTML = `<span style="color: var(--accent-green); font-size: 0.8125rem;">${successMsg}</span>`;
    calculateCartTotals();
  } else {
    const errorMsg = state.lang === 'id' ? "Voucher tidak valid atau kadaluwarsa!" : "Invalid or expired voucher!";
    alertEl.innerHTML = `<span style="color: var(--accent-red); font-size: 0.8125rem;">${errorMsg}</span>`;
    state.voucherCode = "";
    state.voucherDiscount = 0;
    state.shippingFee = 15000;
    calculateCartTotals();
  }
}

function calculateCartTotals() {
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // Recalculate voucher discount if percent discount is active
  if (state.voucherCode) {
    const vc = VOUCHERS[state.voucherCode];
    if (vc && vc.type === "percent") {
      state.voucherDiscount = Math.round(subtotal * (vc.value / 100));
    }
  }
  
  const discount = state.voucherDiscount;
  const shipping = state.shippingFee;
  const total = Math.max(0, subtotal - discount + shipping);
  
  document.getElementById("cart-subtotal").textContent = formatRupiah(subtotal);
  document.getElementById("cart-discount").textContent = discount > 0 ? `-${formatRupiah(discount)}` : formatRupiah(0);
  document.getElementById("cart-shipping").textContent = shipping === 0 ? t('common.gratis') : formatRupiah(shipping);
  document.getElementById("cart-total").textContent = formatRupiah(total);
}

// -------------------------------------------------------------
// 7. CHECKOUT VIEW RENDER
// -------------------------------------------------------------
function renderCheckout() {
  const summaryContainer = document.getElementById("checkout-items-summary");
  if (!summaryContainer) return;
  
  // Fill order items layout
  summaryContainer.innerHTML = state.cart.map(c => {
    const prod = state.products.find(p => p.id === c.productId);
    
    // 5. IMAGE VALIDATION RULE
    const fallbackImage = prod ? getRealisticFallbackImage(prod.brand, prod.category, prod.name, prod.id) : "https://images.unsplash.com/photo-1521334884684-d80222895322";
    let imgPath = prod ? prod.image : "";
    if (!imgPath || imgPath.trim() === "" || imgPath.startsWith("data:image/svg+xml")) {
      imgPath = fallbackImage;
    }
    
    // 1. IMAGE RENDERING DEBUG REQUIREMENT
    console.log("Product image:", imgPath);
    
    return `
      <div class="checkout-summary-item">
        <img class="checkout-summary-item-img" src="${imgPath}" data-name="${c.name.replace(/"/g, '&quot;')}" data-category="${prod ? prod.category : 'accessories'}" data-id="${c.productId}" onerror="handleImageError(this)" alt="${c.name}">
        <div class="checkout-summary-item-info">
          <h4 class="checkout-summary-item-name">${c.name}</h4>
          <span class="checkout-summary-item-price">${c.quantity}x @ ${formatRupiah(c.price)}</span>
        </div>
      </div>
    `;
  }).join("");
  
  // Calculate Totals
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = state.voucherDiscount;
  const shipping = state.shippingFee;
  const total = Math.max(0, subtotal - discount + shipping);
  
  document.getElementById("checkout-subtotal").textContent = formatRupiah(subtotal);
  document.getElementById("checkout-discount").textContent = discount > 0 ? `-${formatRupiah(discount)}` : formatRupiah(0);
  document.getElementById("checkout-shipping").textContent = shipping === 0 ? t('common.gratis') : formatRupiah(shipping);
  document.getElementById("checkout-total").textContent = formatRupiah(total);
  
  // Populate Shipping Address Details using default values
  document.getElementById("checkout-name").value = state.currentUser.name;
  document.getElementById("checkout-phone").value = state.currentUser.phone;
  document.getElementById("checkout-address").value = state.currentUser.address;
  
  // Reset payment option states
  document.querySelectorAll(".payment-option").forEach(opt => {
    opt.classList.remove("active");
    const radio = opt.querySelector('input[type="radio"]');
    if (radio) radio.checked = false;
  });
}

function selectPaymentOption(optEl) {
  document.querySelectorAll(".payment-option").forEach(opt => opt.classList.remove("active"));
  optEl.classList.add("active");
  
  const radio = optEl.querySelector('input[type="radio"]');
  if (radio) {
    radio.checked = true;
  }
}

// Submits Checkout transaction
function processCheckout(event) {
  event.preventDefault();
  
  // Validations
  const name = document.getElementById("checkout-name").value.trim();
  const phone = document.getElementById("checkout-phone").value.trim();
  const address = document.getElementById("checkout-address").value.trim();
  
  if (!name || !phone || !address) {
    showToast(state.lang === 'id' ? "Silakan isi nama, telepon, dan alamat kirim lengkap!" : "Please fill in recipient name, phone, and complete shipping address!", "error");
    return;
  }
  
  const selectedPaymentRadio = document.querySelector('input[name="payment_method"]:checked');
  if (!selectedPaymentRadio) {
    showToast(state.lang === 'id' ? "Silakan pilih metode pembayaran!" : "Please select a payment method!", "error");
    return;
  }
  
  const paymentMethod = selectedPaymentRadio.value;
  
  // Real-time stock checks
  for (let c of state.cart) {
    const prod = state.products.find(p => p.id === c.productId);
    if (!prod) {
      showToast(state.lang === 'id' ? `Produk ${c.name} tidak valid.` : `Product ${c.name} is invalid.`, "error");
      return;
    }
    if (prod.stock < c.quantity) {
      showToast(state.lang === 'id' ? `Transaksi Gagal! Stok untuk "${prod.name}" tidak mencukupi (Tersisa ${prod.stock}).` : `Transaction Failed! Stock for "${prod.name}" is insufficient (Only ${prod.stock} left).`, "error");
      return;
    }
    if (prod.stock <= 0) {
      showToast(state.lang === 'id' ? `Transaksi Gagal! "${prod.name}" sudah habis.` : `Transaction Failed! "${prod.name}" is out of stock.`, "error");
      return;
    }
  }
  
  // Decrease Stock & construct order log
  state.cart.forEach(c => {
    const prod = state.products.find(p => p.id === c.productId);
    if (prod) {
      prod.stock = Math.max(0, prod.stock - c.quantity);
      // Auto assign low stock tag if needed
      if (prod.stock <= 2 && prod.stock > 0) {
        prod.badge = "Low Stock";
      } else if (prod.stock === 0) {
        prod.badge = ""; // Clear badge
      }
    }
  });
  
  const subtotal = state.cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const discount = state.voucherDiscount;
  const shipping = state.shippingFee;
  const total = Math.max(0, subtotal - discount + shipping);
  
  const newOrderId = `SW-2026-${String(state.orders.length + 1).padStart(4, "0")}`;
  const now = new Date();
  const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  
  const orderDetails = {
    id: newOrderId,
    date: dateStr,
    items: state.cart.map(c => ({
      productId: c.productId,
      quantity: c.quantity,
      price: c.price,
      name: c.name
    })),
    subtotal: subtotal,
    discount: discount,
    shipping: shipping,
    total: total,
    paymentMethod: paymentMethod,
    shippingDetails: {
      name: name,
      address: address,
      phone: phone
    },
    status: "Pending"
  };
  
  // Append order
  state.orders.push(orderDetails);
  
  // Reset cart, vouchers
  state.cart = [];
  state.voucherCode = "";
  state.voucherDiscount = 0;
  state.shippingFee = 15000;
  
  // Save State
  saveStateToStorage();
  
  showToast(state.lang === 'id' ? "Pesanan berhasil dibuat!" : "Order placed successfully!");
  
  // Go to Invoice directly
  navigateTo("invoice", newOrderId);
}

// -------------------------------------------------------------
// 8. INVOICE VIEW RENDER
// -------------------------------------------------------------
function renderInvoice() {
  const order = state.orders.find(o => o.id === state.selectedOrderId);
  if (!order) {
    showToast(state.lang === 'id' ? "Invoice tidak ditemukan" : "Invoice not found", "error");
    navigateTo("history");
    return;
  }
  
  document.getElementById("inv-order-id").textContent = order.id;
  document.getElementById("inv-date").textContent = order.date;
  document.getElementById("inv-status").textContent = order.status;
  
  // Status styling class
  const statusEl = document.getElementById("inv-status");
  statusEl.className = "invoice-badge";
  if (order.status === "Pending") statusEl.style.backgroundColor = "var(--accent)";
  else if (order.status === "Processed") statusEl.style.backgroundColor = "var(--accent-blue)";
  else if (order.status === "Shipped") statusEl.style.backgroundColor = "var(--primary-hover)";
  else if (order.status === "Completed") statusEl.style.backgroundColor = "var(--accent-green)";
  
  // Details
  document.getElementById("inv-ship-name").textContent = order.shippingDetails.name;
  document.getElementById("inv-ship-address").textContent = order.shippingDetails.address;
  document.getElementById("inv-ship-phone").textContent = order.shippingDetails.phone;
  document.getElementById("inv-payment-method").textContent = order.paymentMethod;
  
  // Products table list
  const tableBody = document.getElementById("inv-products-table");
  if (tableBody) {
    tableBody.innerHTML = order.items.map(item => `
      <tr>
        <td>
          <div style="font-weight: 500;">${item.name}</div>
          <span style="font-size:0.75rem; color:var(--text-secondary);">QTY: ${item.quantity} x ${formatRupiah(item.price)}</span>
        </td>
        <td class="price">${formatRupiah(item.price * item.quantity)}</td>
      </tr>
    `).join("");
  }
  
  // Totals calculations
  document.getElementById("inv-subtotal").textContent = formatRupiah(order.subtotal);
  document.getElementById("inv-discount").textContent = order.discount > 0 ? `-${formatRupiah(order.discount)}` : formatRupiah(0);
  document.getElementById("inv-shipping").textContent = order.shipping === 0 ? t('common.gratis') : formatRupiah(order.shipping);
  document.getElementById("inv-total").textContent = formatRupiah(order.total);
}

function printInvoice() {
  window.print();
}

function simulatePDFDownload() {
  showToast(state.lang === 'id' ? "Mempersiapkan PDF untuk diunduh..." : "Preparing PDF for download...");
  setTimeout(() => {
    showToast(state.lang === 'id' ? "PDF Invoice berhasil diunduh!" : "PDF Invoice downloaded successfully!", "success");
  }, 1000);
}

// -------------------------------------------------------------
// 9. PURCHASE HISTORY VIEW RENDER
// -------------------------------------------------------------
function renderHistory() {
  const container = document.getElementById("history-list-container");
  if (!container) return;
  
  // Filter search/sort? Not specified, show all user orders (reverse chronological)
  const sortedOrders = [...state.orders].sort((a, b) => b.date.localeCompare(a.date));
  
  if (sortedOrders.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 60px 0; color: var(--text-secondary);">
        <h3 class="serif-title" style="font-size: 1.5rem; margin-bottom: 8px;">${t('history.empty_title')}</h3>
        <p style="font-size: 0.875rem;">${t('history.empty_sub')}</p>
        <button class="btn btn-primary" onclick="navigateTo('shop')" style="margin-top: 16px;">${t('history.btn_shop')}</button>
      </div>
    `;
    return;
  }
  
  container.innerHTML = sortedOrders.map(o => {
    // Generate items lists preview
    const itemsPreview = o.items.map(item => {
      const prod = state.products.find(p => p.id === item.productId);
      
      // 5. IMAGE VALIDATION RULE
      const fallbackImage = prod ? getRealisticFallbackImage(prod.brand, prod.category, prod.name, prod.id) : "https://images.unsplash.com/photo-1521334884684-d80222895322";
      let img = prod ? prod.image : "";
      if (!img || img.trim() === "" || img.startsWith("data:image/svg+xml")) {
        img = fallbackImage;
      }
      
      // 1. IMAGE RENDERING DEBUG REQUIREMENT
      console.log("Product image:", img);
      
      return `
        <div class="order-card-item">
          <img class="order-card-item-img" src="${img}" data-name="${item.name.replace(/"/g, '&quot;')}" data-category="${prod ? prod.category : 'accessories'}" data-id="${item.productId}" onerror="handleImageError(this)" alt="${item.name}">
          <div class="order-card-item-info">
            <h5 class="order-card-item-name">${item.name}</h5>
            <span class="order-card-item-qty">${item.quantity} ${t('common.items')} x ${formatRupiah(item.price)}</span>
          </div>
        </div>
      `;
    }).join("");
    
    // Status Tracker steps states
    const steps = ["Pending", "Processed", "Shipped", "Completed"];
    const activeIndex = steps.indexOf(o.status);
    
    const trackerStepsHtml = steps.map((step, idx) => {
      let cssClass = "";
      if (idx < activeIndex) cssClass = "completed";
      else if (idx === activeIndex) cssClass = "active";
      
      let stepName = "";
      if (step === "Pending") stepName = t('history.stage_pending');
      else if (step === "Processed") stepName = t('history.stage_processed');
      else if (step === "Shipped") stepName = t('history.stage_shipped');
      else if (step === "Completed") stepName = t('history.stage_completed');
      
      return `
        <div class="tracker-step ${cssClass}">
          <div class="tracker-dot">${idx + 1}</div>
          <span class="tracker-label">${stepName}</span>
        </div>
      `;
    }).join("");
    
    return `
      <div class="order-card">
        <div class="order-card-header">
          <div class="order-header-info">
            <div class="order-meta-item">
              <span class="order-meta-label">${t('history.label_order_id')}</span>
              <span class="order-meta-value">${o.id}</span>
            </div>
            <div class="order-meta-item">
              <span class="order-meta-label">${t('history.label_date')}</span>
              <span class="order-meta-value">${o.date}</span>
            </div>
            <div class="order-meta-item">
              <span class="order-meta-label">${t('history.label_total')}</span>
              <span class="order-meta-value" style="color:var(--primary);">${formatRupiah(o.total)}</span>
            </div>
          </div>
          <div>
            <button class="btn btn-secondary" onclick="navigateTo('invoice', '${o.id}')" style="padding: 6px 12px; font-size: 0.75rem;">
              Invoice
            </button>
          </div>
        </div>
        <div class="order-card-body">
          <div class="order-item-list">${itemsPreview}</div>
          <div class="order-tracker">${trackerStepsHtml}</div>
        </div>
      </div>
    `;
  }).join("");
}

// -------------------------------------------------------------
// 10. SELLER UPLOAD PAGE SYSTEM
// -------------------------------------------------------------
function handleSellerUpload(event) {
  event.preventDefault();
  
  const name = document.getElementById("upload-name").value.trim();
  const price = parseFloat(document.getElementById("upload-price").value);
  const category = document.getElementById("upload-category").value;
  const size = document.getElementById("upload-size").value.trim().toUpperCase();
  const condition = document.getElementById("upload-condition").value;
  const label = document.getElementById("upload-label").value;
  const description = document.getElementById("upload-desc").value.trim();
  
  if (!name || isNaN(price) || !category || !size || !condition || !description) {
    showToast(state.lang === 'id' ? "Silakan isi semua kolom dengan benar!" : "Please fill in all fields correctly!", "error");
    return;
  }
  
  // Image generator simulator based on name/category
  const uniqueId = `prod-${String(state.products.length + 1).padStart(3, "0")}`;
  const mockImage = generateAestheticPlaceholder(name, category, state.products.length + 1);
  
  // Register item under admin approval review flow
  const newProduct = sanitizeProduct({
    id: uniqueId,
    name: name,
    price: price,
    category: category,
    size: size,
    condition: `${condition}/10`,
    stock: 1, // Default seller stock
    label: label,
    brand: "No Brand",
    vibe: "casual",
    rarity: "common",
    badge: "NEW",
    image: mockImage,
    description: description,
    approved: false // requires admin dashboard approval to show in shop
  });
  
  state.products.push(newProduct);
  saveStateToStorage();
  
  // Show toast notification
  showToast(state.lang === 'id' ? "Produk berhasil diunggah! Menunggu persetujuan admin." : "Product successfully uploaded! Awaiting admin approval.", "info");
  
  // Reset form
  document.getElementById("seller-upload-form").reset();
  document.getElementById("image-preview-wrapper").innerHTML = `
    <div style="grid-column: span 4; text-align: center; color: var(--text-muted); font-size: 0.8125rem;">
      ${t('seller.upload_empty')}
    </div>
  `;
}

function handleSellerImageSelect(event) {
  const files = event.target.files;
  const previewWrapper = document.getElementById("image-preview-wrapper");
  if (!previewWrapper) return;
  
  if (files.length === 0) {
    previewWrapper.innerHTML = `
      <div style="grid-column: span 4; text-align: center; color: var(--text-muted); font-size: 0.8125rem;">
        Belum ada foto terpilih
      </div>
    `;
    return;
  }
  
  previewWrapper.innerHTML = "";
  // Show simulated image boxes
  Array.from(files).forEach((file, idx) => {
    const reader = new FileReader();
    reader.onload = function(e) {
      const item = document.createElement("div");
      item.className = "image-preview-item";
      item.innerHTML = `<img src="${e.target.result}" alt="Preview ${idx + 1}">`;
      previewWrapper.appendChild(item);
    };
    reader.readAsDataURL(file);
  });
}

// -------------------------------------------------------------
// 11. ADMIN DASHBOARD VIEW SYSTEM (CRUD & METRICS)
// -------------------------------------------------------------
let adminActiveTab = "stats"; // stats, products, orders, categories, approvals
let editingProductId = null; // sets CRUD product editor context

function renderAdminDashboard() {
  // Render sub-navigation tab states
  const tabsList = document.querySelectorAll(".admin-tab");
  tabsList.forEach(t => {
    t.classList.remove("active");
    if (t.dataset.tab === adminActiveTab) t.classList.add("active");
  });
  
  // Hide all panels
  document.querySelectorAll(".admin-panel-section").forEach(p => p.style.display = "none");
  
  // Show active panel
  document.getElementById(`admin-panel-${adminActiveTab}`).style.display = "block";
  
  // Update state-based statistics calculations
  calculateAdminMetrics();
  
  // Render tab-specific sections
  switch (adminActiveTab) {
    case "stats":
      renderAdminStatsCharts();
      break;
    case "products":
      renderAdminProductsTable();
      break;
    case "orders":
      renderAdminOrdersTable();
      break;
    case "approvals":
      renderAdminApprovalsTable();
      break;
  }
}

function changeAdminTab(tabId) {
  adminActiveTab = tabId;
  renderAdminDashboard();
}

function calculateAdminMetrics() {
  const totalUsers = 125; // Constant mock
  const totalProducts = state.products.length;
  const totalOrders = state.orders.length;
  
  // Compute revenue from completed and non-cancelled orders
  const totalRevenue = state.orders.reduce((sum, o) => sum + o.total, 0);
  
  document.getElementById("adm-stat-products").textContent = totalProducts;
  document.getElementById("adm-stat-orders").textContent = totalOrders;
  document.getElementById("adm-stat-revenue").textContent = formatRupiah(totalRevenue);
}

function renderAdminStatsCharts() {
  // Renders dynamic visual charts based on categories and products count
  const chartWrapper = document.getElementById("admin-chart-categories");
  if (!chartWrapper) return;
  
  // Count items per category
  const counts = {};
  state.products.forEach(p => {
    counts[p.category] = (counts[p.category] || 0) + 1;
  });
  
  const categoriesList = Object.keys(counts);
  if (categoriesList.length === 0) {
    chartWrapper.innerHTML = `<div style="padding:40px; color:var(--text-secondary);">Belum ada produk terdaftar.</div>`;
    return;
  }
  
  const maxVal = Math.max(...Object.values(counts));
  
  chartWrapper.innerHTML = categoriesList.map(cat => {
    const val = counts[cat];
    const percentage = Math.round((val / maxVal) * 100);
    return `
      <div class="chart-bar" style="height: ${percentage}%">
        <span class="chart-bar-value">${val}</span>
        <span class="chart-bar-label">${cat}</span>
      </div>
    `;
  }).join("");
}

function renderAdminProductsTable() {
  const tbody = document.getElementById("admin-products-table-body");
  if (!tbody) return;
  
  tbody.innerHTML = state.products.map(p => {
    const statusLabel = p.approved === false ? `<span class="badge badge-low-stock">Review</span>` : `<span class="badge badge-budget">Live</span>`;
    
    // 5. IMAGE VALIDATION RULE
    const fallbackImage = getRealisticFallbackImage(p.brand, p.category, p.name, p.id);
    let img = p.image;
    if (!img || img.trim() === "" || img.startsWith("data:image/svg+xml")) {
      img = fallbackImage;
    }
    
    // 1. IMAGE RENDERING DEBUG REQUIREMENT
    console.log("Product image:", img);
    
    return `
      <tr>
        <td><strong>${p.id}</strong></td>
        <td>
          <div style="display:flex; align-items:center; gap:8px;">
            <img src="${img}" data-name="${p.name.replace(/"/g, '&quot;')}" data-category="${p.category}" data-id="${p.id}" onerror="handleImageError(this)" style="width:30px; height:38px; object-fit:cover; border-radius:var(--radius-sm);">
            <div>${p.name}</div>
          </div>
        </td>
        <td>${p.category}</td>
        <td>${formatRupiah(p.price)}</td>
        <td>${p.size}</td>
        <td>${p.stock}</td>
        <td>${statusLabel}</td>
        <td>
          <div class="admin-actions-col">
            <button class="btn-icon edit" onclick="openProductCrudModal('${p.id}')" title="Edit Produk">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
            </button>
            <button class="btn-icon delete" onclick="deleteProduct('${p.id}')" title="Hapus Produk">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function renderAdminApprovalsTable() {
  const tbody = document.getElementById("admin-approvals-table-body");
  if (!tbody) return;
  
  const reviewItems = state.products.filter(p => p.approved === false);
  
  if (reviewItems.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center; padding: 30px; color:var(--text-secondary);">Tidak ada usulan produk baru dari seller yang perlu direview.</td></tr>`;
    return;
  }
  
  tbody.innerHTML = reviewItems.map(p => {
    // 5. IMAGE VALIDATION RULE
    const fallbackImage = getRealisticFallbackImage(p.brand, p.category, p.name, p.id);
    let img = p.image;
    if (!img || img.trim() === "" || img.startsWith("data:image/svg+xml")) {
      img = fallbackImage;
    }
    
    // 1. IMAGE RENDERING DEBUG REQUIREMENT
    console.log("Product image:", img);
    
    return `
      <tr>
        <td><strong>${p.id}</strong></td>
        <td>
          <div style="display:flex; align-items:center; gap:8px;">
            <img src="${img}" data-name="${p.name.replace(/"/g, '&quot;')}" data-category="${p.category}" data-id="${p.id}" onerror="handleImageError(this)" style="width:30px; height:38px; object-fit:cover; border-radius:var(--radius-sm);">
            <div>${p.name}</div>
          </div>
        </td>
      <td>${p.category}</td>
      <td>${formatRupiah(p.price)}</td>
      <td>${p.size}</td>
      <td>${p.condition}</td>
      <td>
        <div class="admin-actions-col">
          <button class="btn-icon approve" onclick="approveProduct('${p.id}')" title="Setujui Produk">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
          </button>
          <button class="btn-icon delete" onclick="deleteProduct('${p.id}')" title="Tolak Produk">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
      </td>
    `;
  }).join("");
}

function renderAdminOrdersTable() {
  const tbody = document.getElementById("admin-orders-table-body");
  if (!tbody) return;
  
  tbody.innerHTML = state.orders.map(o => {
    // Generate simple items names string
    const itemsStr = o.items.map(item => `${item.name} (x${item.quantity})`).join(", ");
    
    return `
      <tr>
        <td><strong>${o.id}</strong></td>
        <td>${o.date}</td>
        <td>
          <div style="font-weight: 500;">${o.shippingDetails.name}</div>
          <span style="font-size:0.75rem; color:var(--text-secondary);">${o.shippingDetails.phone}</span>
        </td>
        <td style="max-width: 250px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${itemsStr}">
          ${itemsStr}
        </td>
        <td><strong>${formatRupiah(o.total)}</strong></td>
        <td>
          <select class="input-field" style="padding: 6px 10px; font-size: 0.8125rem; width:130px; height:auto;" onchange="updateOrderStatus('${o.id}', this.value)">
            <option value="Pending" ${o.status === "Pending" ? "selected" : ""}>Pending</option>
            <option value="Processed" ${o.status === "Processed" ? "selected" : ""}>Processed</option>
            <option value="Shipped" ${o.status === "Shipped" ? "selected" : ""}>Shipped</option>
            <option value="Completed" ${o.status === "Completed" ? "selected" : ""}>Completed</option>
          </select>
        </td>
        <td>
          <button class="btn btn-secondary" onclick="navigateTo('invoice', '${o.id}')" style="padding: 6px 10px; font-size: 0.75rem;">
            Detail
          </button>
        </td>
      </tr>
    `;
  }).join("");
}

// Admin Actions
function approveProduct(productId) {
  const prod = state.products.find(p => p.id === productId);
  if (prod) {
    prod.approved = true;
    saveStateToStorage();
    showToast("Produk disetujui untuk masuk pasar!");
    renderAdminDashboard();
  }
}

function deleteProduct(productId) {
  if (confirm("Apakah Anda yakin ingin menghapus produk ini?")) {
    state.products = state.products.filter(p => p.id !== productId);
    saveStateToStorage();
    showToast("Produk berhasil dihapus!");
    renderAdminDashboard();
  }
}

function updateOrderStatus(orderId, newStatus) {
  const order = state.orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    saveStateToStorage();
    showToast(`Status Order ${orderId} berhasil diubah menjadi ${newStatus}!`);
    renderAdminDashboard();
  }
}

// Product Form Modal Management
function openProductCrudModal(productId = null) {
  const modal = document.getElementById("admin-product-modal");
  const modalTitle = document.getElementById("admin-modal-title");
  
  editingProductId = productId;
  modal.classList.add("active");
  
  const form = document.getElementById("admin-product-form");
  form.reset();
  
  if (productId) {
    modalTitle.textContent = "Edit Produk - SecondWear";
    const p = state.products.find(item => item.id === productId);
    if (p) {
      document.getElementById("crud-name").value = p.name;
      document.getElementById("crud-price").value = p.price;
      document.getElementById("crud-category").value = p.category;
      document.getElementById("crud-size").value = p.size;
      document.getElementById("crud-stock").value = p.stock;
      document.getElementById("crud-condition").value = p.condition.replace("/10", "");
      document.getElementById("crud-label").value = p.label;
      document.getElementById("crud-brand").value = p.brand || "";
      document.getElementById("crud-vibe").value = p.vibe || "casual";
      document.getElementById("crud-rarity").value = p.rarity || "common";
      document.getElementById("crud-badge").value = p.badge || "NONE";
      document.getElementById("crud-desc-short").value = p.description_short || "";
      document.getElementById("crud-desc").value = p.description;
    }
  } else {
    modalTitle.textContent = "Tambah Produk Baru";
  }
}

function closeProductCrudModal() {
  document.getElementById("admin-product-modal").classList.remove("active");
  editingProductId = null;
}

function submitProductCrud(event) {
  event.preventDefault();
  
  const name = document.getElementById("crud-name").value.trim();
  const price = parseFloat(document.getElementById("crud-price").value);
  const category = document.getElementById("crud-category").value;
  const size = document.getElementById("crud-size").value.trim().toUpperCase();
  const stock = parseInt(document.getElementById("crud-stock").value);
  const conditionVal = document.getElementById("crud-condition").value;
  const label = document.getElementById("crud-label").value;
  const brand = document.getElementById("crud-brand").value.trim();
  const vibe = document.getElementById("crud-vibe").value;
  const rarity = document.getElementById("crud-rarity").value;
  const badge = document.getElementById("crud-badge").value;
  const descriptionShort = document.getElementById("crud-desc-short").value.trim();
  const description = document.getElementById("crud-desc").value.trim();
  
  if (!name || isNaN(price) || !category || !size || isNaN(stock) || !conditionVal || !brand || !description || !descriptionShort) {
    showToast("Kolom input tidak valid!", "error");
    return;
  }
  
  if (editingProductId) {
    // Modify existing product details
    const p = state.products.find(item => item.id === editingProductId);
    if (p) {
      p.name = name;
      p.price = price;
      p.category = category;
      p.size = size;
      p.stock = stock;
      p.condition = `${conditionVal}/10`;
      p.label = label;
      p.brand = brand;
      p.vibe = vibe;
      p.rarity = rarity;
      p.badge = badge || "NONE";
      p.description_short = descriptionShort;
      p.description = description;
      
      const sanitized = sanitizeProduct(p);
      Object.assign(p, sanitized);
      
      showToast("Produk berhasil diupdate!");
    }
  } else {
    // Create new product item
    const newId = `prod-${String(state.products.length + 1).padStart(3, "0")}`;
    const mockImage = generateAestheticPlaceholder(name, category, state.products.length + 1);
    
    const newProd = sanitizeProduct({
      id: newId,
      name: name,
      price: price,
      category: category,
      size: size,
      condition: `${conditionVal}/10`,
      stock: stock,
      label: label,
      brand: brand,
      vibe: vibe,
      rarity: rarity,
      badge: badge || "NONE",
      description_short: descriptionShort,
      image: mockImage,
      description: description,
      approved: true // Admins add live products immediately
    });
    
    state.products.push(newProd);
    showToast("Produk baru berhasil ditambahkan!");
  }
  
  saveStateToStorage();
  closeProductCrudModal();
  renderAdminDashboard();
}

// -------------------------------------------------------------
// UI Helper Utilities
// -------------------------------------------------------------
function formatRupiah(num) {
  return "Rp" + num.toLocaleString("id-ID");
}

function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute("data-theme");
  const targetTheme = currentTheme === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", targetTheme);
  state.theme = targetTheme;
  saveStateToStorage();
  
  // Change toggle icon representation
  const toggleIcon = document.getElementById("theme-toggle-icon");
  if (toggleIcon) {
    toggleIcon.innerHTML = targetTheme === "dark" 
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
  }
  showToast(`Tema diubah ke Mode ${targetTheme === "dark" ? "Gelap" : "Terang"}`);
}

function toggleMobileMenu() {
  const navLinks = document.getElementById("nav-links");
  if (navLinks) {
    navLinks.classList.toggle("mobile-active");
  }
}

// -------------------------------------------------------------
// Application Initial Bootstrapper
// -------------------------------------------------------------
window.addEventListener("DOMContentLoaded", async () => {
  // Load state
  loadStateFromStorage();
  
  // Load initial translation
  await loadTranslations(state.lang);
  updateLanguageDOM();
  
  // Set theme from state
  document.documentElement.setAttribute("data-theme", state.theme);
  const toggleIcon = document.getElementById("theme-toggle-icon");
  if (toggleIcon && state.theme === "dark") {
    toggleIcon.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>';
  }
  
  // Set default route
  navigateTo("home");
  
  // Bind listeners
  const searchInput = document.getElementById("shop-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      state.filters.search = e.target.value;
      renderShop();
    });
  }
  
  const sortSelect = document.getElementById("shop-sort");
  if (sortSelect) {
    sortSelect.addEventListener("change", (e) => {
      state.sort = e.target.value;
      renderShop();
    });
  }
  
  // Category filter triggers
  document.querySelectorAll(".filter-category-checkbox").forEach(c => {
    c.addEventListener("change", (e) => {
      if (e.target.checked) {
        state.filters.categories.push(e.target.value);
      } else {
        state.filters.categories = state.filters.categories.filter(val => val !== e.target.value);
      }
      renderShop();
    });
  });
  
  // Condition filter triggers
  document.querySelectorAll(".filter-condition-checkbox").forEach(c => {
    c.addEventListener("change", (e) => {
      if (e.target.checked) {
        state.filters.conditions.push(e.target.value);
      } else {
        state.filters.conditions = state.filters.conditions.filter(val => val !== e.target.value);
      }
      renderShop();
    });
  });

  // Label filter triggers
  document.querySelectorAll(".filter-label-checkbox").forEach(c => {
    c.addEventListener("change", (e) => {
      if (e.target.checked) {
        state.filters.labels.push(e.target.value);
      } else {
        state.filters.labels = state.filters.labels.filter(val => val !== e.target.value);
      }
      renderShop();
    });
  });
  
  // Size Chips filter triggers
  document.querySelectorAll(".size-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("active");
      const sizeVal = chip.dataset.size;
      if (chip.classList.contains("active")) {
        state.filters.sizes.push(sizeVal);
      } else {
        state.filters.sizes = state.filters.sizes.filter(val => val !== sizeVal);
      }
      renderShop();
    });
  });
  
  // Price limits
  const minPrice = document.getElementById("price-min");
  const maxPrice = document.getElementById("price-max");
  if (minPrice && maxPrice) {
    const triggerPriceChange = () => {
      state.filters.minPrice = parseFloat(minPrice.value) || 0;
      state.filters.maxPrice = parseFloat(maxPrice.value) || 300000;
      renderShop();
    };
    minPrice.addEventListener("input", triggerPriceChange);
    maxPrice.addEventListener("input", triggerPriceChange);
  }

  // Language switcher toggle interaction
  const langSelectorBtn = document.getElementById("lang-selector-btn");
  const langDropdownMenu = document.querySelector(".lang-dropdown-menu");
  if (langSelectorBtn && langDropdownMenu) {
    langSelectorBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isExpanded = langSelectorBtn.getAttribute("aria-expanded") === "true";
      langSelectorBtn.setAttribute("aria-expanded", !isExpanded);
      langDropdownMenu.classList.toggle("active");
    });

    document.addEventListener("click", (e) => {
      if (!langSelectorBtn.contains(e.target) && !langDropdownMenu.contains(e.target)) {
        langSelectorBtn.setAttribute("aria-expanded", "false");
        langDropdownMenu.classList.remove("active");
      }
    });

    // Close menu when dropdown item is clicked
    langDropdownMenu.querySelectorAll(".lang-dropdown-item").forEach(item => {
      item.addEventListener("click", () => {
        langSelectorBtn.setAttribute("aria-expanded", "false");
        langDropdownMenu.classList.remove("active");
      });
    });
  }
});
