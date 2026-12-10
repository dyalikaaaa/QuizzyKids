<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/functions.php';

requireGuruLogin();

$pdo = getDB();
$guruId = (int)$_SESSION['guru_id'];

// Statistik ringkas milik guru yang login
$stmtStats = $pdo->prepare("
    SELECT
        (SELECT COUNT(*) FROM kuis WHERE id_guru = :g1) AS total_kuis,
        (SELECT COUNT(*) FROM soal s INNER JOIN kuis q ON s.id_kuis = q.id_kuis WHERE q.id_guru = :g2) AS total_soal,
        (SELECT COUNT(*) FROM hasil_kuis h INNER JOIN kuis q ON h.id_kuis = q.id_kuis WHERE q.id_guru = :g3) AS total_pengerjaan,
        (SELECT ROUND(AVG(h.persentase), 1) FROM hasil_kuis h INNER JOIN kuis q ON h.id_kuis = q.id_kuis WHERE q.id_guru = :g4) AS rata_rata
");
$stmtStats->execute([
    'g1' => $guruId,
    'g2' => $guruId,
    'g3' => $guruId,
    'g4' => $guruId,
]);
$stats = $stmtStats->fetch();

// Daftar kuis yang dibuat oleh guru ini
$stmtKuis = $pdo->prepare("
    SELECT q.*, k.nama_kelas, m.nama_mapel,
           COUNT(DISTINCT s.id_soal) AS jumlah_soal,
           COUNT(DISTINCT h.id_hasil) AS jumlah_pengerjaan
    FROM kuis q
    INNER JOIN kelas k ON q.id_kelas = k.id_kelas
    INNER JOIN mata_pelajaran m ON q.id_mapel = m.id_mapel
    LEFT JOIN soal s ON s.id_kuis = q.id_kuis
    LEFT JOIN hasil_kuis h ON h.id_kuis = q.id_kuis
    WHERE q.id_guru = :guru_id
    GROUP BY q.id_kuis
    ORDER BY q.created_at DESC, q.id_kuis DESC
");
$stmtKuis->execute(['guru_id' => $guruId]);
$kuisList = $stmtKuis->fetchAll();

$pageTitle = 'Dashboard Guru - Quizzy Kids';
$guruMenu = 'dashboard';
require_once __DIR__ . '/../includes/guru_header.php';
?>

<div class="guru-header-row">
    <div>
        <h1 style="margin-bottom: 4px;">Dashboard Guru</h1>
        <p style="margin: 0; color: var(--slate-600);">Buat kuis baru, kelola pertanyaan, dan pantau hasil belajar siswa.</p>
    </div>
    <a href="<?= e(url('guru/kuis_form.php')) ?>" class="btn btn-green">+ Tambah Kuis Baru</a>
</div>

<div class="stats-grid-4">
    <div class="stat-card">
        <div class="stat-card-label">Kuis Dibuat</div>
        <div class="stat-card-val"><?= (int)($stats['total_kuis'] ?? 0) ?></div>
    </div>
    <div class="stat-card">
        <div class="stat-card-label">Total Pertanyaan</div>
        <div class="stat-card-val" style="color: var(--green-600);"><?= (int)($stats['total_soal'] ?? 0) ?></div>
    </div>
    <div class="stat-card">
        <div class="stat-card-label">Pengerjaan Siswa</div>
        <div class="stat-card-val" style="color: var(--amber-500);"><?= (int)($stats['total_pengerjaan'] ?? 0) ?></div>
    </div>
    <div class="stat-card">
        <div class="stat-card-label">Rata-rata Nilai</div>
        <div class="stat-card-val" style="color: var(--indigo-500);">
            <?= $stats['rata_rata'] !== null ? e($stats['rata_rata']) . '%' : '0%' ?>
        </div>
    </div>
</div>

<div class="panel-card">
    <div class="guru-header-row" style="margin-bottom: 16px;">
        <h2 style="margin: 0;">Daftar Kuis Anda</h2>
        <a href="<?= e(url('guru/hasil_siswa.php')) ?>" class="btn btn-sm btn-outline">Lihat Semua Nilai Siswa</a>
    </div>

    <?php if (empty($kuisList)): ?>
        <div class="empty-state">
            <h3>Belum Ada Kuis yang Dibuat</h3>
            <p>Mulai buat kuis pertama Anda untuk siswa SD kelas 1 sampai 6.</p>
            <a href="<?= e(url('guru/kuis_form.php')) ?>" class="btn btn-primary">+ Buat Kuis Pertama</a>
        </div>
    <?php else: ?>
        <div class="table-responsive">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Judul Kuis</th>
                        <th>Kelas</th>
                        <th>Mata Pelajaran</th>
                        <th>Kesulitan</th>
                        <th>Soal</th>
                        <th>Status</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($kuisList as $kuis): ?>
                        <tr>
                            <td>
                                <strong><?= e($kuis['judul']) ?></strong><br>
                                <small style="color: var(--slate-500);"><?= (int)$kuis['jumlah_pengerjaan'] ?>x dikerjakan</small>
                            </td>
                            <td><?= e($kuis['nama_kelas']) ?></td>
                            <td><?= e($kuis['nama_mapel']) ?></td>
                            <td>
                                <span class="pill <?= e(difficultyBadgeClass($kuis['tingkat_kesulitan'])) ?>">
                                    <?= e($kuis['tingkat_kesulitan']) ?>
                                </span>
                            </td>
                            <td><strong><?= (int)$kuis['jumlah_soal'] ?></strong> soal</td>
                            <td>
                                <?php if ((int)$kuis['is_active'] === 1): ?>
                                    <span class="pill badge-easy">Aktif</span>
                                <?php else: ?>
                                    <span class="pill pill-slate">Draft</span>
                                <?php endif; ?>
                            </td>
                            <td>
                                <div class="table-actions">
                                    <a href="<?= e(url('guru/soal_kelola.php?kuis=' . $kuis['id_kuis'])) ?>" class="btn btn-sm btn-primary">
                                        Kelola Soal
                                    </a>
                                    <a href="<?= e(url('guru/kuis_form.php?id=' . $kuis['id_kuis'])) ?>" class="btn btn-sm btn-outline">
                                        Edit
                                    </a>
                                    <form method="POST" action="<?= e(url('guru/kuis_hapus.php')) ?>" style="display:inline;">
                                        <input type="hidden" name="csrf_token" value="<?= e(csrfToken()) ?>">
                                        <input type="hidden" name="id_kuis" value="<?= (int)$kuis['id_kuis'] ?>">
                                        <button type="submit"
                                                class="btn btn-sm btn-danger-outline"
                                                data-confirm="Hapus kuis '<?= e($kuis['judul']) ?>'? Semua soal dan riwayat nilainya juga akan terhapus.">
                                            Hapus
                                        </button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    <?php endif; ?>
</div>

</main>
<?php require_once __DIR__ . '/../includes/footer.php'; ?>
