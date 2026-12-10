<?php
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/config/functions.php';

$pdo = getDB();

$selectedMapelId = isset($_GET['mapel']) ? (int)$_GET['mapel'] : 0;
$selectedKelasId = isset($_GET['kelas']) ? (int)$_GET['kelas'] : 0;

$mapelList = $pdo->query("
    SELECT m.*, COUNT(DISTINCT q.id_kuis) AS total_kuis
    FROM mata_pelajaran m
    LEFT JOIN kuis q ON q.id_mapel = m.id_mapel AND q.is_active = 1
    GROUP BY m.id_mapel
    ORDER BY m.id_mapel ASC
")->fetchAll();

$kelasList = $pdo->query("SELECT id_kelas, nama_kelas FROM kelas ORDER BY tingkat ASC")->fetchAll();

$sql = "
    SELECT q.id_kuis, q.judul, q.deskripsi, q.tingkat_kesulitan,
           k.nama_kelas, m.nama_mapel,
           COUNT(DISTINCT s.id_soal) AS jumlah_soal
    FROM kuis q
    INNER JOIN kelas k ON q.id_kelas = k.id_kelas
    INNER JOIN mata_pelajaran m ON q.id_mapel = m.id_mapel
    INNER JOIN soal s ON s.id_kuis = q.id_kuis
    WHERE q.is_active = 1
";
$params = [];

if ($selectedMapelId > 0) {
    $sql .= " AND q.id_mapel = :mapel_id";
    $params['mapel_id'] = $selectedMapelId;
}
if ($selectedKelasId > 0) {
    $sql .= " AND q.id_kelas = :kelas_id";
    $params['kelas_id'] = $selectedKelasId;
}

$sql .= " GROUP BY q.id_kuis ORDER BY k.tingkat ASC, q.id_kuis ASC";
$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$kuisList = $stmt->fetchAll();

$pageTitle = 'Kategori Kuis - Quizzy Kids';
$activeMenu = 'kategori';
require_once __DIR__ . '/includes/header.php';
?>

<section class="page-banner">
    <div class="container">
        <h1>Kategori Kuis Pelajaran SD</h1>
        <p>Pilih kategori mata pelajaran atau filter kelas untuk menemukan kuis yang ingin kamu coba!</p>
    </div>
</section>

<main class="section">
    <div class="container">
        <!-- Kartu 6 Kategori Mata Pelajaran -->
        <div class="subjects-grid" style="margin-bottom: 36px;">
            <?php foreach ($mapelList as $mapel): ?>
                <a href="<?= e(url('kategori.php?mapel=' . $mapel['id_mapel'] . ($selectedKelasId ? '&kelas=' . $selectedKelasId : ''))) ?>"
                   class="subject-card"
                   style="<?= $selectedMapelId === (int)$mapel['id_mapel'] ? 'border-color: var(--blue-600); background: var(--blue-50);' : '' ?>">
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

        <!-- Filter Kelas -->
        <div class="filter-bar">
            <a href="<?= e(url('kategori.php' . ($selectedMapelId ? '?mapel=' . $selectedMapelId : ''))) ?>"
               class="filter-chip <?= $selectedKelasId === 0 ? 'active' : '' ?>">
                Semua Kelas
            </a>
            <?php foreach ($kelasList as $kelas): ?>
                <a href="<?= e(url('kategori.php?kelas=' . $kelas['id_kelas'] . ($selectedMapelId ? '&mapel=' . $selectedMapelId : ''))) ?>"
                   class="filter-chip <?= $selectedKelasId === (int)$kelas['id_kelas'] ? 'active' : '' ?>">
                    <?= e($kelas['nama_kelas']) ?>
                </a>
            <?php endforeach; ?>
            <?php if ($selectedMapelId > 0 || $selectedKelasId > 0): ?>
                <a href="<?= e(url('kategori.php')) ?>" class="filter-chip" style="border-color: var(--yellow-500); color: #92400E;">
                    Reset Filter
                </a>
            <?php endif; ?>
        </div>

        <!-- Daftar Kuis -->
        <?php if (empty($kuisList)): ?>
            <div class="empty-state">
                <h3>Belum Ada Kuis untuk Kombinasi Filter Ini</h3>
                <p>Coba tampilkan semua kelas atau pilih kategori mata pelajaran lainnya.</p>
                <a href="<?= e(url('kategori.php')) ?>" class="btn btn-primary">Tampilkan Semua Kuis</a>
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
                                <span>Kesulitan: <?= e($kuis['tingkat_kesulitan']) ?></span>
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
