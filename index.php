<?php
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/config/functions.php';

$pdo = getDB();

// Ambil daftar kelas 1-6 SD beserta jumlah kuis aktif
$kelasList = $pdo->query("
    SELECT k.*, COUNT(q.id_kuis) AS total_kuis
    FROM kelas k
    LEFT JOIN kuis q ON q.id_kelas = k.id_kelas AND q.is_active = 1
    GROUP BY k.id_kelas
    ORDER BY k.tingkat ASC
")->fetchAll();

// Ambil 6 kategori mata pelajaran beserta jumlah kuis aktif
$mapelList = $pdo->query("
    SELECT m.*, COUNT(q.id_kuis) AS total_kuis
    FROM mata_pelajaran m
    LEFT JOIN kuis q ON q.id_mapel = m.id_mapel AND q.is_active = 1
    GROUP BY m.id_mapel
    ORDER BY m.id_mapel ASC
")->fetchAll();

// Ambil daftar kuis populer (memiliki soal > 0)
$kuisPopuler = $pdo->query("
    SELECT q.id_kuis, q.judul, q.deskripsi, q.tingkat_kesulitan,
           k.nama_kelas, m.nama_mapel, m.warna,
           COUNT(DISTINCT s.id_soal) AS jumlah_soal,
           COUNT(DISTINCT h.id_hasil) AS jumlah_main
    FROM kuis q
    INNER JOIN kelas k ON q.id_kelas = k.id_kelas
    INNER JOIN mata_pelajaran m ON q.id_mapel = m.id_mapel
    INNER JOIN soal s ON s.id_kuis = q.id_kuis
    LEFT JOIN hasil_kuis h ON h.id_kuis = q.id_kuis
    WHERE q.is_active = 1
    GROUP BY q.id_kuis
    ORDER BY jumlah_main DESC, q.id_kuis ASC
    LIMIT 6
")->fetchAll();

$totalKuis = (int)$pdo->query("SELECT COUNT(*) FROM kuis WHERE is_active = 1")->fetchColumn();
$totalSoal = (int)$pdo->query("SELECT COUNT(*) FROM soal")->fetchColumn();

$pageTitle = 'Quizzy Kids - Belajar Jadi Lebih Seru!';
$activeMenu = 'beranda';
require_once __DIR__ . '/includes/header.php';
?>

<main>
    <!-- HERO SECTION -->
    <section class="hero-section">
        <div class="container hero-grid">
            <div>
                <div class="hero-pill">
                    <span>&#11088;</span> Platform Kuis Anak SD Kelas 1 - 6
                </div>
                <h1 class="hero-title">
                    Belajar Jadi Lebih Seru Bersama <span>Quizzy Kids!</span>
                </h1>
                <p class="hero-desc">
                    Jawab kuis interaktif penuh warna untuk semua mata pelajaran SD, kumpulkan bintang pencapaian, dan bantu guru mengevaluasi belajar siswa dengan mudah langsung lewat browser.
                </p>
                <div class="hero-buttons">
                    <a href="<?= e(url('kelas.php')) ?>" class="btn btn-lg btn-primary">Mulai Belajar</a>
                    <a href="<?= e(url('kategori.php')) ?>" class="btn btn-lg btn-yellow">Coba Kuis</a>
                </div>
                <div class="hero-stats">
                    <div class="hero-stat-item">
                        <span class="hero-stat-num">Kelas 1 - 6</span>
                        <span class="hero-stat-label">Jenjang SD Lengkap</span>
                    </div>
                    <div class="hero-stat-item">
                        <span class="hero-stat-num"><?= $totalKuis ?>+ Kuis</span>
                        <span class="hero-stat-label"><?= $totalSoal ?>+ Soal Pilihan</span>
                    </div>
                    <div class="hero-stat-item">
                        <span class="hero-stat-num">100% Gratis</span>
                        <span class="hero-stat-label">Tanpa Instal Aplikasi</span>
                    </div>
                </div>
            </div>

            <div class="hero-illustration-card" aria-hidden="true">
                <!-- Ilustrasi SVG Edukasi: Buku, Pensil, Bintang, Piala & Maskot Anak Ceria -->
                <svg viewBox="0 0 460 360" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="460" height="360" rx="24" fill="#EFF6FF"/>
                    <circle cx="380" cy="68" r="38" fill="#FEF08A"/>
                    <circle cx="72" cy="296" r="30" fill="#DCFCE7"/>

                    <!-- Bintang-bintang -->
                    <path d="M90 54L96 67L110 69L100 79L102 93L90 86L78 93L80 79L70 69L84 67L90 54Z" fill="#FACC15"/>
                    <path d="M398 250L403 260L414 262L406 270L408 281L398 276L388 281L390 270L382 262L393 260L398 250Z" fill="#FACC15"/>

                    <!-- Buku Terbuka -->
                    <rect x="85" y="198" width="140" height="96" rx="14" fill="#2563EB"/>
                    <rect x="235" y="198" width="140" height="96" rx="14" fill="#3B82F6"/>
                    <rect x="97" y="208" width="122" height="76" rx="8" fill="#FFFFFF"/>
                    <rect x="241" y="208" width="122" height="76" rx="8" fill="#F8FAFC"/>
                    <line x1="115" y1="230" x2="195" y2="230" stroke="#93C5FD" stroke-width="6" stroke-linecap="round"/>
                    <line x1="115" y1="248" x2="180" y2="248" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>
                    <line x1="258" y1="230" x2="340" y2="230" stroke="#86EFAC" stroke-width="6" stroke-linecap="round"/>
                    <line x1="258" y1="248" x2="322" y2="248" stroke="#CBD5E1" stroke-width="6" stroke-linecap="round"/>

                    <!-- Maskot Karakter Ceria -->
                    <circle cx="230" cy="128" r="56" fill="#FDE68A" stroke="#1E3A8A" stroke-width="4"/>
                    <!-- Topi Wisuda / Belajar -->
                    <polygon points="230,44 295,68 230,92 165,68" fill="#2563EB" stroke="#1E3A8A" stroke-width="3"/>
                    <rect x="200" y="82" width="60" height="16" rx="6" fill="#1D4ED8"/>
                    <line x1="286" y1="70" x2="286" y2="104" stroke="#FACC15" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="286" cy="108" r="6" fill="#FACC15"/>
                    <!-- Mata & Senyum -->
                    <circle cx="212" cy="128" r="6" fill="#0F172A"/>
                    <circle cx="248" cy="128" r="6" fill="#0F172A"/>
                    <circle cx="198" cy="140" r="7" fill="#FCA5A5" opacity="0.65"/>
                    <circle cx="262" cy="140" r="7" fill="#FCA5A5" opacity="0.65"/>
                    <path d="M214 146C220 156 240 156 246 146" stroke="#0F172A" stroke-width="4" stroke-linecap="round"/>

                    <!-- Pensil Kuning di kiri -->
                    <g transform="rotate(-18 68 156)">
                        <rect x="46" y="114" width="22" height="84" rx="6" fill="#FACC15" stroke="#1E3A8A" stroke-width="3"/>
                        <polygon points="46,198 68,198 57,218" fill="#FDE68A" stroke="#1E3A8A" stroke-width="3"/>
                        <rect x="46" y="106" width="22" height="14" rx="4" fill="#F472B6" stroke="#1E3A8A" stroke-width="3"/>
                    </g>

                    <!-- Piala Juara di kanan -->
                    <path d="M352 126H396V146C396 160 386 170 374 170C362 170 352 160 352 146V126Z" fill="#FACC15" stroke="#92400E" stroke-width="3"/>
                    <rect x="369" y="170" width="10" height="16" fill="#EAB308"/>
                    <rect x="357" y="186" width="34" height="10" rx="4" fill="#92400E"/>
                    <circle cx="374" cy="144" r="8" fill="#FEF08A"/>
                </svg>
            </div>
        </div>
    </section>

    <!-- PILIHAN KELAS 1 - 6 SD -->
    <section class="section section-alt">
        <div class="container">
            <div class="section-header">
                <span class="section-badge">Jenjang Sekolah Dasar</span>
                <h2 class="section-title">Pilih Kelasmu Sekarang</h2>
                <p class="section-subtitle">Materi dan tingkat kesulitan soal disesuaikan untuk siswa kelas 1 hingga kelas 6 SD.</p>
            </div>

            <div class="grades-grid">
                <?php foreach ($kelasList as $kelas): ?>
                    <a href="<?= e(url('kelas.php?kelas=' . $kelas['id_kelas'])) ?>" class="grade-card">
                        <div class="grade-badge-num grade-color-<?= (int)$kelas['tingkat'] ?>">
                            <?= (int)$kelas['tingkat'] ?>
                        </div>
                        <h3><?= e($kelas['nama_kelas']) ?></h3>
                        <span><?= (int)$kelas['total_kuis'] ?> Kuis Tersedia</span>
                    </a>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- KATEGORI MATA PELAJARAN -->
    <section class="section">
        <div class="container">
            <div class="section-header">
                <span class="section-badge">Mata Pelajaran</span>
                <h2 class="section-title">Jelajahi Kategori Kuis</h2>
                <p class="section-subtitle">Pilih mata pelajaran favoritmu dan langsung kerjakan kuis tanpa perlu login!</p>
            </div>

            <div class="subjects-grid">
                <?php foreach ($mapelList as $mapel): ?>
                    <a href="<?= e(url('kategori.php?mapel=' . $mapel['id_mapel'])) ?>" class="subject-card">
                        <div class="subject-icon theme-<?= e($mapel['warna']) ?>" aria-hidden="true">
                            <?= subjectIconSvg($mapel['ikon']) ?>
                        </div>
                        <div class="subject-body">
                            <h3><?= e($mapel['nama_mapel']) ?></h3>
                            <p><?= e($mapel['deskripsi']) ?></p>
                            <span class="subject-count"><?= (int)$mapel['total_kuis'] ?> Kuis</span>
                        </div>
                    </a>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- DAFTAR KUIS POPULER -->
    <section class="section section-alt">
        <div class="container">
            <div class="section-header">
                <span class="section-badge">Paling Sering Dimainkan</span>
                <h2 class="section-title">Daftar Kuis Populer</h2>
                <p class="section-subtitle">Yuk coba kuis pilihan yang seru ini dan lihat seberapa tinggi skormu!</p>
            </div>

            <div class="quizzes-grid">
                <?php foreach ($kuisPopuler as $kuis): ?>
                    <article class="quiz-card">
                        <div>
                            <div class="quiz-card-top">
                                <div class="quiz-tag-group">
                                    <span class="pill pill-blue"><?= e($kuis['nama_kelas']) ?></span>
                                    <span class="pill pill-slate"><?= e($kuis['nama_mapel']) ?></span>
                                </div>
                                <span class="pill <?= e(difficultyBadgeClass($kuis['tingkat_kesulitan'])) ?>">
                                    <?= e($kuis['tingkat_kesulitan']) ?>
                                </span>
                            </div>
                            <h3><?= e($kuis['judul']) ?></h3>
                            <p><?= e($kuis['deskripsi']) ?></p>
                        </div>

                        <div>
                            <div class="quiz-meta">
                                <span><?= (int)$kuis['jumlah_soal'] ?> Soal Pilihan Ganda</span>
                                <span><?= (int)$kuis['jumlah_main'] ?>x Dikerjakan</span>
                            </div>
                            <a href="<?= e(url('kuis.php?id=' . $kuis['id_kuis'])) ?>" class="btn btn-green btn-block">
                                Mulai Kuis
                            </a>
                        </div>
                    </article>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- CARA BERMAIN -->
    <section class="section" id="cara-bermain">
        <div class="container">
            <div class="section-header">
                <span class="section-badge">Mudah &amp; Cepat</span>
                <h2 class="section-title">Cara Bermain di Quizzy Kids</h2>
                <p class="section-subtitle">Cukup 4 langkah sederhana untuk mulai belajar sambil bermain!</p>
            </div>

            <div class="steps-grid">
                <div class="step-card">
                    <div class="step-num">1</div>
                    <h3>Pilih Kelas &amp; Mapel</h3>
                    <p>Tentukan kelasmu (1 - 6 SD) atau pilih langsung mata pelajaran yang ingin dilatih.</p>
                </div>
                <div class="step-card">
                    <div class="step-num">2</div>
                    <h3>Tulis Nama Panggilan</h3>
                    <p>Pengunjung dan siswa bisa langsung mencoba kuis tanpa login, cukup isi nama panggilan.</p>
                </div>
                <div class="step-card">
                    <div class="step-num">3</div>
                    <h3>Jawab Soal Interaktif</h3>
                    <p>Klik jawaban pilihan ganda dengan tombol besar dan lihat langsung apakah jawabanmu benar.</p>
                </div>
                <div class="step-card">
                    <div class="step-num">4</div>
                    <h3>Raih Bintang &amp; Skor</h3>
                    <p>Dapatkan nilai otomatis, pesan motivasi, dan badge bintang pencapaian di akhir kuis!</p>
                </div>
            </div>
        </div>
    </section>

    <!-- MANFAAT QUIZZY KIDS -->
    <section class="section section-alt">
        <div class="container">
            <div class="section-header">
                <span class="section-badge">Kenapa Quizzy Kids?</span>
                <h2 class="section-title">Manfaat untuk Siswa dan Guru SD</h2>
                <p class="section-subtitle">Dirancang agar kegiatan belajar mengajar di kelas maupun di rumah terasa lebih efektif.</p>
            </div>

            <div class="benefits-grid">
                <div class="benefit-card">
                    <div class="benefit-icon theme-blue">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M8 14s1.5 2 4 2 4-2 4-2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>
                    </div>
                    <h3>Belajar Tanpa Rasa Bosan</h3>
                    <p>Tampilan ceria dengan warna ramah anak, progress bar, dan umpan balik langsung membuat anak semangat berlatih.</p>
                </div>

                <div class="benefit-card">
                    <div class="benefit-icon theme-green">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
                    </div>
                    <h3>Evaluasi Guru Lebih Praktis</h3>
                    <p>Guru dapat membuat kuis, menambah soal pilihan ganda, mengedit materi, dan memantau hasil siswa dalam satu dashboard.</p>
                </div>

                <div class="benefit-card">
                    <div class="benefit-icon theme-yellow">
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    </div>
                    <h3>Aman &amp; Ramah Anak</h3>
                    <p>Dapat diakses langsung dari browser laptop, tablet, atau HP tanpa menginstal aplikasi dan tanpa meminta data sensitif anak.</p>
                </div>
            </div>
        </div>
    </section>
</main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
