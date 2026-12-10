<?php
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/config/functions.php';

$pdo = getDB();
$idHasil = isset($_GET['id_hasil']) ? (int)$_GET['id_hasil'] : 0;
$hasil = null;

if ($idHasil > 0) {
    $stmt = $pdo->prepare("
        SELECT h.*, q.judul AS judul_kuis, k.nama_kelas, m.nama_mapel
        FROM hasil_kuis h
        INNER JOIN kuis q ON h.id_kuis = q.id_kuis
        INNER JOIN kelas k ON q.id_kelas = k.id_kelas
        INNER JOIN mata_pelajaran m ON q.id_mapel = m.id_mapel
        WHERE h.id_hasil = :id
        LIMIT 1
    ");
    $stmt->execute(['id' => $idHasil]);
    $hasil = $stmt->fetch();
}

if (!$hasil) {
    // Fallback jika parameter URL langsung dipakai
    $quizId = isset($_GET['id_kuis']) ? (int)$_GET['id_kuis'] : 0;
    if ($quizId <= 0) {
        setFlash('warning', 'Data hasil kuis tidak ditemukan.');
        redirect('kategori.php');
    }
    $total = max(1, (int)($_GET['total'] ?? 1));
    $benar = max(0, min($total, (int)($_GET['benar'] ?? 0)));
    $salah = max(0, $total - $benar);
    $persen = round(($benar / $total) * 100, 2);

    $stmtQ = $pdo->prepare("
        SELECT q.judul AS judul_kuis, k.nama_kelas, m.nama_mapel
        FROM kuis q
        INNER JOIN kelas k ON q.id_kelas = k.id_kelas
        INNER JOIN mata_pelajaran m ON q.id_mapel = m.id_mapel
        WHERE q.id_kuis = :id
        LIMIT 1
    ");
    $stmtQ->execute(['id' => $quizId]);
    $qInfo = $stmtQ->fetch();

    $hasil = [
        'id_kuis'      => $quizId,
        'nama_siswa'   => trim((string)($_GET['nama'] ?? 'Siswa Tamu')) ?: 'Siswa Tamu',
        'skor'         => (int)round($persen),
        'jumlah_benar' => $benar,
        'jumlah_salah' => $salah,
        'total_soal'   => $total,
        'persentase'   => $persen,
        'judul_kuis'   => $qInfo['judul_kuis'] ?? 'Kuis Quizzy Kids',
        'nama_kelas'   => $qInfo['nama_kelas'] ?? 'SD',
        'nama_mapel'   => $qInfo['nama_mapel'] ?? 'Umum',
    ];
}

$feedback = getResultFeedback((float)$hasil['persentase']);
$starsEarned = $feedback['stars'];

$pageTitle = 'Hasil Kuis - Quizzy Kids';
$activeMenu = 'kategori';
require_once __DIR__ . '/includes/header.php';
?>

<main class="quiz-workspace">
    <div class="container">
        <div class="result-card">
            <div class="stars-row" aria-label="Mendapat <?= $starsEarned ?> dari 3 bintang">
                <?php for ($i = 1; $i <= 3; $i++): ?>
                    <svg class="star-item" viewBox="0 0 24 24" fill="<?= $i <= $starsEarned ? '#FACC15' : '#E2E8F0' ?>" stroke="<?= $i <= $starsEarned ? '#CA8A04' : '#CBD5E1' ?>" stroke-width="1.5">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                <?php endfor; ?>
            </div>

            <div class="achievement-badge">
                &#127942; Badge: <?= e($feedback['badge']) ?>
            </div>

            <h1><?= e($feedback['title']) ?></h1>
            <p style="font-weight: 700; color: var(--slate-600); margin-bottom: 16px;">
                Hebat, <strong><?= e($hasil['nama_siswa']) ?></strong>! Kamu telah menyelesaikan kuis
                <strong><?= e($hasil['judul_kuis']) ?></strong> (<?= e($hasil['nama_kelas']) ?> - <?= e($hasil['nama_mapel']) ?>).
            </p>

            <div class="result-score-big"><?= (int)$hasil['skor'] ?></div>
            <div style="font-weight: 800; color: var(--slate-500); margin-bottom: 12px;">
                Total Skor (Persentase: <?= number_format((float)$hasil['persentase'], 0) ?>%)
            </div>

            <p style="max-width: 500px; margin: 0 auto; color: var(--slate-700);">
                <?= e($feedback['message']) ?>
            </p>

            <div class="result-stats-grid">
                <div class="result-stat-box correct">
                    <strong><?= (int)$hasil['jumlah_benar'] ?></strong>
                    <span>Jawaban Benar</span>
                </div>
                <div class="result-stat-box wrong">
                    <strong><?= (int)$hasil['jumlah_salah'] ?></strong>
                    <span>Jawaban Salah</span>
                </div>
                <div class="result-stat-box">
                    <strong><?= number_format((float)$hasil['persentase'], 0) ?>%</strong>
                    <span>Persentase Nilai</span>
                </div>
            </div>

            <div class="result-actions">
                <a href="<?= e(url('kuis.php?id=' . $hasil['id_kuis'])) ?>" class="btn btn-lg btn-yellow">
                    Ulangi Kuis
                </a>
                <a href="<?= e(url('index.php')) ?>" class="btn btn-lg btn-primary">
                    Kembali ke Beranda
                </a>
                <a href="<?= e(url('kategori.php')) ?>" class="btn btn-lg btn-outline">
                    Pilih Kuis Lain
                </a>
            </div>
        </div>
    </div>
</main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
