# Quizzy Kids — Platform Kuis Interaktif SD (Kelas 1 - 6)

Website edukasi berbasis web untuk siswa Sekolah Dasar (Kelas 1–6 SD) dan guru SD menggunakan **HTML, CSS, dan Vanilla JavaScript murni** (sepenuhnya statis, siap dijalankan melalui **GitHub Pages** tanpa PHP, MySQL, Node.js, maupun server backend).

## Fitur Utama
- **Pengunjung & Siswa (Tanpa Login):**
  - Beranda interaktif dengan statistik kuis & soal, pilihan kelas 1–6 SD, 6 kategori mata pelajaran, dan daftar kuis populer.
  - Pemilihan kelas 1–6 SD (`kelas.html`) serta filter 6 kategori mata pelajaran (`kategori.html`).
  - Kuis interaktif 1 soal per halaman (`kuis.html`) dengan 4 opsi jawaban (A, B, C, D), progress bar, feedback instan benar/salah, dan perhitungan skor otomatis.
  - Halaman hasil (`hasil.html`) dengan bintang pencapaian (1–3 bintang), badge penghargaan, dan pesan motivasi.
  - Penyimpanan riwayat hasil pengerjaan siswa secara otomatis ke `LocalStorage`.
- **Portal Demo Guru:**
  - Login demo guru (`guru/login.html`).
  - Dashboard statistik kuis, jumlah soal, pengerjaan siswa, dan rata-rata nilai (`guru/dashboard.html`).
  - Tambah, edit, dan hapus kuis (`guru/kuis-form.html`, `guru/dashboard.html`).
  - Tambah, edit, hapus soal pilihan ganda, serta menentukan kunci jawaban benar (`guru/soal-kelola.html` dan terintegrasi pada mode edit `guru/kuis-form.html`).
  - Rekap nilai pengerjaan siswa dengan filter per kuis (`guru/hasil-siswa.html`).
  - Tombol **Reset Data Demo** untuk memulihkan data awal kapan saja.

## Struktur Folder
```text
quizzy-kids/
├── assets/
│   ├── css/
│   │   └── style.css                # Desain ceria, modern & responsif
│   ├── images/
│   │   ├── hero-illustration.svg    # Ilustrasi hero edukatif
│   │   ├── logo-quizzy-footer.svg   # Logo footer
│   │   └── logo-quizzy.svg          # Logo utama & favicon
│   └── js/
│       ├── data.js                  # Data statis awal (kelas 1-6, 6 mapel, 12 kuis, 60 soal, hasil contoh)
│       ├── guru.js                  # Logika portal guru (login demo, CRUD kuis/soal, rekap siswa)
│       ├── main.js                  # Navigasi mobile, flash message, sinkronisasi header/footer
│       ├── pages.js                 # Controller halaman beranda, kelas, kategori, dan hasil
│       ├── quiz.js                  # Mesin kuis interaktif 1 soal per halaman
│       └── storage.js               # Pengelolaan state & CRUD LocalStorage
├── guru/
│   ├── dashboard.html               # Ringkasan statistik & daftar kuis guru
│   ├── hasil-siswa.html             # Rekap hasil pengerjaan siswa
│   ├── kuis-form.html               # Form tambah/edit kuis (+ kelola soal saat edit)
│   ├── login.html                   # Login demo guru
│   └── soal-kelola.html             # Halaman khusus CRUD soal kuis
├── hasil.html                       # Halaman skor, bintang pencapaian & motivasi
├── index.html                       # Halaman beranda utama
├── kategori.html                    # Halaman 6 kategori mata pelajaran & filter kelas
├── kelas.html                       # Halaman pemilihan kelas 1 - 6 SD
├── kuis.html                        # Halaman pengerjaan kuis interaktif
├── tentang.html                     # Halaman Tentang Kami
└── README.md                        # Dokumentasi proyek
```

## Cara Deploy ke GitHub Pages
1. Upload atau push seluruh isi folder `quizzy-kids` ke repository GitHub Anda.
2. Buka tab **Settings** > **Pages** di repository GitHub.
3. Pada bagian **Build and deployment**, pilih **Source: Deploy from a branch**.
4. Pilih branch utama (misalnya `main`) dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu beberapa saat hingga GitHub Pages aktif dan akses website melalui URL `https://<username>.github.io/<nama-repo>/`.

## Akun Demo Guru
- **Username:** `guru_demo` (atau email: `guru@quizzykids.id`)
- **Password:** `guru123`
- **Akun alternatif:** `pak_budi` / `guru123`

## Catatan Penting & Keterbatasan Versi Statis (GitHub Pages)
1. **Keamanan Autentikasi Demo:** Login guru di aplikasi ini menggunakan JavaScript sisi klien dan `LocalStorage`. Mekanisme ini **hanya simulasi demo** dan **tidak aman** untuk melindungi data rahasia atau akses administrator yang sebenarnya karena seluruh kode JavaScript dan kredensial demo dapat dilihat di browser.
2. **Penyimpanan Lokal Browser (`LocalStorage`):** Perubahan kuis, soal baru, dan skor hasil pengerjaan siswa disimpan di browser masing-masing perangkat. Data tidak tersinkronisasi antar perangkat/pengguna lain seperti halnya database server MySQL.
