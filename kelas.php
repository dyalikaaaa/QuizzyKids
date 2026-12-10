<?php
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/config/functions.php';

$pdo = getDB();

$selectedKelasId = isset($_GET['kelas']) ? (int)$_GET['kelas'] : 1;

// Ambil semua kelas 1-6
$kelasList = $pdo->query("
    SELECT k.*, COUNT(DISTINCT q.id_kuis) AS total_kuis
    FROM kelas k
    LEFT JOIN kuis q ON q.id_kelas = k.id_kelas AND q.is_active = 1
    GROUP BY k.id_kelas
    ORDER BY k.tingkat ASC
")->fetchAll();

// Validasi kelas terpilih
$activeKelas = null;
foreach ($kelasList as $k) {
    if ((int)$k['id_kelas'] === $selectedKelasId) {
        $activeKelas = $k;
        break;
    }
}
if (!$activeKelas && !empty($kelasList)) {
    $activeKelas = $kelasList[0];
    $selectedKelasId = (int)$activeKelas['id_kelas'];
}

// Ambil mata pelajaran yang memiliki kuis pada kelas terpilih (plus semua mapel agar siswa melihat gambaran lengkap)
$stmtMapel = $pdo->prepare("
    SELECT m.*,
           COUNT(DISTINCT CASE WHEN q.id_kelas = :kelas_id AND q.is_active = 1 THEN q.id_kuis END) AS jumlah_kuis_kelas
    FROM mata_pelajaran m
    LEFT JOIN kuis q ON q.id_mapel = m.id_mapel
    GROUP BY m.id_mapel
    ORDER BY m.id_mapel ASC
");
$stmtMapel->execute(['kelas_id' => $selectedKelasId]);
$mapelKelas = $stmtMapel->fetchAll();

// Filter opsional berdasarkan mata pelajaran di kelas tersebut
$selectedMapelId = isset($_GET['mapel']) ? (int)$_GET['mapel'] : 0;

$sqlKuis = "
    SELECT q.id_kuis, q.judul, q.deskripsi, q.tingkat_kesulitan,
           k.nama_kelas, m.nama_mapel, m.id_mapel,
           COUNT(DISTINCT s.id_soal) AS jumlah_soal
    FROM kuis q
    INNER JOIN kelas k ON q.id_kelas = k.id_kelas
    INNER JOIN mata_pelajaran m ON q.id_mapel = m.id_mapel
    INNER JOIN soal s ON s.id_kuis = q.id_kuis
    WHERE q.is_active = 1 AND q.id_kelas = :kelas_id
";
$params = ['kelas_id' => $selectedKelasId];

if ($selectedMapelId > 0) {
    $sqlKuis .= " AND q.id_mapel = :mapel_id";
    $params['mapel_id'] = $selectedMapelId;
}

$sqlKuis .= " GROUP BY q.id_kuis ORDER BY q.id_kuis ASC";
$stmtKuis = $pdo->prepare($sqlKuis);
$stmtKuis->execute($params);
$kuisList = $stmtKuis->fetchAll();

$pageTitle = 'Pilih Kelas SD - Quizzy Kids';
$activeMenu = 'beranda';
require_once __DIR__ . '/includes/header.php';
?>

<section class="page-banner">
    <div class="container">
        <h1>Pilih Kelas Belajar (Kelas 1 - 6 SD)</h1>
        <p>Klik kelasmu di bawah ini untuk melihat mata pelajaran dan daftar kuis yang sesuai.</p>
    </div>
</section>

<main class="section">
    <div class="container">
        <!-- Grid Pemilihan Kelas 1 - 6 -->
        <div class="grades-grid" style="margin-bottom: 40px;">
            <?php foreach ($kelasList as $kelas): ?>
                <a href="<?= e(url('kelas.php?kelas=' . $kelas['id_kelas'])) ?>"
                   class="grade-card <?= (int)$kelas['id_kelas'] === $selectedKelasId ? 'is-active' : '' ?>">
                    <div class="grade-badge-num grade-color-<?= (int)$kelas['tingkat'] ?>">
                        <?= (int)$kelas['tingkat'] ?>
                    </div>
                    <h3><?= e($kelas['nama_kelas']) ?></h3>
                    <span><?= (int)$kelas['total_kuis'] ?> Kuis</span>
                </a>
            <?php endforeach; ?>
        </div>

        <?php if ($activeKelas): ?>
            <div class="panel-card" style="margin-bottom: 32px;">
                <h2 style="margin-bottom: 6px;"><?= e($activeKelas['nama_kelas']) ?></h2>
                <p style="margin: 0; color: var(--slate-600);"><?= e($activeKelas['deskripsi']) ?></p>
            </div>
        <?php endif; ?>

        <!-- Mata Pelajaran di Kelas Terpilih -->
        <h2 style="margin-bottom: 16px;">Mata Pelajaran di <?= e($activeKelas['nama_kelas'] ?? 'Kelas Ini') ?></h2>
        <div class="filter-bar">
            <a href="<?= e(url('kelas.php?kelas=' . $selectedKelasId)) ?>"
               class="filter-chip <?= $selectedMapelId === 0 ? 'active' : '' ?>">
                Semua Mata Pelajaran
            </a>
            <?php foreach ($mapelKelas as $mapel): ?>
                <a href="<?= e(url('kelas.php?kelas=' . $selectedKelasId . '&mapel=' . $mapel['id_mapel'])) ?>"
                   class="filter-chip <?= $selectedMapelId === (int)$mapel['id_mapel'] ? 'active' : '' ?>">
                    <?= e($mapel['nama_mapel']) ?> (<?= (int)$mapel['jumlah_kuis_kelas'] ?>)
                </a>
            <?php endforeach; ?>
        </div>

        <!-- Daftar Kuis -->
        <?php if (empty($kuisList)): ?>
            <div class="empty-state">
                <h3>Belum Ada Kuis untuk Filter Ini</h3>
                <p>Guru dapat menambahkan kuis baru melalui Dashboard Guru, atau coba pilih mata pelajaran lain di atas.</p>
                <a href="<?= e(url('kategori.php')) ?>" class="btn btn-primary">Jelajahi Semua Kategori Kuis</a>
            </div>
        <?php else: ?>
            <div class="quizzes-grid">
                <?php foreach ($kuisList as $kuis): ?>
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
                                <span><?= (int)$kuis['jumlah_soal'] ?> Soal</span>
                                <span>Gratis &amp; Langsung Main</span>
                            </div>
                            <a href="<?= e(url('kuis.php?id=' . $kuis['id_kuis'])) ?>" class="btn btn-green btn-block">
                                Mulai Kuis
                            </a>
                        </div>
                    </article>
                <?php endforeach; ?>
            </div>
        <?php endif; ?>
    </div>
</main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
