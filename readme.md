# Product Requirements Document (PRD): Personal Portfolio & Mini CMS

> **Petunjuk Singkat Peserta:**
> Isi bagian yang berada di dalam tanda kurung siku `[seperti ini]` pada **Bab 0 (Ideate)** sesuai dengan identitas, hobi, dan konsep portofolio pribadimu. **Bab 1, 2, dan 3** tidak perlu diubah. Setelah Bab 0 selesai diisi, salin seluruh isi dokumen ini dan tempelkan ke AI pada tahap **Foundation**.

---

## --- Kompas Persona & Identitas Karya

_Petunjuk Pengisian: Jangan cuma tulis "Saya siswa RPL". Gunakan rumus [Peran] + [Nuansa] untuk merumuskan identitas unikmu sendiri._

1. Nama Pemilik: Yoga Ardy P.

2. Peran / Persona Utama: Shokunin Zodchiy - Game enginer / Battle planner

3. Hook Utama :Saya adalah Shokunin Zodchiy, siswa RPL yang menyukai belajar coding script game dan fotografi dan sedang melatih diri untuk membuat game sederhana yang menyenangkan dan bermanfaat.

4. 3 Pilar Minat / Keahlian Utama
5. Pilar 1 — Game enginer / Battle planner: saya tertarik untuk membuat mekanik game yang lebih kompleks, lebih menarik da jarang dipikirkan supaya pemain tidak terlalu bosan dan memiliki pengalaman bermain yang seru dan menyenangkan.
6. Pilar 2 — coding game dan fotografi: di luar kegiatan sekolah saya menekuni dalam belajar Bahasa perograman yang lain dan memperdalam pengetahuan dalam script game. Selain itu, saya juga memperdalam fotografi untuk mengisi Waktu luang dan memperdalamnya memberikan saya banyak experience dalam membaca suasana.
7. Pilar 3 — mempelajari materi, praktek & memperdalamnya: kebiasaan tekun dalam belajar hal-hal yang saya senangi, dan disiplin saat sedang mengejar target yang harus dicapai.

8. Prinsip Kerja / Motto Penutup: "Untuk berdiri di puncak dan mendominasi orag-orang, mulai lah belajar dan terus mencoba"

9. Tema Portofolio:\*\* percobaan coding script game pertama, hasil belajar fotografi.

10. Tautan Sosial Media:\*\* xyo-goy1725
    @xyo_yog

---

## Bab 1: Tech Stack & Arsitektur File (WAJIB DIPATUHI AI)

- **STRICT FRONTEND-ONLY STACK:** Aplikasi ini 100% hanya menggunakan **HTML5, CSS3, dan Vanilla JavaScript (ES6+)** murni yang berjalan langsung di browser.
- **LARANGAN KERAS (STRICT EXCLUSION):** **DILARANG** menggunakan Python (Flask, Django, FastAPI), PHP, Node.js, Express, React, Vue, Next.js, Tailwind CSS, atau server backend tambahan dalam bentuk apa pun. Jangan menyertakan instruksi instalasi `pip`, `npm`, atau terminal server.
- **Struktur File (Tepat 4 File dalam 1 Folder):**
  1. `index.html` — Halaman Utama Portofolio Publik (Hanya untuk dibaca pengunjung).
  2. `admin.html` — Halaman Khusus Login & Dashboard Mini CMS (Terpisah total dari halaman publik).
  3. `style.css` — Satu file stylesheet eksternal untuk mengatur tampilan kedua halaman.
  4. `app.js` — Satu file script eksternal untuk mengatur logika halaman publik, autentikasi admin, dan koneksi database.
- **Database & Autentikasi:** Menggunakan **Supabase** langsung dari sisi client melalui CDN (`https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2`).
- **Hosting:** Vercel (Static Site Deployment via GitHub).

---

## Bab 2: Fitur Wajib (Minimum Viable Product)

### 2.1 Halaman Publik (`index.html`) — Dilarang Memuat Fitur CMS

- **Aturan Pemisahan:** `index.html` **TIDAK BOLEH** memiliki form tambah data, form login, tombol edit, maupun tombol hapus. Halaman ini murni tampilan portofolio publik.
- **Struktur Bagian Berurutan (Agar ritme baca nyaman dan tidak menumpuk):**
  1. **Hero Section:** Menampilkan **Nama Pemilik**, **Peran / Persona Utama**, 1 kalimat **Hook Utama**, dan tombol **Tautan Sosial Media** dari Bab 0.
  2. **Section 3 Pilar (Grid 3 Kolom Statis):** Menampilkan **3 Pilar Minat / Keahlian Utama** dari Bab 0 secara sejajar agar pengunjung memahami sisi multidisiplin pemilik web tanpa paragraf panjang.
  3. **Galeri / Daftar Konten Dinamis (Read):**
     - Menampilkan daftar karya/artikel yang sesuai dengan **Tema Portofolio** dari database dalam bentuk _grid cards_ (gambar sampul, judul, kategori, ringkasan singkat).
     - **Fallback Gambar Otomatis:** Jika kolom `image_url` kosong atau gagal dimuat (`onerror`), otomatis tampilkan gambar placeholder dari `https://placehold.co/600x400`.
     - **Modal Detail Konten:** Ketika salah satu _card_ diklik, muncul _popup/modal_ berisi judul lengkap, gambar, kategori, dan isi lengkap karya/artikel tersebut, disertai tombol tutup modal.
  4. **Section Penutup / Manifesto:** Menampilkan 1 blok kutipan **Prinsip Kerja / Motto Penutup** dari Bab 0 sebelum masuk ke bagian footer.
  5. **Footer:** Menampilkan hak cipta sederhana dan satu tautan kecil bertuliskan _"Admin Login"_ yang mengarah ke file `admin.html`.

### 2.2 Halaman CMS Terpisah (`admin.html`) — Wajib Login

- **Proteksi Halaman (Auth Guard):** Saat `admin.html` dibuka, `app.js` wajib mengecek status sesi login terlebih dahulu:
  - **Jika BELUM login:** Sembunyikan seluruh dashboard CMS dan **hanya tampilkan Form Login** (input Email dan Password). Tidak perlu fitur Register/Sign Up karena akun admin dibuat langsung dari dashboard Supabase.
  - **Jika SUDAH login:** Sembunyikan Form Login dan tampilkan **Dashboard Mini CMS**, link kembali ke `index.html`, serta tombol **Logout**.
- **Form Tambah Konten (Create):** Form di dalam dashboard admin untuk menambahkan konten baru (Judul, Kategori, URL Gambar [opsional], Ringkasan Singkat, dan Isi Lengkap).
- **Daftar Kelola & Hapus Konten (Read & Delete):** Menampilkan daftar seluruh konten yang ada dalam bentuk tabel atau _list_ sederhana khusus admin, dilengkapi tombol **Hapus** pada setiap item.

---

## Bab 3: Aturan Teknis & Output untuk AI (Tahap Foundation)

### 3.1 Standar Penamaan ID HTML & Keamanan DOM

- Berikan atribut `id` yang eksplisit dan konsisten pada setiap kontainer utama, section, form, input, modal, dan tombol di `index.html` maupun `admin.html` (contoh: `id="portfolio-grid"`, `id="detail-modal"`, `id="login-section"`, `id="login-form"`, `id="cms-dashboard"`, `id="add-content-form"`, `id="admin-content-list"`).
- **Dilarang mengubah nama-nama `id` tersebut** pada tahap _redesign_/styling berikutnya agar logika JavaScript tidak terputus.
- Karena `index.html` dan `admin.html` berbagi satu file `app.js`, wajib gunakan pengecekan elemen (`if (document.getElementById('...'))`) sebelum memasang _event listener_ agar tidak terjadi error `Cannot read properties of null` saat berpindah halaman.

### 3.2 Spesifikasi Output yang Diminta dari AI

1. **Source Code Lengkap:** Berikan kode siap jalan untuk 4 file: `index.html`, `admin.html`, `style.css`, dan `app.js`.
2. **Styling Minimalis:** Pada tahap Foundation ini, buat tampilan CSS minimalis dan polos dulu (fokus pada tata letak grid/flex yang rapi dan fungsi berjalan lancar sebelum tahap styling visual).
3. **Data Dummy & Struktur Async:** Gunakan data dummy (_array of objects_) di bagian paling atas file `app.js` (serta simulasi login dummy sederhana untuk tes awal) agar aplikasi langsung bisa dicoba di browser tanpa error. Siapkan struktur fungsi `async` terpisah dengan komentar penanda `// TODO: INTEGRASI SUPABASE` (beserta placeholder variabel `SUPABASE_URL` dan `SUPABASE_ANON_KEY`) agar siap dihubungkan ke database.
4. **Skrip Database (PostgreSQL):** Sediakan SQL Query PostgreSQL siap salin untuk Supabase SQL Editor yang mencakup:
   - Pembuatan tabel `portfolios` dengan kolom: `id` (`uuid primary key default gen_random_uuid()`), `title` (`text`), `category` (`text`), `summary` (`text`), `content` (`text`), `image_url` (`text`), dan `created_at` (`timestamptz default now()`).
   - Query `INSERT` untuk mengisi 3 data dummy awal yang relevan dengan **Tema Portofolio** dan **Pilar 2 (Hobi)** pada Bab 0.
   - Pengaturan _Row Level Security (RLS)_: Aktifkan RLS pada tabel `portfolios`, buat policy agar publik (`anon`) hanya bisa membaca data (`SELECT`), sedangkan user yang terautentikasi (`authenticated`) dapat menambah (`INSERT`) dan menghapus (`DELETE`) data.
