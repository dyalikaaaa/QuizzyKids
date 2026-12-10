-- ============================================================
-- Database: quizzy_kids_db
-- Platform Kuis Interaktif SD (Kelas 1 - 6)
-- ============================================================

CREATE DATABASE IF NOT EXISTS `quizzy_kids_db`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `quizzy_kids_db`;

-- Hapus tabel jika sudah ada (urutan memperhatikan foreign key)
DROP TABLE IF EXISTS `hasil_kuis`;
DROP TABLE IF EXISTS `soal`;
DROP TABLE IF EXISTS `kuis`;
DROP TABLE IF EXISTS `mata_pelajaran`;
DROP TABLE IF EXISTS `kelas`;
DROP TABLE IF EXISTS `guru`;

-- 1. Tabel guru
CREATE TABLE `guru` (
  `id_guru` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `nama_lengkap` VARCHAR(100) NOT NULL,
  `username` VARCHAR(50) NOT NULL UNIQUE,
  `email` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_guru`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 2. Tabel kelas (Kelas 1 SD - Kelas 6 SD)
CREATE TABLE `kelas` (
  `id_kelas` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `tingkat` TINYINT UNSIGNED NOT NULL UNIQUE,
  `nama_kelas` VARCHAR(50) NOT NULL,
  `deskripsi` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id_kelas`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 3. Tabel mata_pelajaran
CREATE TABLE `mata_pelajaran` (
  `id_mapel` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `nama_mapel` VARCHAR(100) NOT NULL,
  `slug` VARCHAR(100) NOT NULL UNIQUE,
  `ikon` VARCHAR(50) NOT NULL,
  `warna` VARCHAR(30) NOT NULL,
  `deskripsi` VARCHAR(255) NOT NULL,
  PRIMARY KEY (`id_mapel`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 4. Tabel kuis
CREATE TABLE `kuis` (
  `id_kuis` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `id_guru` INT UNSIGNED NOT NULL,
  `id_kelas` INT UNSIGNED NOT NULL,
  `id_mapel` INT UNSIGNED NOT NULL,
  `judul` VARCHAR(150) NOT NULL,
  `deskripsi` TEXT NOT NULL,
  `tingkat_kesulitan` ENUM('Mudah', 'Sedang', 'Sulit') NOT NULL DEFAULT 'Mudah',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_kuis`),
  KEY `idx_kuis_guru` (`id_guru`),
  KEY `idx_kuis_kelas` (`id_kelas`),
  KEY `idx_kuis_mapel` (`id_mapel`),
  CONSTRAINT `fk_kuis_guru` FOREIGN KEY (`id_guru`) REFERENCES `guru` (`id_guru`) ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_kuis_kelas` FOREIGN KEY (`id_kelas`) REFERENCES `kelas` (`id_kelas`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_kuis_mapel` FOREIGN KEY (`id_mapel`) REFERENCES `mata_pelajaran` (`id_mapel`) ON DELETE RESTRICT ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 5. Tabel soal
CREATE TABLE `soal` (
  `id_soal` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `id_kuis` INT UNSIGNED NOT NULL,
  `pertanyaan` TEXT NOT NULL,
  `opsi_a` VARCHAR(255) NOT NULL,
  `opsi_b` VARCHAR(255) NOT NULL,
  `opsi_c` VARCHAR(255) NOT NULL,
  `opsi_d` VARCHAR(255) NOT NULL,
  `jawaban_benar` ENUM('A', 'B', 'C', 'D') NOT NULL,
  `urutan` INT UNSIGNED NOT NULL DEFAULT 1,
  PRIMARY KEY (`id_soal`),
  KEY `idx_soal_kuis` (`id_kuis`),
  CONSTRAINT `fk_soal_kuis` FOREIGN KEY (`id_kuis`) REFERENCES `kuis` (`id_kuis`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- 6. Tabel hasil_kuis
CREATE TABLE `hasil_kuis` (
  `id_hasil` INT UNSIGNED NOT NULL AUTO_INCREMENT,
  `id_kuis` INT UNSIGNED NOT NULL,
  `nama_siswa` VARCHAR(100) NOT NULL DEFAULT 'Siswa Tamu',
  `skor` INT UNSIGNED NOT NULL,
  `jumlah_benar` INT UNSIGNED NOT NULL,
  `jumlah_salah` INT UNSIGNED NOT NULL,
  `total_soal` INT UNSIGNED NOT NULL,
  `persentase` DECIMAL(5,2) NOT NULL,
  `tanggal_pengerjaan` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id_hasil`),
  KEY `idx_hasil_kuis` (`id_kuis`),
  CONSTRAINT `fk_hasil_kuis` FOREIGN KEY (`id_kuis`) REFERENCES `kuis` (`id_kuis`) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- DATA CONTOH (SEED DATA)
-- ============================================================

-- Akun Demo Guru (Password: guru123)
INSERT INTO `guru` (`id_guru`, `nama_lengkap`, `username`, `email`, `password`) VALUES
(1, 'Ibu Sari Wulandari, S.Pd.', 'guru_demo', 'guru@quizzykids.id', '$2y$10$Z6ploJM1k47UEff3l4wtF.mw9afLGuVH/houDSeHTTpgkCOBTRW0W'),
(2, 'Bapak Budi Santoso, S.Pd.', 'pak_budi', 'budi@quizzykids.id', '$2y$10$Z6ploJM1k47UEff3l4wtF.mw9afLGuVH/houDSeHTTpgkCOBTRW0W');

-- Data Kelas 1 - 6 SD
INSERT INTO `kelas` (`id_kelas`, `tingkat`, `nama_kelas`, `deskripsi`) VALUES
(1, 1, 'Kelas 1 SD', 'Belajar mengenal angka, huruf, dan lingkungan sekitar dengan cara menyenangkan.'),
(2, 2, 'Kelas 2 SD', 'Mengasah kemampuan berhitung dasar, membaca cerita, dan kebiasaan baik.'),
(3, 3, 'Kelas 3 SD', 'Perkalian, pembagian, energi alam, dan kosakata bahasa Inggris dasar.'),
(4, 4, 'Kelas 4 SD', 'Pecahan, gaya dan gerak, keragaman budaya Indonesia, dan tata bahasa.'),
(5, 5, 'Kelas 5 SD', 'Volume bangun ruang, sistem organ tubuh, sejarah perjuangan, dan bacaan aktif.'),
(6, 6, 'Kelas 6 SD', 'Persiapan ujian akhir SD dengan soal menantang di semua mata pelajaran.');

-- Data Mata Pelajaran (6 Kategori)
INSERT INTO `mata_pelajaran` (`id_mapel`, `nama_mapel`, `slug`, `ikon`, `warna`, `deskripsi`) VALUES
(1, 'Matematika', 'matematika', 'calculator', 'blue', 'Latihan berhitung, logika angka, geometri, dan pemecahan masalah.'),
(2, 'Bahasa Indonesia', 'bahasa-indonesia', 'book', 'green', 'Membaca pemahaman, ejaan baku, sinonim, antonim, dan puisi.'),
(3, 'Bahasa Inggris', 'bahasa-inggris', 'globe', 'yellow', 'Kosakata sehari-hari, percakapan sederhana, dan tata bahasa dasar.'),
(4, 'IPAS', 'ipas', 'microscope', 'teal', 'Ilmu Pengetahuan Alam dan Sosial tentang makhluk hidup, bumi, dan masyarakat.'),
(5, 'Pendidikan Pancasila', 'pendidikan-pancasila', 'shield', 'indigo', 'Nilai-nilai Pancasila, gotong royong, aturan, dan cinta tanah air.'),
(6, 'Pengetahuan Umum', 'pengetahuan-umum', 'sparkles', 'amber', 'Wawasan seru tentang dunia, pahlawan, flora fauna, dan fakta unik.');

-- Data Kuis Contoh (12 Kuis mencakup Kelas 1 s.d. 6 dan semua 6 Mata Pelajaran)
INSERT INTO `kuis` (`id_kuis`, `id_guru`, `id_kelas`, `id_mapel`, `judul`, `deskripsi`, `tingkat_kesulitan`, `is_active`) VALUES
(1, 1, 1, 1, 'Penjumlahan dan Pengurangan Ceria', 'Ayo berlatih menjumlahkan dan mengurangkan bilangan 1 sampai 20 dengan soal cerita seru!', 'Mudah', 1),
(2, 1, 1, 2, 'Mengenal Huruf dan Kata Benda', 'Latihan menyusun huruf dan mengenal nama benda di sekitar rumah dan sekolah.', 'Mudah', 1),
(3, 1, 2, 3, 'Animals & Fruits in English', 'Kenali nama-nama hewan lucu dan buah-buahan segar dalam Bahasa Inggris!', 'Mudah', 1),
(4, 1, 2, 5, 'Hidup Rukun di Rumah dan Sekolah', 'Belajar sikap saling menghormati, berbagi, dan menaati aturan bersama.', 'Mudah', 1),
(5, 1, 3, 1, 'Petualangan Perkalian & Pembagian', 'Asah kecepatan berhitung perkalian dan pembagian dasar untuk kelas 3 SD.', 'Sedang', 1),
(6, 1, 3, 4, 'Mengenal Wujud Benda & Makhluk Hidup', 'Pelajari ciri makhluk hidup serta benda padat, cair, dan gas di sekitar kita.', 'Mudah', 1),
(7, 2, 4, 4, 'Gaya, Energi, dan Keragaman Budaya', 'Eksplorasi gaya otot, gaya gravitasi, serta kekayaan budaya Nusantara.', 'Sedang', 1),
(8, 2, 4, 2, 'Ide Pokok Paragraf & Kata Baku', 'Temukan gagasan utama dalam bacaan dan kenali penulisan kata baku yang tepat.', 'Sedang', 1),
(9, 2, 5, 1, 'Pecahan, Skala, dan Bangun Ruang', 'Tantangan menghitung pecahan senilai, luas, dan volume kubus serta balok.', 'Sedang', 1),
(10, 2, 5, 6, 'Jelajah Nusantara & Fakta Dunia', 'Uji wawasanmu tentang ibu kota provinsi, gunung, samudra, dan tokoh terkenal.', 'Sedang', 1),
(11, 1, 6, 3, 'Daily Activities & Simple Tenses', 'Persiapan Bahasa Inggris kelas 6: vocabulary, simple present, dan reading.', 'Sulit', 1),
(12, 1, 6, 5, 'Pengamalan Pancasila & Persatuan Bangsa', 'Memahami makna sila Pancasila dalam kehidupan berbangsa dan bernegara.', 'Sulit', 1);

-- Soal Kuis 1 (Kelas 1 - Matematika)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(1, 'Ani memiliki 5 pensil warna. Ibu memberinya 4 pensil lagi. Berapa jumlah pensil Ani sekarang?', '7 pensil', '8 pensil', '9 pensil', '10 pensil', 'C', 1),
(1, 'Hasil dari 12 - 5 adalah ...', '6', '7', '8', '9', 'B', 2),
(1, 'Di atas meja ada 6 apel merah dan 3 apel hijau. Jumlah semua apel adalah ...', '8', '9', '10', '11', 'B', 3),
(1, 'Bilangan yang berada tepat di antara 14 dan 16 adalah ...', '13', '15', '17', '18', 'B', 4),
(1, 'Budi punya 10 kelereng, lalu diberikan kepada adiknya 3 buah. Sisa kelereng Budi adalah ...', '6', '7', '8', '5', 'B', 5);

-- Soal Kuis 2 (Kelas 1 - Bahasa Indonesia)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(2, 'Huruf vokal dalam kata "BUKU" adalah ...', 'B dan K', 'U dan U', 'B dan U', 'K dan U', 'B', 1),
(2, 'Benda yang biasa digunakan untuk menghapus tulisan pensil adalah ...', 'Penggaris', 'Rautan', 'Penghapus', 'Spidol', 'C', 2),
(2, 'Susunan huruf "L - O - B - A" jika dirangkai menjadi nama mainan adalah ...', 'LABO', 'BOLA', 'ALOB', 'OBAL', 'B', 3),
(2, 'Sebelum makan, sebaiknya kita selalu ...', 'Berdoa dan cuci tangan', 'Langsung tidur', 'Berlari-lari', 'Menonton TV', 'A', 4),
(2, 'Lawan kata dari "BESAR" adalah ...', 'Tinggi', 'Panjang', 'Kecil', 'Luas', 'C', 5);

-- Soal Kuis 3 (Kelas 2 - Bahasa Inggris)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(3, 'What is the English word for "Kucing"?', 'Dog', 'Cat', 'Bird', 'Fish', 'B', 1),
(3, 'Which one is a yellow fruit? (Manakah buah berwarna kuning?)', 'Banana', 'Strawberry', 'Grape', 'Watermelon', 'A', 2),
(3, '"Apple" in Indonesian means ...', 'Jeruk', 'Mangga', 'Apel', 'Semangka', 'C', 3),
(3, 'An animal that can swim in water is ...', 'Chicken', 'Rabbit', 'Fish', 'Monkey', 'C', 4),
(3, 'What color is a ripe tomato?', 'Blue', 'Red', 'Purple', 'Black', 'B', 5);

-- Soal Kuis 4 (Kelas 2 - Pendidikan Pancasila)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(4, 'Jika teman di kelas lupa membawa pensil, sikap kita yang baik adalah ...', 'Menertawakannya', 'Meminjamkan pensil yang kita punya', 'Membiarkannya saja', 'Menyembunyikan pensil kita', 'B', 1),
(4, 'Lambang sila pertama Pancasila "Ketuhanan Yang Maha Esa" adalah ...', 'Pohon Beringin', 'Rantai Emas', 'Bintang', 'Kepala Banteng', 'C', 2),
(4, 'Membersihkan ruang kelas bersama-sama disebut ...', 'Piket kelas / Gotong royong', 'Lomba lari', 'Ujian sekolah', 'Bermain bebas', 'A', 3),
(4, 'Ketika guru sedang menjelaskan pelajaran di depan kelas, kita harus ...', 'Berbicara dengan teman', 'Mendengarkan dengan tertib', 'Bermain mainan', 'Tidur di meja', 'B', 4),
(4, 'Warna bendera negara Indonesia adalah ...', 'Putih - Biru', 'Merah - Putih', 'Kuning - Hijau', 'Merah - Kuning', 'B', 5);

-- Soal Kuis 5 (Kelas 3 - Matematika)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(5, 'Hasil dari 7 x 6 adalah ...', '36', '42', '48', '49', 'B', 1),
(5, 'Ibu membeli 24 kue dan ingin membagikannya sama rata ke dalam 4 kotak. Setiap kotak berisi ... kue.', '5', '6', '7', '8', 'B', 2),
(5, 'Hasil dari 9 x 8 adalah ...', '64', '72', '81', '63', 'B', 3),
(5, 'Jika 35 : 5 = n, maka nilai n adalah ...', '6', '7', '8', '9', 'B', 4),
(5, 'Sebuah persegi memiliki panjang sisi 5 cm. Keliling persegi tersebut adalah ... cm.', '15', '20', '25', '10', 'B', 5);

-- Soal Kuis 6 (Kelas 3 - IPAS)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(6, 'Berikut ini yang merupakan salah satu ciri makhluk hidup adalah ...', 'Tidak pernah berubah', 'Membutuhkan makanan dan tumbuh', 'Selalu diam di tempat selamanya', 'Terbuat dari plastik', 'B', 1),
(6, 'Air minum yang berada di dalam gelas termasuk benda berwujud ...', 'Padat', 'Cair', 'Gas', 'Beku', 'B', 2),
(6, 'Tumbuhan hijau membuat makanannya sendiri dengan bantuan sinar matahari melalui proses ...', 'Respirasi', 'Fotosintesis', 'Penguapan', 'Pencernaan', 'B', 3),
(6, 'Udara yang kita hirup setiap hari merupakan benda berwujud ...', 'Padat', 'Cair', 'Gas', 'Keras', 'C', 4),
(6, 'Perubahan wujud dari es batu menjadi air cair disebut ...', 'Membeku', 'Menguap', 'Mencair', 'Menyublim', 'C', 5);

-- Soal Kuis 7 (Kelas 4 - IPAS)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(7, 'Buah mangga yang matang jatuh ke bawah menuju tanah karena adanya gaya ...', 'Gaya magnet', 'Gaya gravitasi bumi', 'Gaya pegas', 'Gaya listrik', 'B', 1),
(7, 'Alat musik Angklung berasal dari daerah ...', 'Jawa Barat', 'Bali', 'Sumatera Barat', 'Papua', 'A', 2),
(7, 'Perubahan energi yang terjadi pada setrika listrik adalah energi listrik menjadi energi ...', 'Gerak', 'Bunyi', 'Panas', 'Cahaya', 'C', 3),
(7, 'Gaya yang terjadi ketika dua permukaan benda saling bersentuhan dan menghambat gerak adalah gaya ...', 'Gesek', 'Otot', 'Pegas', 'Gravitasi', 'A', 4),
(7, 'Rumah adat Tongkonan berasal dari provinsi ...', 'Aceh', 'Sulawesi Selatan', 'Kalimantan Timur', 'Jawa Tengah', 'B', 5);

-- Soal Kuis 8 (Kelas 4 - Bahasa Indonesia)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(8, 'Kalimat utama yang menjadi inti pembahasan dalam sebuah paragraf disebut ...', 'Kalimat penjelas', 'Ide pokok / Gagasan utama', 'Judul karangan', 'Kata hubung', 'B', 1),
(8, 'Manakah penulisan kata baku yang benar sesuai KBBI?', 'Apotik', 'Apotek', 'Aktip', 'Praktek', 'B', 2),
(8, 'Sinonim atau persamaan kata dari "CERDAS" adalah ...', 'Malas', 'Pandai', 'Lambat', 'Lemah', 'B', 3),
(8, 'Tanda baca yang digunakan untuk mengakhiri kalimat tanya adalah ...', 'Titik (.)', 'Koma (,)', 'Tanda tanya (?)', 'Tanda seru (!)', 'C', 4),
(8, 'Kata hubung yang tepat untuk kalimat: "Rina rajin membaca ... wawasannya sangat luas." adalah ...', 'tetapi', 'sehingga', 'atau', 'sedangkan', 'B', 5);

-- Soal Kuis 9 (Kelas 5 - Matematika)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(9, 'Pecahan yang senilai dengan 1/2 adalah ...', '2/3', '3/6', '2/5', '4/6', 'B', 1),
(9, 'Hasil dari 1/4 + 2/4 adalah ...', '3/8', '3/4', '1/2', '2/4', 'B', 2),
(9, 'Sebuah kubus memiliki panjang rusuk 4 cm. Volume kubus tersebut adalah ... cm kubik.', '16', '32', '48', '64', 'D', 3),
(9, 'Sebuah balok memiliki panjang 6 cm, lebar 4 cm, dan tinggi 3 cm. Volume balok tersebut adalah ... cm kubik.', '24', '48', '72', '36', 'C', 4),
(9, 'Bentuk persen dari pecahan 3/4 adalah ...', '25%', '50%', '75%', '80%', 'C', 5);

-- Soal Kuis 10 (Kelas 5 - Pengetahuan Umum)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(10, 'Hari Pendidikan Nasional di Indonesia diperingati setiap tanggal ...', '17 Agustus', '2 Mei', '21 April', '10 November', 'B', 1),
(10, 'Bapak Pendidikan Nasional Indonesia yang terkenal dengan semboyan "Tut Wuri Handayani" adalah ...', 'Ir. Soekarno', 'Ki Hajar Dewantara', 'R.A. Kartini', 'Jenderal Sudirman', 'B', 2),
(10, 'Planet terbesar di dalam tata surya kita adalah ...', 'Mars', 'Bumi', 'Jupiter', 'Venus', 'C', 3),
(10, 'Samudra terluas di permukaan bumi adalah ...', 'Samudra Hindia', 'Samudra Atlantik', 'Samudra Pasifik', 'Samudra Arktik', 'C', 4),
(10, 'Komodo merupakan hewan langka endemik Indonesia yang berasal dari provinsi ...', 'Nusa Tenggara Timur', 'Bali', 'Papua Barat', 'Maluku', 'A', 5);

-- Soal Kuis 11 (Kelas 6 - Bahasa Inggris)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(11, 'She ... to school by bicycle every morning.', 'go', 'goes', 'going', 'went', 'B', 1),
(11, '"We are studying English in the classroom." What is the Indonesian translation?', 'Kami sedang bermain bola di lapangan.', 'Kami sedang belajar Bahasa Inggris di ruang kelas.', 'Mereka akan pergi ke perpustakaan.', 'Saya suka membaca buku cerita.', 'B', 2),
(11, 'Yesterday, Budi ... a new storybook at the bookstore.', 'buy', 'buys', 'bought', 'buying', 'C', 3),
(11, 'Choose the correct comparative form: "An elephant is ... than a cat."', 'big', 'bigger', 'biggest', 'more big', 'B', 4),
(11, '"Do you like playing chess?" - "Yes, I ..."', 'do', 'does', 'am', 'did', 'A', 5);

-- Soal Kuis 12 (Kelas 6 - Pendidikan Pancasila)
INSERT INTO `soal` (`id_kuis`, `pertanyaan`, `opsi_a`, `opsi_b`, `opsi_c`, `opsi_d`, `jawaban_benar`, `urutan`) VALUES
(12, 'Semboyan "Bhinneka Tunggal Ika" memiliki arti ...', 'Bersatu kita teguh', 'Berbeda-beda tetapi tetap satu jua', 'Maju terus pantang mundur', 'Adil dan makmur bersama', 'B', 1),
(12, 'Mengambil keputusan bersama melalui musyawarah untuk mufakat merupakan pengamalan Pancasila sila ke- ...', 'Dua', 'Tiga', 'Empat', 'Lima', 'C', 2),
(12, 'Menghormati teman yang berbeda agama saat beribadah merupakan pengamalan sila ke- ...', 'Satu', 'Dua', 'Tiga', 'Lima', 'A', 3),
(12, 'Berikut ini yang merupakan kewajiban seorang siswa di sekolah adalah ...', 'Mendapatkan nilai bagus', 'Menggunakan fasilitas perpustakaan', 'Mematuhi tata tertib sekolah dan belajar tekun', 'Mendapatkan bimbingan dari guru', 'C', 4),
(12, 'Sikap adil terhadap sesama dan tidak membeda-bedakan teman mencerminkan nilai sila ke- ...', 'Satu dan Tiga', 'Dua dan Lima', 'Empat saja', 'Tiga saja', 'B', 5);

-- Data Contoh Hasil Kuis
INSERT INTO `hasil_kuis` (`id_kuis`, `nama_siswa`, `skor`, `jumlah_benar`, `jumlah_salah`, `total_soal`, `persentase`, `tanggal_pengerjaan`) VALUES
(1, 'Alya Putri', 100, 5, 0, 5, 100.00, DATE_SUB(NOW(), INTERVAL 2 DAY)),
(1, 'Rafi Pratama', 80, 4, 1, 5, 80.00, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(3, 'Nadia Salsabila', 100, 5, 0, 5, 100.00, DATE_SUB(NOW(), INTERVAL 1 DAY)),
(5, 'Dimas Saputra', 80, 4, 1, 5, 80.00, DATE_SUB(NOW(), INTERVAL 12 HOUR)),
(7, 'Keysha Ananda', 100, 5, 0, 5, 100.00, DATE_SUB(NOW(), INTERVAL 6 HOUR)),
(10, 'Fajar Nugroho', 60, 3, 2, 5, 60.00, DATE_SUB(NOW(), INTERVAL 2 HOUR));
