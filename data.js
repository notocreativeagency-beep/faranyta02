/* =====================================================================
   data.js  -  SEMUA ISI TOKO ADA DI SINI
   Edit file ini untuk mengganti nomor, alamat, produk, dan artikel.
   Tidak perlu menyentuh script.js.
   ===================================================================== */

/* ---------- 1. Informasi toko ---------- */
const KONFIG = {
  nama: "Faranyta Indonesia",
  tagline: "Modest fashion, timeless elegance.",
  slogan: "Made with purpose. Worn with pride.",
  judulDefault: "Faranyta Indonesia | Modest Fashion, Timeless Elegance",

  wa: "6281234567890",              // nomor WhatsApp, format 62xxxxxxxxxx (tanpa + dan tanpa 0 di depan)
  waTampil: "0812-3456-7890",       // tulisan nomor yang tampil di website
  alamat: "Jl. Kaliurang Km 7 No. 12, Sleman, DI Yogyakarta 55284",
  email: "halo@faranyta.id",
  jamBuka: "Setiap hari 08.00 sampai 20.00",
  instagram: "faranyta.indonesia",
  website: "faranyta.indonesia"
};

/* ---------- 2. Teks beranda dan halaman tentang ---------- */
const TEKS = {
  heroJudul: "Modest fashion dengan keanggunan yang tak lekang waktu",
  heroDeskripsi: "Gamis, hijab, dan abaya berbahan ringan dengan warna lembut. Pilih, masukkan ke keranjang, lalu pesan langsung di sini.",
  tentang: [
    "Faranyta Indonesia adalah brand modest fashion dengan semangat timeless elegance. Kami percaya busana muslimah bisa sopan, nyaman, dan tetap anggun.",
    "Setiap koleksi dibuat dengan tujuan dan dipakai dengan bangga. Palet pastel yang lembut kami pilih agar mudah dipadukan dan menenangkan saat dipandang."
  ],
  pegangan: [
    "Sopan tapi tetap modern.",
    "Bahan nyaman untuk iklim tropis.",
    "Foto dan deskripsi sesuai barang asli.",
    "Pelayanan ramah dan cepat dibalas."
  ]
};

/* ---------- 3. Keunggulan toko (3 kotak di beranda) ---------- */
const KEUNGGULAN = [
  { judul: "Bahan adem",        isi: "Kami memilih kain ringan yang tidak gerah untuk iklim tropis." },
  { judul: "Ukuran jelas",      isi: "Setiap produk punya pilihan ukuran, jadi tidak perlu menebak." },
  { judul: "Bisa tukar ukuran", isi: "Salah ukuran? Hubungi admin dalam 3 hari setelah barang diterima." }
];

/* ---------- 4. Nilai brand (3 kotak di beranda) ---------- */
const NILAI_BRAND = [
  { judul: "Dibuat dengan tujuan",  isi: "Setiap potongan dirancang agar sopan, nyaman, dan tetap terlihat anggun." },
  { judul: "Dipakai dengan bangga", isi: "Dari kajian sampai acara keluarga, tampil percaya diri tanpa repot." },
  { judul: "Anggun tanpa lekang",   isi: "Warna lembut dan siluet rapi yang tetap cantik dipakai bertahun-tahun." }
];

/* ---------- 5. Produk ----------
   id         : unik, huruf kecil dan tanda hubung (dipakai di alamat #p-id)
   nama       : nama produk
   kategori   : dipakai untuk tombol filter di halaman Produk
   harga      : angka tanpa titik (289000)
   tone       : warna latar ilustrasi bila belum ada foto: rose | lilac | sky | sage | peach
   label      : tulisan kecil di pojok ("Terlaris", "Baru") atau "" kalau tidak ada
   ukuran     : daftar ukuran; kalau hanya ["All size"] pelanggan tidak perlu memilih
   foto       : (opsional) alamat foto, misal "assets/nama.jpg". Hapus baris ini untuk memakai ilustrasi.
   spesifikasi: (opsional) daftar [judul, isi] yang tampil sebagai tabel di halaman produk
   deskripsi  : penjelasan produk (bagus untuk SEO, tulis bahan dan kegunaan)

   CATATAN: dua produk pertama memakai foto dan spesifikasi asli Faranyta.
   NAMA, HARGA, dan UKURAN kedua produk itu masih contoh, silakan sesuaikan.
   Enam produk setelahnya adalah DUMMY, ganti atau hapus bila tidak dipakai.
*/
const PRODUK = [
  /* ===== Produk asli (foto dari Faranyta) ===== */
  { id: "gamis-sulam-hitam", nama: "Gamis Sulam Hitam", kategori: "Gamis", harga: 329000, tone: "rose", label: "Terlaris",
    ukuran: ["S", "M", "L", "XL"],
    foto: "produk-gamis-sulam-hitam.jpg",
    spesifikasi: [
      ["Bahan", "Katun Toyobo (Anti UV)"],
      ["Model", "Resleting belakang, rapi dan tersembunyi"],
      ["Rok", "A-line, tanpa kancing di depan"],
      ["Saku", "Kanan dan kiri, dengan sulam elegan"]
    ],
    deskripsi: "Gamis hitam berbahan katun toyobo anti UV yang jatuh rapi dan nyaman dipakai seharian. Rok A-line tanpa kancing di bagian depan, resleting belakang yang tersembunyi, serta saku kanan dan kiri dengan sulam bunga yang elegan." },

  { id: "set-tunik-hitam", nama: "One Set Tunik Hitam", kategori: "One Set", harga: 349000, tone: "lilac", label: "Baru",
    ukuran: ["S", "M", "L", "XL"],
    foto: "produk-set-tunik-hitam.jpg",
    spesifikasi: [
      ["Bahan", "Premium, flowy"],
      ["Isi set", "Atasan tunik dan celana"],
      ["Leher", "Bulat simple"],
      ["Detail", "Logo elegan di lengan"],
      ["Cutting", "Longgar dan nyaman"]
    ],
    deskripsi: "One set atasan tunik dan celana kulot berbahan premium yang flowy. Tampilan anggun dan sopan, cocok untuk segala aktivitas, dengan cutting longgar yang nyaman dan detail logo elegan di lengan." },

  /* ===== Produk DUMMY (contoh, belum ada foto) ===== */
  { id: "gamis-crinkle-dusty", nama: "Gamis Crinkle Dusty Pink", kategori: "Gamis", harga: 289000, tone: "rose", label: "",
    ukuran: ["S", "M", "L", "XL"],
    foto: "produk-set-tunik-hitam.jpg",
    spesifikasi: [
      ["Bahan", "Premium, flowy"],
      ["Isi set", "Atasan tunik dan celana"],
      ["Leher", "Bulat simple"],
      ["Detail", "Logo elegan di lengan"],
      ["Cutting", "Longgar dan nyaman"]
    ],
    deskripsi: "Gamis bahan crinkle airflow yang ringan, tidak panas, dan mudah diatur. Resleting depan busui friendly dan ada kantong samping." },

  { id: "set-tunik-sage", nama: "One Set Tunik Sage", kategori: "One Set", harga: 339000, tone: "sage", label: "",
    ukuran: ["S", "M", "L", "XL"],
    foto: "produk-set-tunik-hitam.jpg",
    spesifikasi: [
      ["Bahan", "Premium, flowy"],
      ["Isi set", "Atasan tunik dan celana"],
      ["Leher", "Bulat simple"],
      ["Detail", "Logo elegan di lengan"],
      ["Cutting", "Longgar dan nyaman"]
    ],
    deskripsi: "Set tunik dan celana kulot warna sage yang adem untuk kerja dan kuliah. Bahan jatuh dan tidak mudah kusut." },

  { id: "sakina-pashmina", nama: "Pashmina Sakina", kategori: "Hijab", harga: 89000, tone: "lilac", label: "",
    ukuran: ["All size"],
    foto: "produk-set-tunik-hitam.jpg",
    spesifikasi: [
      ["Bahan", "Premium, flowy"],
      ["Isi set", "Atasan tunik dan celana"],
      ["Leher", "Bulat simple"],
      ["Detail", "Logo elegan di lengan"],
      ["Cutting", "Longgar dan nyaman"]
    ],
    deskripsi: "Pashmina ceruty babydoll yang jatuh rapi, tidak menerawang, dan tidak mudah kusut." },

  { id: "hana-khimar", nama: "Khimar Hana", kategori: "Hijab", harga: 119000, tone: "peach", label: "Terlaris",
    ukuran: ["All size"],
    foto: "produk-set-tunik-hitam.jpg",
    spesifikasi: [
      ["Bahan", "Premium, flowy"],
      ["Isi set", "Atasan tunik dan celana"],
      ["Leher", "Bulat simple"],
      ["Detail", "Logo elegan di lengan"],
      ["Cutting", "Longgar dan nyaman"]
    ],
    deskripsi: "Khimar instan dua layer berbahan jersey premium. Praktis dipakai tanpa jarum pentul." },

  { id: "zara-abaya", nama: "Abaya Zara", kategori: "Abaya", harga: 389000, tone: "sky", label: "",
    ukuran: ["S", "M", "L", "XL"],
    foto: "produk-set-tunik-hitam.jpg",
    spesifikasi: [
      ["Bahan", "Premium, flowy"],
      ["Isi set", "Atasan tunik dan celana"],
      ["Leher", "Bulat simple"],
      ["Detail", "Logo elegan di lengan"],
      ["Cutting", "Longgar dan nyaman"]
    ],
    deskripsi: "Abaya potongan lebar dengan detail lengan elegan. Cocok untuk kajian, kondangan, dan Lebaran." },

  { id: "maya-rok", nama: "Rok Plisket Maya", kategori: "Bawahan", harga: 139000, tone: "lilac", label: "",
    ukuran: ["S", "M", "L", "XL"],
    foto: "produk-set-tunik-hitam.jpg",
    spesifikasi: [
      ["Bahan", "Premium, flowy"],
      ["Isi set", "Atasan tunik dan celana"],
      ["Leher", "Bulat simple"],
      ["Detail", "Logo elegan di lengan"],
      ["Cutting", "Longgar dan nyaman"]
    ],
    deskripsi: "Rok plisket dengan pinggang karet. Plisketnya awet dan tidak perlu disetrika berulang." }
];

/* ---------- 6. Artikel (konten SEO) ----------
   id harus diawali "a-". isi = daftar paragraf. */
const ARTIKEL = [
  { id: "a-padu-padan-gamis",
    judul: "7 padu padan gamis pastel yang tampil segar tanpa terlihat ramai",
    ringkasan: "Warna lembut mudah dipadukan. Kuncinya memilih satu warna dominan, satu aksen, dan satu netral.",
    isi: [
      "Pilih satu warna utama seperti dusty pink, sage, atau lavender, lalu padukan dengan hijab satu tingkat lebih muda atau lebih tua.",
      "Gunakan warna netral seperti putih gading atau abu muda pada tas dan sepatu supaya tampilan tidak berat.",
      "Pilih bahan jatuh seperti crinkle airflow atau ceruty agar siluet tetap rapi dan nyaman seharian."
    ] },
  { id: "a-cara-memilih-hijab",
    judul: "Cara memilih hijab sesuai bentuk wajah dan aktivitas harian",
    ringkasan: "Hijab yang tepat bikin percaya diri dan tidak ribet untuk dipakai setiap hari.",
    isi: [
      "Untuk aktivitas padat, pilih khimar instan atau pashmina jersey yang tidak perlu banyak lipatan.",
      "Untuk acara resmi, pilih ceruty atau voal ultrafine yang jatuhnya rapi.",
      "Cek ukuran dan opacity bahan sebelum membeli supaya tidak menerawang."
    ] },
  { id: "a-rawat-gamis",
    judul: "Tips merawat gamis dan hijab agar warna pastelnya awet",
    ringkasan: "Perawatan yang tepat membuat bahan tetap lembut dan warna tidak cepat pudar.",
    isi: [
      "Cuci dengan air dingin dan deterjen lembut, balik bagian dalam kain.",
      "Jemur di tempat teduh agar warna pastel tidak kusam.",
      "Setrika dengan suhu rendah sampai sedang, mengikuti label perawatan."
    ] }
];
