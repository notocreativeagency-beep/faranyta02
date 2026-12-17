/* =====================================================================
   script.js  -  logika website (halaman, keranjang, checkout WhatsApp)
   Data produk, artikel, nomor WA, dan teks ada di js/data.js
   Daftar isi: 1 Helper | 2 Keranjang | 3 Komponen | 4 Halaman | 5 Footer | 6 Router | 7 Aksi klik
   ===================================================================== */

/* ---------- 1. Helper ---------- */
const $ = (selector, parent = document) => parent.querySelector(selector);
const rupiah = (angka) => "Rp" + angka.toLocaleString("id-ID");
const cariProduk = (id) => PRODUK.find((p) => p.id === id);
const linkWA = (teks) => `https://wa.me/${KONFIG.wa}?text=${encodeURIComponent(teks)}`;

function tampilkanToast(pesan) {
  const el = document.createElement("div");
  el.className = "toast";
  el.setAttribute("role", "status");
  el.textContent = pesan;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 1800);
}

/* Siluet pakaian untuk produk yang belum punya foto */
const SILUET = `<svg viewBox="0 0 100 140" aria-hidden="true">
  <circle cx="50" cy="30" r="17" fill="#fff" opacity=".85"/>
  <path d="M50 44C28 46 22 70 18 140H82C78 70 72 46 50 44Z" fill="#fff" opacity=".6"/>
</svg>`;

/* ---------- 2. Keranjang (tersimpan di browser) ---------- */
const KUNCI_KERANJANG = "faranyta_keranjang";
let keranjang = [];          // isi: { id, ukuran, jumlah }
let kategoriAktif = "Semua";

try {
  keranjang = JSON.parse(localStorage.getItem(KUNCI_KERANJANG) || "[]").filter((i) => cariProduk(i.id));
} catch (e) { keranjang = []; }

function simpanKeranjang() {
  try { localStorage.setItem(KUNCI_KERANJANG, JSON.stringify(keranjang)); } catch (e) { /* abaikan */ }
  $("#jumlah-keranjang").textContent = keranjang.reduce((total, i) => total + i.jumlah, 0);
}

function tambahKeKeranjang(id, ukuran) {
  const ada = keranjang.find((i) => i.id === id && i.ukuran === ukuran);
  if (ada) ada.jumlah++;
  else keranjang.push({ id, ukuran, jumlah: 1 });
  simpanKeranjang();
  tampilkanToast("Masuk keranjang");
}

function ubahJumlah(index, selisih) {
  keranjang[index].jumlah += selisih;
  if (keranjang[index].jumlah < 1) keranjang.splice(index, 1);
  simpanKeranjang();
  render();
}

function totalKeranjang() {
  return keranjang.reduce((total, i) => total + cariProduk(i.id).harga * i.jumlah, 0);
}

/* ---------- 3. Komponen ---------- */
/* Gambar produk: foto kalau ada, kalau tidak ilustrasi siluet */
function gambarProduk(p) {
  const bg = `background:linear-gradient(180deg,var(--tone-${p.tone}-1),var(--tone-${p.tone}-2))`;
  const isi = p.foto ? `<img src="${p.foto}" alt="${p.nama}" loading="lazy">` : SILUET;
  const label = p.label ? `<span class="label">${p.label}</span>` : "";
  return `<div class="arch art" style="${bg}">${isi}${label}</div>`;
}

/* Foto kecil untuk lengkung di beranda (urutan ke-n dari produk yang punya foto) */
function fotoHero(n) {
  const p = PRODUK.filter((x) => x.foto)[n];
  return p ? `<img src="${p.foto}" alt="${p.nama}">` : "";
}

/* Tabel spesifikasi produk (hanya tampil bila ada di data.js) */
function spesifikasiProduk(p) {
  if (!p.spesifikasi) return "";
  const baris = p.spesifikasi.map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("");
  return `<table class="spek">${baris}</table>`;
}

function kartuProduk(p) {
  const perluUkuran = p.ukuran.length > 1;
  const tombol = perluUkuran
    ? `<a class="btn" href="#p-${p.id}">Pilih ukuran</a>`
    : `<button class="btn" data-aksi="tambah" data-id="${p.id}" data-ukuran="${p.ukuran[0]}">Tambah</button>`;
  return `
    <article class="card">
      <a class="card-link" href="#p-${p.id}" aria-label="Lihat ${p.nama}">
        ${gambarProduk(p)}
        <h3>${p.nama}</h3>
      </a>
      <span class="muted">${p.kategori}</span>
      <div class="row"><span class="price">${rupiah(p.harga)}</span>${tombol}</div>
    </article>`;
}

function kartuArtikel(a) {
  return `<a class="box" href="#${a.id}"><h3>${a.judul}</h3><p>${a.ringkasan}</p></a>`;
}

function kotakInfo(daftar) {
  return daftar.map((x) => `<div class="box"><h3>${x.judul}</h3><p>${x.isi}</p></div>`).join("");
}

/* ---------- 4. Halaman ---------- */
const HALAMAN = {
  beranda() {
    /* Produk unggulan: yang berlabel dulu, maksimal 4 */
    const unggulan = [...PRODUK].sort((a, b) => !!b.label - !!a.label).slice(0, 4);
    return `
      <div class="hero">
        <div>
          <h1>${TEKS.heroJudul}</h1>
          <p>${TEKS.heroDeskripsi}</p>
          <a class="btn" href="#produk">Lihat semua produk</a>
          <a class="btn soft" href="#tentang">Kenali ${KONFIG.nama.split(" ")[0]}</a>
        </div>
        <div class="hero-art">
          <div class="arch a">${fotoHero(1)}</div>
          <div class="arch b"><img src="logo-full.jpg" alt="Logo ${KONFIG.nama}"></div>
          <div class="arch c">${fotoHero(0)}</div>
        </div>
      </div>

      <section>
        <h2>Produk terlaris minggu ini</h2>
        <div class="grid">${unggulan.map(kartuProduk).join("")}</div>
      </section>

      <section>
        <div class="band">
          <h2>Kenapa pelanggan kembali lagi</h2>
          <div class="cols">${kotakInfo(KEUNGGULAN)}</div>
        </div>
      </section>

      <section>
        <h2>${KONFIG.slogan}</h2>
        <div class="cols">${kotakInfo(NILAI_BRAND)}</div>
        <p style="margin-top:20px">Suka dengan ${KONFIG.nama}?
          <a href="#" data-aksi="bagikan" style="color:var(--accent);font-weight:600">Bagikan ke temanmu lewat WhatsApp</a></p>
      </section>

      <section>
        <h2>Tips gaya terbaru</h2>
        <div class="cols">${ARTIKEL.map(kartuArtikel).join("")}</div>
      </section>`;
  },

  produk() {
    const kategori = ["Semua", ...new Set(PRODUK.map((p) => p.kategori))];
    const tombolKategori = kategori.map((k) =>
      `<button class="chip${k === kategoriAktif ? " on" : ""}" data-aksi="kategori" data-nama="${k}">${k}</button>`).join("");
    const tampil = PRODUK.filter((p) => kategoriAktif === "Semua" || p.kategori === kategoriAktif);
    return `
      <section>
        <h1>Katalog busana muslimah</h1>
        <p>Ketuk produk untuk melihat detail dan memilih ukuran.</p>
        <div class="chips">${tombolKategori}</div>
        <div class="grid">${tampil.map(kartuProduk).join("")}</div>
      </section>`;
  },

  tentang() {
    return `
      <section>
        <h1>Tentang ${KONFIG.nama}</h1>
        <div class="cols">
          <div>${TEKS.tentang.map((t) => `<p>${t}</p>`).join("")}</div>
          <div class="box"><h3>Yang kami pegang</h3><p>${TEKS.pegangan.join("<br>")}</p></div>
        </div>
      </section>`;
  },

  artikel() {
    return `<section><h1>Artikel gaya muslimah</h1><div class="cols">${ARTIKEL.map(kartuArtikel).join("")}</div></section>`;
  },

  kontak() {
    return `
      <section>
        <h1>Hubungi kami</h1>
        <div class="cols">
          <div class="box">
            <h3>Tanya admin</h3>
            <p>Alamat: ${KONFIG.alamat}<br>WhatsApp: ${KONFIG.waTampil}<br>Jam layanan: ${KONFIG.jamBuka}</p>
          </div>
          <div class="box">
            <h3>Kirim pesan</h3>
            <input id="kontak-nama" placeholder="Nama kamu" aria-label="Nama">
            <textarea id="kontak-pesan" rows="3" placeholder="Tulis pertanyaanmu" aria-label="Pesan"></textarea>
            <button class="btn" data-aksi="kirim-kontak">Kirim lewat WhatsApp</button>
          </div>
        </div>
      </section>`;
  },

  keranjang() {
    if (!keranjang.length) {
      return `<section><h1>Keranjang</h1><p>Keranjangmu masih kosong. Pilih produk favorit dulu, ya.</p>
              <a class="btn" href="#produk">Mulai belanja</a></section>`;
    }
    const baris = keranjang.map((item, i) => {
      const p = cariProduk(item.id);
      return `<tr>
        <td>${p.nama}<br><small>Ukuran: ${item.ukuran}</small></td>
        <td class="qty">
          <button aria-label="Kurangi" data-aksi="ubah" data-index="${i}" data-selisih="-1">-</button>
          ${item.jumlah}
          <button aria-label="Tambah" data-aksi="ubah" data-index="${i}" data-selisih="1">+</button>
        </td>
        <td>${rupiah(p.harga * item.jumlah)}</td>
      </tr>`;
    }).join("");
    return `
      <section>
        <h1>Keranjang</h1>
        <div class="detail">
          <div class="table-scroll">
            <table>
              <tr><th>Produk</th><th>Jumlah</th><th>Harga</th></tr>
              ${baris}
              <tr><td colspan="2"><b>Total</b></td><td><b>${rupiah(totalKeranjang())}</b></td></tr>
            </table>
          </div>
          <div class="box">
            <h3>Data pengiriman</h3>
            <input id="order-nama" placeholder="Nama penerima" aria-label="Nama penerima">
            <input id="order-hp" placeholder="Nomor HP" inputmode="tel" aria-label="Nomor HP">
            <textarea id="order-alamat" rows="3" placeholder="Alamat lengkap" aria-label="Alamat"></textarea>
            <button class="btn" data-aksi="checkout">Pesan lewat WhatsApp</button>
            <p class="muted" style="margin-top:12px">Pesanan dikirim ke admin untuk konfirmasi stok, ongkir, dan pembayaran.</p>
          </div>
        </div>
      </section>`;
  }
};

/* Halaman detail satu produk */
function halamanDetailProduk(p) {
  const pilihan = p.ukuran.map((u) => `<option>${u}</option>`).join("");
  const mirip = PRODUK.filter((q) => q.id !== p.id && q.kategori !== p.kategori).slice(0, 3);
  return `
    <section>
      <p><a href="#produk">Kembali ke katalog</a></p>
      <div class="detail">
        ${p.foto ? `<div class="foto-penuh"><img src="${p.foto}" alt="${p.nama}"></div>` : gambarProduk(p)}
        <div>
          <h1>${p.nama}</h1>
          <p class="price detail-price">${rupiah(p.harga)}</p>
          <p>${p.deskripsi}</p>
          ${spesifikasiProduk(p)}
          <label for="pilih-ukuran"><b>Pilih ukuran</b></label>
          <select id="pilih-ukuran">${pilihan}</select>
          <button class="btn" data-aksi="tambah" data-id="${p.id}">Tambah ke keranjang</button>
          <a class="btn soft" href="${linkWA("Halo " + KONFIG.nama + ", saya tertarik dengan " + p.nama)}" target="_blank" rel="noopener">Tanya admin</a>
        </div>
      </div>
      <h2 style="margin-top:40px">Mungkin kamu suka</h2>
      <div class="grid">${mirip.map(kartuProduk).join("")}</div>
    </section>`;
}

/* Halaman baca satu artikel */
function halamanArtikel(a) {
  return `
    <section>
      <p><a href="#artikel">Kembali ke artikel</a></p>
      <article>
        <h1>${a.judul}</h1>
        <p>${a.ringkasan}</p>
        ${a.isi.map((t) => `<p>${t}</p>`).join("")}
        <p>Lihat pilihan busananya di <a href="#produk" style="color:var(--accent)">katalog ${KONFIG.nama}</a>.</p>
      </article>
    </section>`;
}

/* ---------- 5. Footer (diambil dari KONFIG) ---------- */
function renderFooter() {
  $("#footer").innerHTML = `
    <div class="cta">
      <h2>Cari busana yang adem dipandang dan nyaman dipakai?</h2>
      <p>Tanyakan ukuran, warna, atau pilihan hadiah langsung ke admin kami. Dibalas ${KONFIG.jamBuka.toLowerCase()}.</p>
      <a class="btn" href="${linkWA("Halo " + KONFIG.nama + ", saya mau tanya produk")}" target="_blank" rel="noopener">Chat WhatsApp sekarang</a>
    </div>
    <div class="wrap fcols">
      <div>
        <h3>${KONFIG.nama}</h3>
        <p>${KONFIG.tagline}<br>${KONFIG.slogan}</p>
      </div>
      <div>
        <h3>Alamat dan kontak</h3>
        <p>${KONFIG.alamat}<br>
          WhatsApp: <a href="${linkWA("Halo " + KONFIG.nama)}" target="_blank" rel="noopener">${KONFIG.waTampil}</a><br>
          Email: ${KONFIG.email}<br>Buka: ${KONFIG.jamBuka}</p>
        <p>Instagram: @${KONFIG.instagram}<br>Website: ${KONFIG.website}</p>
      </div>
      <div>
        <h3>Lokasi toko</h3>
        <!-- Untuk peta tertanam, ganti blok .map ini dengan iframe Google Maps (lihat README) -->
        <div class="map">
          <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z"/></svg>
          <a class="btn soft" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(KONFIG.alamat)}" target="_blank" rel="noopener">Buka di Google Maps</a>
        </div>
      </div>
    </div>`;
}

/* ---------- 6. Router: tampilkan halaman sesuai alamat (#produk, #p-ayla-gamis, dst) ---------- */
function render() {
  const hash = location.hash.slice(1) || "beranda";
  let html, judul = KONFIG.judulDefault, menuAktif = hash;

  const produk = hash.startsWith("p-") ? cariProduk(hash.slice(2)) : null;
  const artikel = ARTIKEL.find((a) => a.id === hash);

  if (produk) {
    html = halamanDetailProduk(produk);
    judul = `${produk.nama} | ${KONFIG.nama}`;
    menuAktif = "produk";
  } else if (artikel) {
    html = halamanArtikel(artikel);
    judul = artikel.judul;
    menuAktif = "artikel";
  } else {
    const halaman = HALAMAN[hash] || HALAMAN.beranda;
    if (!HALAMAN[hash]) menuAktif = "beranda";
    html = halaman();
    if (menuAktif !== "beranda") judul = `${menuAktif.charAt(0).toUpperCase() + menuAktif.slice(1)} | ${KONFIG.nama}`;
  }

  $("#app").innerHTML = html;
  document.title = judul;
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("on", a.dataset.r === menuAktif));
  window.scrollTo(0, 0);
}

/* ---------- 7. Aksi klik (semua tombol memakai atribut data-aksi) ---------- */
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-aksi]");
  if (!el) return;
  const d = el.dataset;

  switch (d.aksi) {
    case "tambah": {
      const pilih = $("#pilih-ukuran");                    // ada di halaman detail produk
      tambahKeKeranjang(d.id, pilih ? pilih.value : d.ukuran);
      break;
    }
    case "ubah":
      ubahJumlah(Number(d.index), Number(d.selisih));
      break;
    case "kategori":
      kategoriAktif = d.nama;
      render();
      break;
    case "kirim-kontak": {
      const nama = $("#kontak-nama").value || "calon pelanggan";
      window.open(linkWA(`Halo ${KONFIG.nama}, saya ${nama}. ${$("#kontak-pesan").value}`), "_blank");
      break;
    }
    case "checkout": {
      const nama = $("#order-nama").value.trim();
      const hp = $("#order-hp").value.trim();
      const alamat = $("#order-alamat").value.trim();
      if (!nama || !hp || !alamat) { tampilkanToast("Lengkapi nama, HP, dan alamat"); return; }
      const daftar = keranjang.map((i) => {
        const p = cariProduk(i.id);
        return `- ${p.nama} (${i.ukuran}) x${i.jumlah} = ${rupiah(p.harga * i.jumlah)}`;
      }).join("\n");
      const pesan = `Halo ${KONFIG.nama}, saya mau pesan:\n${daftar}\nTotal: ${rupiah(totalKeranjang())}\n\nNama: ${nama}\nHP: ${hp}\nAlamat: ${alamat}`;
      window.open(linkWA(pesan), "_blank");
      break;
    }
    case "bagikan":
      e.preventDefault();
      window.open("https://wa.me/?text=" + encodeURIComponent(`Lihat busana muslimah cantik di ${KONFIG.nama}: ${location.href.split("#")[0]}`), "_blank");
      break;
  }
});

/* ---------- Mulai ---------- */
window.addEventListener("hashchange", render);
renderFooter();
simpanKeranjang();
render();
