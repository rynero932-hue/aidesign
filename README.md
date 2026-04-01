# Ai Design — Creative Print Lab

Proyek ini adalah implementasi *Single Page Application* (SPA) modular untuk layanan percetakan digital profesional dengan pendekatan antarmuka modern (glassmorphism, clean design, micro-interactions). 

Kode ini murni ditulis dengan HTML5, CSS3, dan Vanilla JavaScript tanpa dependensi framework eksternal, sehingga sangat ringan dan dapat langsung dijalankan (plug-and-play).

## 🗂 Struktur File

Aplikasi ini dibagi menjadi beberapa file utama untuk kemudahan pemeliharaan:

- **`index.html`**: File kerangka (DOM) utama yang memuat meta tag SEO, struktur halaman (Header, Hero Slider, Product Grid, Review, Footer), serta elemen Modal dan laci Keranjang.
- **`styles.css`**: Lembar gaya utama. Memanfaatkan *CSS Variables* (`:root`) untuk mempermudah penggantian skema warna, animasi *keyframe*, *glass effect* (`backdrop-filter`), dan tata letak responsif *Mobile-first*.
- **`main.js`**: Seluruh logika interaktif disatukan di sini. Mulai dari data produk (sebagai mock API), sistem *Cart* dinamis, filtering kategori, logika modal, hingga kompilasi pesan ke API WhatsApp *Checkout*.
- **`favicon.png`**: Logo Ai Design beresolusi tinggi berbentuk segi empat yang dikustomisasi, digunakan sebagai *browser tab icon*.

## ✨ Fitur-Fitur Unggulan UX/UI
Sesuai dengan pemolesan kelas premium (Premium Polish):

1. **Micro-animations & Tactile Feedback** 
   Setiap interaksi utama seperti mengklik kartu produk, tombol tambah ke keranjang, atau filter tab, kini memiliki efek *shrink*/skala ke bawah (seakan tombol ditekan layaknya pada aplikasi mobile asli).

2. **Harga Coret & Lencana (Badges)**
   Dukungan promosi penuh dengan *Strikethrough Price* (`oldPrice`) untuk menunjukkan penghematan. Lencana "Hot", "New", atau "Sale" merujuk ke tingkat konversi yang tinggi.

3. **Cart & WhatsApp Integration**
   Keranjang laci (Drawer) dengan tampilan dinamis:
   - Jika kosong: Ada tombol Call-to-Action (Mulai Belanja) yang interaktif.
   - Saat checkout: Efek memuat visual ('⏳ Menyiapkan WhatsApp...') digunakan untuk meyakinkan pengguna bahwa order mereka sedang diarahkan ke WhatsApp staf.

4. **SEO & Meta Tag**
   Struktur URL sudah terbantu dengan *Open Graph meta tags* agar apabila di share di WhatsApp atau media sosial lainnya, tautan akan menampilkan judul dan deskripsi produk elegan secara *built-in*.

## 🚀 Cara Menjalankan (Penyebaran)
1. Cukup buka `index.html` di browser apa saja, halaman akan ter-render langsung dari lokal Anda.
2. Jika perlu diletakkan ke public-hosting, unggah semua file ini ke Github Pages, Vercel, Netlify, atau layanan hosting panel CPanel/DirectAdmin standar. Tidak memerlukan *Build Process* (`npm run build`).

---
🔧 **Pengembangan Lanjut**
- Jika produk bertambah banyak, pisahkan sumber `const products = [...]` pada file `main.js` dan jadikan file JSON eksternal / panggil API Backend *RESTful*.
- Ubah nomor WhatsApp referensi `6281286467275` di `main.js` (Fungsi `checkoutWA`) dengan nomor pemasaran/admin aktif Anda yang sebenarnya.
