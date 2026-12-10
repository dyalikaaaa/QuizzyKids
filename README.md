# Quizzy Kids — Platform Kuis Interaktif SD (Kelas 1 - 6)

Website edukasi berbasis web untuk siswa Sekolah Dasar (Kelas 1–6 SD) dan guru SD menggunakan **HTML, CSS, JavaScript, PHP Native, dan MySQL (Laragon)**.

## Fitur Utama
- **Pengunjung & Siswa (Tanpa Login):** Memilih kelas (1–6 SD), menjelajahi 6 kategori mata pelajaran, mengerjakan kuis interaktif 1 soal per waktu dengan feedback instan, serta melihat skor, bintang pencapaian, dan pesan motivasi.
- **Dashboard Guru:** Login aman (`password_hash` / `password_verify` + CSRF token), membuat/mengedit/menghapus kuis, mengelola soal pilihan ganda (4 opsi + jawaban benar), dan melihat rekap hasil pengerjaan siswa.

## Struktur Folder
```text
quizzy-kids/
├── api/
│   └── simpan_hasil.php       # Endpoint simpan hasil kuis siswa
├── assets/
│   ├── css/style.css          # Desain ceria, modern & responsif
│   └── js/
│       ├── main.js            # Interaksi navigasi & konfirmasi
│       └── quiz.js            # Mesin kuis interaktif
├── config/
│   ├── database.php           # Koneksi PDO MySQL
│   └── functions.php          # Helper autentikasi, CSRF, sanitasi & ikon
├── database/
│   └── quizzy_kids_db.sql     # Skema database + data contoh kelas 1-6 SD
├── guru/
│   ├── dashboard.php          # Ringkasan & daftar kuis guru
│   ├── hasil_siswa.php        # Rekap nilai siswa
│   ├── kuis_form.php          # Tambah & edit kuis
│   ├── kuis_hapus.php         # Hapus kuis
│   ├── login.php              # Login guru
│   ├── logout.php             # Logout guru
│   └── soal_kelola.php        # CRUD soal kuis
├── includes/
│   ├── footer.php             # Footer umum
│   ├── guru_header.php        # Header dashboard guru
│   └── header.php             # Header & navbar publik
├── hasil.php                  # Halaman hasil & bintang pencapaian
├── index.php                  # Beranda utama
├── kategori.php               # Halaman 6 kategori mata pelajaran
├── kelas.php                  # Halaman pilihan kelas 1 - 6 SD
├── kuis.php                   # Halaman pengerjaan kuis interaktif
└── tentang.php                # Halaman Tentang Kami
```

## Cara Menjalankan di Laragon
1. Salin folder `quizzy-kids` ke direktori `C:\laragon\www\quizzy-kids` (atau buka dari folder proyek Anda).
2. Buka **Laragon** dan klik **Start All** (Apache & MySQL aktif).
3. Buka **phpMyAdmin** (`http://localhost/phpmyadmin`) atau terminal MySQL, buat/impor file:
   `database/quizzy_kids_db.sql`.
4. Konfigurasi koneksi default ada di `config/database.php` (`host: 127.0.0.1`, `dbname: quizzy_kids_db`, `user: root`, `pass: ""`).
5. Akses website melalui browser:
   - `http://localhost/quizzy-kids/` atau `http://quizzy-kids.test/`

## Akun Demo Guru
- **Username:** `guru_demo` (atau email: `guru@quizzykids.id`)
- **Password:** `guru123`
