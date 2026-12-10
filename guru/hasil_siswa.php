<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/functions.php';

requireGuruLogin();

$pdo = getDB();
$guruId = (int)$_SESSION['guru_id'];
$filterQuizId = isset($_GET['kuis']) ? (int)$_GET['kuis'] : 0;

// Ambil daftar kuis guru untuk dropdown filter
$stmtQuizzes = $pdo->prepare("SELECT id_kuis, judul FROM kuis WHERE id_guru = :id_guru ORDER BY id_kuis DESC");
$stmtQuizzes->execute(['id_guru' => $guruId]);
$myQuizzes = $stmtQuizzes->fetchAll();

$sql = "
    SELECT h.*, q.judul AS judul_kuis, k.nama_kelas, m.nama_mapel
    FROM hasil_kuis h
    INNER JOIN kuis q ON h.id_kuis = q.id_kuis
    INNER JOIN kelas k ON q.id_kelas = k.id_kelas
    INNER JOIN mata_pelajaran m ON q.id_mapel = m.id_mapel
    WHERE q.id_guru = :guru_id
";
$params = ['guru_id' => $guruId];

if ($filterQuizId > 0) {
    $sql .= " AND q.id_kuis = :quiz_id";
    $params['quiz_id'] = $filterQuizId;
}

$sql .= " ORDER BY h.tanggal_pengerjaan DESC, h.id_hasil DESC LIMIT 100";
$stmtHasil = $pdo->prepare($sql);
$stmtHasil->execute($params);
$hasilList = $stmtHasil->fetchAll();

$pageTitle = 'Hasil Pengerjaan Siswa - Quizzy Kids';
$guruMenu = 'hasil_siswa';
require_once __DIR__ . '/../includes/guru_header.php';
?>

<div class="guru-header-row">
    <div>
        <h1 style="margin-bottom: 4px;">Hasil Pengerjaan Siswa</h1>
        <p style="margin: 0; color: var(--slate-600);">Pantau skor dan perkembangan belajar siswa pada setiap kuis yang Anda buat.</p>
    </div>
    <a href="<?= e(url('guru/dashboard.php')) ?>" class="btn btn-outline">Kembali ke Dashboard</a>
</div>

<div class="panel-card">
    <form method="GET" action="<?= e(url('guru/hasil_siswa.php')) ?>" style="display:flex; gap:12px; flex-wrap:wrap; align-items:flex-end; margin-bottom: 20px;">
        <div style="flex: 1; min-width: 240px;">
            <label for="kuisFilter" class="form-label">Filter Berdasarkan Kuis</label>
            <select id="kuisFilter" name="kuis" class="form-control">
                <option value="0">Semua Kuis Saya</option>
                <?php foreach ($myQuizzes as $mq): ?>
                    <option value="<?= (int)$mq['id_kuis'] ?>" <?= $filterQuizId === (int)$mq['id_kuis'] ? 'selected' : '' ?>>
                        <?= e($mq['judul']) ?>
                    </option>
                <?php endforeach; ?>
            </select>
        </div>
        <button type="submit" class="btn btn-primary">Terapkan Filter</button>
        <?php if ($filterQuizId > 0): ?>
            <a href="<?= e(url('guru/hasil_siswa.php')) ?>" class="btn btn-outline">Reset</a>
        <?php endif; ?>
    </form>

    <?php if (empty($hasilList)): ?>
        <div class="empty-state">
            <h3>Belum Ada Hasil Pengerjaan Siswa</h3>
            <p>Bagikan tautan kuis kepada siswa Anda agar hasil pengerjaan mereka tercatat di sini.</p>
        </div>
    <?php else: ?>
        <div class="table-responsive">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Nama Siswa</th>
                        <th>Judul Kuis</th>
                        <th>Kelas &amp; Mapel</th>
                        <th>Benar / Total</th>
                        <th>Skor</th>
                        <th>Persentase</th>
                        <th>Tanggal</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($hasilList as $row): ?>
                        <tr>
                            <td><strong><?= e($row['nama_siswa']) ?></strong></td>
                            <td><?= e($row['judul_kuis']) ?></td>
                            <td>
                                <span class="pill pill-blue"><?= e($row['nama_kelas']) ?></span>
                                <span class="pill pill-slate"><?= e($row['nama_mapel']) ?></span>
                            </td>
                            <td><?= (int)$row['jumlah_benar'] ?> / <?= (int)$row['total_soal'] ?></td>
                            <td><strong><?= (int)$row['skor'] ?></strong></td>
                            <td>
                                <?php
                                $pct = (float)$row['persentase'];
                                $cls = $pct >= 80 ? 'badge-easy' : ($pct >= 60 ? 'badge-medium' : 'badge-hard');
                                ?>
                                <span class="pill <?= e($cls) ?>"><?= number_format($pct, 0) ?>%</span>
                            </td>
                            <td><?= e(date('d M Y, H:i', strtotime($row['tanggal_pengerjaan']))) ?></td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        </div>
    <?php endif; ?>
</div>

</main>
<?php require_once __DIR__ . '/../includes/footer.php'; ?>
