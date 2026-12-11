/**
 * Data Statis Awal Quizzy Kids (hasil migrasi dari database/quizzy_kids_db.sql)
 * Digunakan sebagai seed data pertama kali ke LocalStorage agar berjalan tanpa backend PHP/MySQL.
 */
window.QUIZZY_SEED_DATA = (function () {
    const now = Date.now();
    const hourMs = 3600 * 1000;
    const dayMs = 24 * hourMs;

    return {
        // Catatan: Kredensial demo ini hanya untuk simulasi sisi klien di GitHub Pages (TIDAK aman untuk data rahasia).
        guru: [
            {
                id_guru: 1,
                nama_lengkap: 'Ibu Sari Wulandari, S.Pd.',
                username: 'guru_demo',
                email: 'guru@quizzykids.id',
                password_demo: 'guru123',
            },
            {
                id_guru: 2,
                nama_lengkap: 'Bapak Budi Santoso, S.Pd.',
                username: 'pak_budi',
                email: 'budi@quizzykids.id',
                password_demo: 'guru123',
            },
        ],

        kelas: [
            {
                id_kelas: 1,
                tingkat: 1,
                nama_kelas: 'Kelas 1 SD',
                deskripsi: 'Belajar mengenal angka, huruf, dan lingkungan sekitar dengan cara menyenangkan.',
            },
            {
                id_kelas: 2,
                tingkat: 2,
                nama_kelas: 'Kelas 2 SD',
                deskripsi: 'Mengasah kemampuan berhitung dasar, membaca cerita, dan kebiasaan baik.',
            },
            {
                id_kelas: 3,
                tingkat: 3,
                nama_kelas: 'Kelas 3 SD',
                deskripsi: 'Perkalian, pembagian, energi alam, dan kosakata bahasa Inggris dasar.',
            },
            {
                id_kelas: 4,
                tingkat: 4,
                nama_kelas: 'Kelas 4 SD',
                deskripsi: 'Pecahan, gaya dan gerak, keragaman budaya Indonesia, dan tata bahasa.',
            },
            {
                id_kelas: 5,
                tingkat: 5,
                nama_kelas: 'Kelas 5 SD',
                deskripsi: 'Volume bangun ruang, sistem organ tubuh, sejarah perjuangan, dan bacaan aktif.',
            },
            {
                id_kelas: 6,
                tingkat: 6,
                nama_kelas: 'Kelas 6 SD',
                deskripsi: 'Persiapan ujian akhir SD dengan soal menantang di semua mata pelajaran.',
            },
        ],

        mata_pelajaran: [
            {
                id_mapel: 1,
                nama_mapel: 'Matematika',
                slug: 'matematika',
                ikon: 'calculator',
                warna: 'blue',
                deskripsi: 'Latihan berhitung, logika angka, geometri, dan pemecahan masalah.',
            },
            {
                id_mapel: 2,
                nama_mapel: 'Bahasa Indonesia',
                slug: 'bahasa-indonesia',
                ikon: 'book',
                warna: 'green',
                deskripsi: 'Membaca pemahaman, ejaan baku, sinonim, antonim, dan puisi.',
            },
            {
                id_mapel: 3,
                nama_mapel: 'Bahasa Inggris',
                slug: 'bahasa-inggris',
                ikon: 'globe',
                warna: 'yellow',
                deskripsi: 'Kosakata sehari-hari, percakapan sederhana, dan tata bahasa dasar.',
            },
            {
                id_mapel: 4,
                nama_mapel: 'IPAS',
                slug: 'ipas',
                ikon: 'microscope',
                warna: 'teal',
                deskripsi: 'Ilmu Pengetahuan Alam dan Sosial tentang makhluk hidup, bumi, dan masyarakat.',
            },
            {
                id_mapel: 5,
                nama_mapel: 'Pendidikan Pancasila',
                slug: 'pendidikan-pancasila',
                ikon: 'shield',
                warna: 'indigo',
                deskripsi: 'Nilai-nilai Pancasila, gotong royong, aturan, dan cinta tanah air.',
            },
            {
                id_mapel: 6,
                nama_mapel: 'Pengetahuan Umum',
                slug: 'pengetahuan-umum',
                ikon: 'sparkles',
                warna: 'amber',
                deskripsi: 'Wawasan seru tentang dunia, pahlawan, flora fauna, dan fakta unik.',
            },
        ],

        kuis: [
            {
                id_kuis: 1,
                id_guru: 1,
                id_kelas: 1,
                id_mapel: 1,
                judul: 'Penjumlahan dan Pengurangan Ceria',
                deskripsi: 'Ayo berlatih menjumlahkan dan mengurangkan bilangan 1 sampai 20 dengan soal cerita seru!',
                tingkat_kesulitan: 'Mudah',
                is_active: 1,
                created_at: new Date(now - 7 * dayMs).toISOString(),
            },
            {
                id_kuis: 2,
                id_guru: 1,
                id_kelas: 1,
                id_mapel: 2,
                judul: 'Mengenal Huruf dan Kata Benda',
                deskripsi: 'Latihan menyusun huruf dan mengenal nama benda di sekitar rumah dan sekolah.',
                tingkat_kesulitan: 'Mudah',
                is_active: 1,
                created_at: new Date(now - 6 * dayMs).toISOString(),
            },
            {
                id_kuis: 3,
                id_guru: 1,
                id_kelas: 2,
                id_mapel: 3,
                judul: 'Animals & Fruits in English',
                deskripsi: 'Kenali nama-nama hewan lucu dan buah-buahan segar dalam Bahasa Inggris!',
                tingkat_kesulitan: 'Mudah',
                is_active: 1,
                created_at: new Date(now - 5 * dayMs).toISOString(),
            },
            {
                id_kuis: 4,
                id_guru: 1,
                id_kelas: 2,
                id_mapel: 5,
                judul: 'Hidup Rukun di Rumah dan Sekolah',
                deskripsi: 'Belajar sikap saling menghormati, berbagi, dan menaati aturan bersama.',
                tingkat_kesulitan: 'Mudah',
                is_active: 1,
                created_at: new Date(now - 4 * dayMs).toISOString(),
            },
            {
                id_kuis: 5,
                id_guru: 1,
                id_kelas: 3,
                id_mapel: 1,
                judul: 'Petualangan Perkalian & Pembagian',
                deskripsi: 'Asah kecepatan berhitung perkalian dan pembagian dasar untuk kelas 3 SD.',
                tingkat_kesulitan: 'Sedang',
                is_active: 1,
                created_at: new Date(now - 3 * dayMs).toISOString(),
            },
            {
                id_kuis: 6,
                id_guru: 1,
                id_kelas: 3,
                id_mapel: 4,
                judul: 'Mengenal Wujud Benda & Makhluk Hidup',
                deskripsi: 'Pelajari ciri makhluk hidup serta benda padat, cair, dan gas di sekitar kita.',
                tingkat_kesulitan: 'Mudah',
                is_active: 1,
                created_at: new Date(now - 3 * dayMs + hourMs).toISOString(),
            },
            {
                id_kuis: 7,
                id_guru: 2,
                id_kelas: 4,
                id_mapel: 4,
                judul: 'Gaya, Energi, dan Keragaman Budaya',
                deskripsi: 'Eksplorasi gaya otot, gaya gravitasi, serta kekayaan budaya Nusantara.',
                tingkat_kesulitan: 'Sedang',
                is_active: 1,
                created_at: new Date(now - 2 * dayMs).toISOString(),
            },
            {
                id_kuis: 8,
                id_guru: 2,
                id_kelas: 4,
                id_mapel: 2,
                judul: 'Ide Pokok Paragraf & Kata Baku',
                deskripsi: 'Temukan gagasan utama dalam bacaan dan kenali penulisan kata baku yang tepat.',
                tingkat_kesulitan: 'Sedang',
                is_active: 1,
                created_at: new Date(now - 2 * dayMs + hourMs).toISOString(),
            },
            {
                id_kuis: 9,
                id_guru: 2,
                id_kelas: 5,
                id_mapel: 1,
                judul: 'Pecahan, Skala, dan Bangun Ruang',
                deskripsi: 'Tantangan menghitung pecahan senilai, luas, dan volume kubus serta balok.',
                tingkat_kesulitan: 'Sedang',
                is_active: 1,
                created_at: new Date(now - 1 * dayMs).toISOString(),
            },
            {
                id_kuis: 10,
                id_guru: 2,
                id_kelas: 5,
                id_mapel: 6,
                judul: 'Jelajah Nusantara & Fakta Dunia',
                deskripsi: 'Uji wawasanmu tentang ibu kota provinsi, gunung, samudra, dan tokoh terkenal.',
                tingkat_kesulitan: 'Sedang',
                is_active: 1,
                created_at: new Date(now - 1 * dayMs + hourMs).toISOString(),
            },
            {
                id_kuis: 11,
                id_guru: 1,
                id_kelas: 6,
                id_mapel: 3,
                judul: 'Daily Activities & Simple Tenses',
                deskripsi: 'Persiapan Bahasa Inggris kelas 6: vocabulary, simple present, dan reading.',
                tingkat_kesulitan: 'Sulit',
                is_active: 1,
                created_at: new Date(now - 12 * hourMs).toISOString(),
            },
            {
                id_kuis: 12,
                id_guru: 1,
                id_kelas: 6,
                id_mapel: 5,
                judul: 'Pengamalan Pancasila & Persatuan Bangsa',
                deskripsi: 'Memahami makna sila Pancasila dalam kehidupan berbangsa dan bernegara.',
                tingkat_kesulitan: 'Sulit',
                is_active: 1,
                created_at: new Date(now - 6 * hourMs).toISOString(),
            },
        ],

        soal: [
            // Soal Kuis 1 (Kelas 1 - Matematika)
            { id_soal: 1, id_kuis: 1, pertanyaan: 'Ani memiliki 5 pensil warna. Ibu memberinya 4 pensil lagi. Berapa jumlah pensil Ani sekarang?', opsi_a: '7 pensil', opsi_b: '8 pensil', opsi_c: '9 pensil', opsi_d: '10 pensil', jawaban_benar: 'C', urutan: 1 },
            { id_soal: 2, id_kuis: 1, pertanyaan: 'Hasil dari 12 - 5 adalah ...', opsi_a: '6', opsi_b: '7', opsi_c: '8', opsi_d: '9', jawaban_benar: 'B', urutan: 2 },
            { id_soal: 3, id_kuis: 1, pertanyaan: 'Di atas meja ada 6 apel merah dan 3 apel hijau. Jumlah semua apel adalah ...', opsi_a: '8', opsi_b: '9', opsi_c: '10', opsi_d: '11', jawaban_benar: 'B', urutan: 3 },
            { id_soal: 4, id_kuis: 1, pertanyaan: 'Bilangan yang berada tepat di antara 14 dan 16 adalah ...', opsi_a: '13', opsi_b: '15', opsi_c: '17', opsi_d: '18', jawaban_benar: 'B', urutan: 4 },
            { id_soal: 5, id_kuis: 1, pertanyaan: 'Budi punya 10 kelereng, lalu diberikan kepada adiknya 3 buah. Sisa kelereng Budi adalah ...', opsi_a: '6', opsi_b: '7', opsi_c: '8', opsi_d: '5', jawaban_benar: 'B', urutan: 5 },

            // Soal Kuis 2 (Kelas 1 - Bahasa Indonesia)
            { id_soal: 6, id_kuis: 2, pertanyaan: 'Huruf vokal dalam kata "BUKU" adalah ...', opsi_a: 'B dan K', opsi_b: 'U dan U', opsi_c: 'B dan U', opsi_d: 'K dan U', jawaban_benar: 'B', urutan: 1 },
            { id_soal: 7, id_kuis: 2, pertanyaan: 'Benda yang biasa digunakan untuk menghapus tulisan pensil adalah ...', opsi_a: 'Penggaris', opsi_b: 'Rautan', opsi_c: 'Penghapus', opsi_d: 'Spidol', jawaban_benar: 'C', urutan: 2 },
            { id_soal: 8, id_kuis: 2, pertanyaan: 'Susunan huruf "L - O - B - A" jika dirangkai menjadi nama mainan adalah ...', opsi_a: 'LABO', opsi_b: 'BOLA', opsi_c: 'ALOB', opsi_d: 'OBAL', jawaban_benar: 'B', urutan: 3 },
            { id_soal: 9, id_kuis: 2, pertanyaan: 'Sebelum makan, sebaiknya kita selalu ...', opsi_a: 'Berdoa dan cuci tangan', opsi_b: 'Langsung tidur', opsi_c: 'Berlari-lari', opsi_d: 'Menonton TV', jawaban_benar: 'A', urutan: 4 },
            { id_soal: 10, id_kuis: 2, pertanyaan: 'Lawan kata dari "BESAR" adalah ...', opsi_a: 'Tinggi', opsi_b: 'Panjang', opsi_c: 'Kecil', opsi_d: 'Luas', jawaban_benar: 'C', urutan: 5 },

            // Soal Kuis 3 (Kelas 2 - Bahasa Inggris)
            { id_soal: 11, id_kuis: 3, pertanyaan: 'What is the English word for "Kucing"?', opsi_a: 'Dog', opsi_b: 'Cat', opsi_c: 'Bird', opsi_d: 'Fish', jawaban_benar: 'B', urutan: 1 },
            { id_soal: 12, id_kuis: 3, pertanyaan: 'Which one is a yellow fruit? (Manakah buah berwarna kuning?)', opsi_a: 'Banana', opsi_b: 'Strawberry', opsi_c: 'Grape', opsi_d: 'Watermelon', jawaban_benar: 'A', urutan: 2 },
            { id_soal: 13, id_kuis: 3, pertanyaan: '"Apple" in Indonesian means ...', opsi_a: 'Jeruk', opsi_b: 'Mangga', opsi_c: 'Apel', opsi_d: 'Semangka', jawaban_benar: 'C', urutan: 3 },
            { id_soal: 14, id_kuis: 3, pertanyaan: 'An animal that can swim in water is ...', opsi_a: 'Chicken', opsi_b: 'Rabbit', opsi_c: 'Fish', opsi_d: 'Monkey', jawaban_benar: 'C', urutan: 4 },
            { id_soal: 15, id_kuis: 3, pertanyaan: 'What color is a ripe tomato?', opsi_a: 'Blue', opsi_b: 'Red', opsi_c: 'Purple', opsi_d: 'Black', jawaban_benar: 'B', urutan: 5 },

            // Soal Kuis 4 (Kelas 2 - Pendidikan Pancasila)
            { id_soal: 16, id_kuis: 4, pertanyaan: 'Jika teman di kelas lupa membawa pensil, sikap kita yang baik adalah ...', opsi_a: 'Menertawakannya', opsi_b: 'Meminjamkan pensil yang kita punya', opsi_c: 'Membiarkannya saja', opsi_d: 'Menyembunyikan pensil kita', jawaban_benar: 'B', urutan: 1 },
            { id_soal: 17, id_kuis: 4, pertanyaan: 'Lambang sila pertama Pancasila "Ketuhanan Yang Maha Esa" adalah ...', opsi_a: 'Pohon Beringin', opsi_b: 'Rantai Emas', opsi_c: 'Bintang', opsi_d: 'Kepala Banteng', jawaban_benar: 'C', urutan: 2 },
            { id_soal: 18, id_kuis: 4, pertanyaan: 'Membersihkan ruang kelas bersama-sama disebut ...', opsi_a: 'Piket kelas / Gotong royong', opsi_b: 'Lomba lari', opsi_c: 'Ujian sekolah', opsi_d: 'Bermain bebas', jawaban_benar: 'A', urutan: 3 },
            { id_soal: 19, id_kuis: 4, pertanyaan: 'Ketika guru sedang menjelaskan pelajaran di depan kelas, kita harus ...', opsi_a: 'Berbicara dengan teman', opsi_b: 'Mendengarkan dengan tertib', opsi_c: 'Bermain mainan', opsi_d: 'Tidur di meja', jawaban_benar: 'B', urutan: 4 },
            { id_soal: 20, id_kuis: 4, pertanyaan: 'Warna bendera negara Indonesia adalah ...', opsi_a: 'Putih - Biru', opsi_b: 'Merah - Putih', opsi_c: 'Kuning - Hijau', opsi_d: 'Merah - Kuning', jawaban_benar: 'B', urutan: 5 },

            // Soal Kuis 5 (Kelas 3 - Matematika)
            { id_soal: 21, id_kuis: 5, pertanyaan: 'Hasil dari 7 x 6 adalah ...', opsi_a: '36', opsi_b: '42', opsi_c: '48', opsi_d: '49', jawaban_benar: 'B', urutan: 1 },
            { id_soal: 22, id_kuis: 5, pertanyaan: 'Ibu membeli 24 kue dan ingin membagikannya sama rata ke dalam 4 kotak. Setiap kotak berisi ... kue.', opsi_a: '5', opsi_b: '6', opsi_c: '7', opsi_d: '8', jawaban_benar: 'B', urutan: 2 },
            { id_soal: 23, id_kuis: 5, pertanyaan: 'Hasil dari 9 x 8 adalah ...', opsi_a: '64', opsi_b: '72', opsi_c: '81', opsi_d: '63', jawaban_benar: 'B', urutan: 3 },
            { id_soal: 24, id_kuis: 5, pertanyaan: 'Jika 35 : 5 = n, maka nilai n adalah ...', opsi_a: '6', opsi_b: '7', opsi_c: '8', opsi_d: '9', jawaban_benar: 'B', urutan: 4 },
            { id_soal: 25, id_kuis: 5, pertanyaan: 'Sebuah persegi memiliki panjang sisi 5 cm. Keliling persegi tersebut adalah ... cm.', opsi_a: '15', opsi_b: '20', opsi_c: '25', opsi_d: '10', jawaban_benar: 'B', urutan: 5 },

            // Soal Kuis 6 (Kelas 3 - IPAS)
            { id_soal: 26, id_kuis: 6, pertanyaan: 'Berikut ini yang merupakan salah satu ciri makhluk hidup adalah ...', opsi_a: 'Tidak pernah berubah', opsi_b: 'Membutuhkan makanan dan tumbuh', opsi_c: 'Selalu diam di tempat selamanya', opsi_d: 'Terbuat dari plastik', jawaban_benar: 'B', urutan: 1 },
            { id_soal: 27, id_kuis: 6, pertanyaan: 'Air minum yang berada di dalam gelas termasuk benda berwujud ...', opsi_a: 'Padat', opsi_b: 'Cair', opsi_c: 'Gas', opsi_d: 'Beku', jawaban_benar: 'B', urutan: 2 },
            { id_soal: 28, id_kuis: 6, pertanyaan: 'Tumbuhan hijau membuat makanannya sendiri dengan bantuan sinar matahari melalui proses ...', opsi_a: 'Respirasi', opsi_b: 'Fotosintesis', opsi_c: 'Penguapan', opsi_d: 'Pencernaan', jawaban_benar: 'B', urutan: 3 },
            { id_soal: 29, id_kuis: 6, pertanyaan: 'Udara yang kita hirup setiap hari merupakan benda berwujud ...', opsi_a: 'Padat', opsi_b: 'Cair', opsi_c: 'Gas', opsi_d: 'Keras', jawaban_benar: 'C', urutan: 4 },
            { id_soal: 30, id_kuis: 6, pertanyaan: 'Perubahan wujud dari es batu menjadi air cair disebut ...', opsi_a: 'Membeku', opsi_b: 'Menguap', opsi_c: 'Mencair', opsi_d: 'Menyublim', jawaban_benar: 'C', urutan: 5 },

            // Soal Kuis 7 (Kelas 4 - IPAS)
            { id_soal: 31, id_kuis: 7, pertanyaan: 'Buah mangga yang matang jatuh ke bawah menuju tanah karena adanya gaya ...', opsi_a: 'Gaya magnet', opsi_b: 'Gaya gravitasi bumi', opsi_c: 'Gaya pegas', opsi_d: 'Gaya listrik', jawaban_benar: 'B', urutan: 1 },
            { id_soal: 32, id_kuis: 7, pertanyaan: 'Alat musik Angklung berasal dari daerah ...', opsi_a: 'Jawa Barat', opsi_b: 'Bali', opsi_c: 'Sumatera Barat', opsi_d: 'Papua', jawaban_benar: 'A', urutan: 2 },
            { id_soal: 33, id_kuis: 7, pertanyaan: 'Perubahan energi yang terjadi pada setrika listrik adalah energi listrik menjadi energi ...', opsi_a: 'Gerak', opsi_b: 'Bunyi', opsi_c: 'Panas', opsi_d: 'Cahaya', jawaban_benar: 'C', urutan: 3 },
            { id_soal: 34, id_kuis: 7, pertanyaan: 'Gaya yang terjadi ketika dua permukaan benda saling bersentuhan dan menghambat gerak adalah gaya ...', opsi_a: 'Gesek', opsi_b: 'Otot', opsi_c: 'Pegas', opsi_d: 'Gravitasi', jawaban_benar: 'A', urutan: 4 },
            { id_soal: 35, id_kuis: 7, pertanyaan: 'Rumah adat Tongkonan berasal dari provinsi ...', opsi_a: 'Aceh', opsi_b: 'Sulawesi Selatan', opsi_c: 'Kalimantan Timur', opsi_d: 'Jawa Tengah', jawaban_benar: 'B', urutan: 5 },

            // Soal Kuis 8 (Kelas 4 - Bahasa Indonesia)
            { id_soal: 36, id_kuis: 8, pertanyaan: 'Kalimat utama yang menjadi inti pembahasan dalam sebuah paragraf disebut ...', opsi_a: 'Kalimat penjelas', opsi_b: 'Ide pokok / Gagasan utama', opsi_c: 'Judul karangan', opsi_d: 'Kata hubung', jawaban_benar: 'B', urutan: 1 },
            { id_soal: 37, id_kuis: 8, pertanyaan: 'Manakah penulisan kata baku yang benar sesuai KBBI?', opsi_a: 'Apotik', opsi_b: 'Apotek', opsi_c: 'Aktip', opsi_d: 'Praktek', jawaban_benar: 'B', urutan: 2 },
            { id_soal: 38, id_kuis: 8, pertanyaan: 'Sinonim atau persamaan kata dari "CERDAS" adalah ...', opsi_a: 'Malas', opsi_b: 'Pandai', opsi_c: 'Lambat', opsi_d: 'Lemah', jawaban_benar: 'B', urutan: 3 },
            { id_soal: 39, id_kuis: 8, pertanyaan: 'Tanda baca yang digunakan untuk mengakhiri kalimat tanya adalah ...', opsi_a: 'Titik (.)', opsi_b: 'Koma (,)', opsi_c: 'Tanda tanya (?)', opsi_d: 'Tanda seru (!)', jawaban_benar: 'C', urutan: 4 },
            { id_soal: 40, id_kuis: 8, pertanyaan: 'Kata hubung yang tepat untuk kalimat: "Rina rajin membaca ... wawasannya sangat luas." adalah ...', opsi_a: 'tetapi', opsi_b: 'sehingga', opsi_c: 'atau', opsi_d: 'sedangkan', jawaban_benar: 'B', urutan: 5 },

            // Soal Kuis 9 (Kelas 5 - Matematika)
            { id_soal: 41, id_kuis: 9, pertanyaan: 'Pecahan yang senilai dengan 1/2 adalah ...', opsi_a: '2/3', opsi_b: '3/6', opsi_c: '2/5', opsi_d: '4/6', jawaban_benar: 'B', urutan: 1 },
            { id_soal: 42, id_kuis: 9, pertanyaan: 'Hasil dari 1/4 + 2/4 adalah ...', opsi_a: '3/8', opsi_b: '3/4', opsi_c: '1/2', opsi_d: '2/4', jawaban_benar: 'B', urutan: 2 },
            { id_soal: 43, id_kuis: 9, pertanyaan: 'Sebuah kubus memiliki panjang rusuk 4 cm. Volume kubus tersebut adalah ... cm kubik.', opsi_a: '16', opsi_b: '32', opsi_c: '48', opsi_d: '64', jawaban_benar: 'D', urutan: 3 },
            { id_soal: 44, id_kuis: 9, pertanyaan: 'Sebuah balok memiliki panjang 6 cm, lebar 4 cm, dan tinggi 3 cm. Volume balok tersebut adalah ... cm kubik.', opsi_a: '24', opsi_b: '48', opsi_c: '72', opsi_d: '36', jawaban_benar: 'C', urutan: 4 },
            { id_soal: 45, id_kuis: 9, pertanyaan: 'Bentuk persen dari pecahan 3/4 adalah ...', opsi_a: '25%', opsi_b: '50%', opsi_c: '75%', opsi_d: '80%', jawaban_benar: 'C', urutan: 5 },

            // Soal Kuis 10 (Kelas 5 - Pengetahuan Umum)
            { id_soal: 46, id_kuis: 10, pertanyaan: 'Hari Pendidikan Nasional di Indonesia diperingati setiap tanggal ...', opsi_a: '17 Agustus', opsi_b: '2 Mei', opsi_c: '21 April', opsi_d: '10 November', jawaban_benar: 'B', urutan: 1 },
            { id_soal: 47, id_kuis: 10, pertanyaan: 'Bapak Pendidikan Nasional Indonesia yang terkenal dengan semboyan "Tut Wuri Handayani" adalah ...', opsi_a: 'Ir. Soekarno', opsi_b: 'Ki Hajar Dewantara', opsi_c: 'R.A. Kartini', opsi_d: 'Jenderal Sudirman', jawaban_benar: 'B', urutan: 2 },
            { id_soal: 48, id_kuis: 10, pertanyaan: 'Planet terbesar di dalam tata surya kita adalah ...', opsi_a: 'Mars', opsi_b: 'Bumi', opsi_c: 'Jupiter', opsi_d: 'Venus', jawaban_benar: 'C', urutan: 3 },
            { id_soal: 49, id_kuis: 10, pertanyaan: 'Samudra terluas di permukaan bumi adalah ...', opsi_a: 'Samudra Hindia', opsi_b: 'Samudra Atlantik', opsi_c: 'Samudra Pasifik', opsi_d: 'Samudra Arktik', jawaban_benar: 'C', urutan: 4 },
            { id_soal: 50, id_kuis: 10, pertanyaan: 'Komodo merupakan hewan langka endemik Indonesia yang berasal dari provinsi ...', opsi_a: 'Nusa Tenggara Timur', opsi_b: 'Bali', opsi_c: 'Papua Barat', opsi_d: 'Maluku', jawaban_benar: 'A', urutan: 5 },

            // Soal Kuis 11 (Kelas 6 - Bahasa Inggris)
            { id_soal: 51, id_kuis: 11, pertanyaan: 'She ... to school by bicycle every morning.', opsi_a: 'go', opsi_b: 'goes', opsi_c: 'going', opsi_d: 'went', jawaban_benar: 'B', urutan: 1 },
            { id_soal: 52, id_kuis: 11, pertanyaan: '"We are studying English in the classroom." What is the Indonesian translation?', opsi_a: 'Kami sedang bermain bola di lapangan.', opsi_b: 'Kami sedang belajar Bahasa Inggris di ruang kelas.', opsi_c: 'Mereka akan pergi ke perpustakaan.', opsi_d: 'Saya suka membaca buku cerita.', jawaban_benar: 'B', urutan: 2 },
            { id_soal: 53, id_kuis: 11, pertanyaan: 'Yesterday, Budi ... a new storybook at the bookstore.', opsi_a: 'buy', opsi_b: 'buys', opsi_c: 'bought', opsi_d: 'buying', jawaban_benar: 'C', urutan: 3 },
            { id_soal: 54, id_kuis: 11, pertanyaan: 'Choose the correct comparative form: "An elephant is ... than a cat."', opsi_a: 'big', opsi_b: 'bigger', opsi_c: 'biggest', opsi_d: 'more big', jawaban_benar: 'B', urutan: 4 },
            { id_soal: 55, id_kuis: 11, pertanyaan: '"Do you like playing chess?" - "Yes, I ..."', opsi_a: 'do', opsi_b: 'does', opsi_c: 'am', opsi_d: 'did', jawaban_benar: 'A', urutan: 5 },

            // Soal Kuis 12 (Kelas 6 - Pendidikan Pancasila)
            { id_soal: 56, id_kuis: 12, pertanyaan: 'Semboyan "Bhinneka Tunggal Ika" memiliki arti ...', opsi_a: 'Bersatu kita teguh', opsi_b: 'Berbeda-beda tetapi tetap satu jua', opsi_c: 'Maju terus pantang mundur', opsi_d: 'Adil dan makmur bersama', jawaban_benar: 'B', urutan: 1 },
            { id_soal: 57, id_kuis: 12, pertanyaan: 'Mengambil keputusan bersama melalui musyawarah untuk mufakat merupakan pengamalan Pancasila sila ke- ...', opsi_a: 'Dua', opsi_b: 'Tiga', opsi_c: 'Empat', opsi_d: 'Lima', jawaban_benar: 'C', urutan: 2 },
            { id_soal: 58, id_kuis: 12, pertanyaan: 'Menghormati teman yang berbeda agama saat beribadah merupakan pengamalan sila ke- ...', opsi_a: 'Satu', opsi_b: 'Dua', opsi_c: 'Tiga', opsi_d: 'Lima', jawaban_benar: 'A', urutan: 3 },
            { id_soal: 59, id_kuis: 12, pertanyaan: 'Berikut ini yang merupakan kewajiban seorang siswa di sekolah adalah ...', opsi_a: 'Mendapatkan nilai bagus', opsi_b: 'Menggunakan fasilitas perpustakaan', opsi_c: 'Mematuhi tata tertib sekolah dan belajar tekun', opsi_d: 'Mendapatkan bimbingan dari guru', jawaban_benar: 'C', urutan: 4 },
            { id_soal: 60, id_kuis: 12, pertanyaan: 'Sikap adil terhadap sesama dan tidak membeda-bedakan teman mencerminkan nilai sila ke- ...', opsi_a: 'Satu dan Tiga', opsi_b: 'Dua dan Lima', opsi_c: 'Empat saja', opsi_d: 'Tiga saja', jawaban_benar: 'B', urutan: 5 },
        ],

        hasil_kuis: [
            { id_hasil: 1, id_kuis: 1, nama_siswa: 'Alya Putri', skor: 100, jumlah_benar: 5, jumlah_salah: 0, total_soal: 5, persentase: 100, tanggal_pengerjaan: new Date(now - 2 * dayMs).toISOString() },
            { id_hasil: 2, id_kuis: 1, nama_siswa: 'Rafi Pratama', skor: 80, jumlah_benar: 4, jumlah_salah: 1, total_soal: 5, persentase: 80, tanggal_pengerjaan: new Date(now - 1 * dayMs).toISOString() },
            { id_hasil: 3, id_kuis: 3, nama_siswa: 'Nadia Salsabila', skor: 100, jumlah_benar: 5, jumlah_salah: 0, total_soal: 5, persentase: 100, tanggal_pengerjaan: new Date(now - 1 * dayMs + 2 * hourMs).toISOString() },
            { id_hasil: 4, id_kuis: 5, nama_siswa: 'Dimas Saputra', skor: 80, jumlah_benar: 4, jumlah_salah: 1, total_soal: 5, persentase: 80, tanggal_pengerjaan: new Date(now - 12 * hourMs).toISOString() },
            { id_hasil: 5, id_kuis: 7, nama_siswa: 'Keysha Ananda', skor: 100, jumlah_benar: 5, jumlah_salah: 0, total_soal: 5, persentase: 100, tanggal_pengerjaan: new Date(now - 6 * hourMs).toISOString() },
            { id_hasil: 6, id_kuis: 10, nama_siswa: 'Fajar Nugroho', skor: 60, jumlah_benar: 3, jumlah_salah: 2, total_soal: 5, persentase: 60, tanggal_pengerjaan: new Date(now - 2 * hourMs).toISOString() },
        ],
    };
})();
