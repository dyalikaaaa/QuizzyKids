<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/functions.php';

requireGuruLogin();

$pdo = getDB();
$guruId = (int)$_SESSION['guru_id'];
$quizId = isset($_GET['kuis']) ? (int)$_GET['kuis'] : 0;

// Pastikan kuis dimiliki oleh guru yang login
$stmtKuis = $pdo->prepare("
    SELECT q.*, k.nama_kelas, m.nama_mapel
    FROM kuis q
    INNER JOIN kelas k ON q.id_kelas = k.id_kelas
    INNER JOIN mata_pelajaran m ON q.id_mapel = m.id_mapel
    WHERE q.id_kuis = :id AND q.id_guru = :guru_id
    LIMIT 1
");
$stmtKuis->execute(['id' => $quizId, 'guru_id' => $guruId]);
$kuis = $stmtKuis->fetch();

if (!$kuis) {
    setFlash('danger', 'Kuis tidak ditemukan atau Anda tidak memiliki akses.');
    redirect('guru/dashboard.php');
}

// Handle POST: Tambah, Edit, atau Hapus Soal
$editSoalId = isset($_GET['edit_soal']) ? (int)$_GET['edit_soal'] : 0;
$errors = [];
$formSoal = [
    'pertanyaan'    => '',
    'opsi_a'        => '',
    'opsi_b'        => '',
    'opsi_c'        => '',
    'opsi_d'        => '',
    'jawaban_benar' => 'A',
];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!verifyCsrf($_POST['csrf_token'] ?? null)) {
        $errors[] = 'Token keamanan formulir tidak valid.';
    } else {
        $action = (string)($_POST['action'] ?? '');

        if ($action === 'delete_soal') {
            $deleteId = (int)($_POST['id_soal'] ?? 0);
            $stmtDel = $pdo->prepare("DELETE FROM soal WHERE id_soal = :id_soal AND id_kuis = :id_kuis");
            $stmtDel->execute(['id_soal' => $deleteId, 'id_kuis' => $quizId]);
            setFlash('success', 'Soal berhasil dihapus.');
            redirect('guru/soal_kelola.php?kuis=' . $quizId);
        }

        if ($action === 'save_soal') {
            $postSoalId = (int)($_POST['id_soal'] ?? 0);
            $formSoal['pertanyaan'] = trim((string)($_POST['pertanyaan'] ?? ''));
            $formSoal['opsi_a'] = trim((string)($_POST['opsi_a'] ?? ''));
            $formSoal['opsi_b'] = trim((string)($_POST['opsi_b'] ?? ''));
            $formSoal['opsi_c'] = trim((string)($_POST['opsi_c'] ?? ''));
            $formSoal['opsi_d'] = trim((string)($_POST['opsi_d'] ?? ''));
            $formSoal['jawaban_benar'] = (string)($_POST['jawaban_benar'] ?? 'A');

            if ($formSoal['pertanyaan'] === '') $errors[] = 'Pertanyaan wajib diisi.';
            if ($formSoal['opsi_a'] === '') $errors[] = 'Pilihan A wajib diisi.';
            if ($formSoal['opsi_b'] === '') $errors[] = 'Pilihan B wajib diisi.';
            if ($formSoal['opsi_c'] === '') $errors[] = 'Pilihan C wajib diisi.';
            if ($formSoal['opsi_d'] === '') $errors[] = 'Pilihan D wajib diisi.';
            if (!in_array($formSoal['jawaban_benar'], ['A', 'B', 'C', 'D'], true)) {
                $errors[] = 'Jawaban benar harus A, B, C, atau D.';
            }

            if (empty($errors)) {
                if ($postSoalId > 0) {
                    $stmtUpd = $pdo->prepare("
                        UPDATE soal
                        SET pertanyaan = :pertanyaan,
                            opsi_a = :opsi_a,
                            opsi_b = :opsi_b,
                            opsi_c = :opsi_c,
                            opsi_d = :opsi_d,
                            jawaban_benar = :jawaban_benar
                        WHERE id_soal = :id_soal AND id_kuis = :id_kuis
                    ");
                    $stmtUpd->execute([
                        'pertanyaan'    => $formSoal['pertanyaan'],
                        'opsi_a'        => $formSoal['opsi_a'],
                        'opsi_b'        => $formSoal['opsi_b'],
                        'opsi_c'        => $formSoal['opsi_c'],
                        'opsi_d'        => $formSoal['opsi_d'],
                        'jawaban_benar' => $formSoal['jawaban_benar'],
                        'id_soal'       => $postSoalId,
                        'id_kuis'       => $quizId,
                    ]);
                    setFlash('success', 'Pertanyaan berhasil diperbarui.');
                } else {
                    $nextUrutan = (int)$pdo->query("SELECT COALESCE(MAX(urutan), 0) + 1 FROM soal WHERE id_kuis = " . $quizId)->fetchColumn();
                    $stmtIns = $pdo->prepare("
                        INSERT INTO soal (id_kuis, pertanyaan, opsi_a, opsi_b, opsi_c, opsi_d, jawaban_benar, urutan)
                        VALUES (:id_kuis, :pertanyaan, :opsi_a, :opsi_b, :opsi_c, :opsi_d, :jawaban_benar, :urutan)
                    ");
                    $stmtIns->execute([
                        'id_kuis'       => $quizId,
                        'pertanyaan'    => $formSoal['pertanyaan'],
                        'opsi_a'        => $formSoal['opsi_a'],
                        'opsi_b'        => $formSoal['opsi_b'],
                        'opsi_c'        => $formSoal['opsi_c'],
                        'opsi_d'        => $formSoal['opsi_d'],
                        'jawaban_benar' => $formSoal['jawaban_benar'],
                        'urutan'        => $nextUrutan,
                    ]);
                    setFlash('success', 'Pertanyaan baru berhasil ditambahkan.');
                }
                redirect('guru/soal_kelola.php?kuis=' . $quizId);
            }
        }
    }
} elseif ($editSoalId > 0) {
    $stmtEdit = $pdo->prepare("SELECT * FROM soal WHERE id_soal = :id_soal AND id_kuis = :id_kuis LIMIT 1");
    $stmtEdit->execute(['id_soal' => $editSoalId, 'id_kuis' => $quizId]);
    $found = $stmtEdit->fetch();
    if ($found) {
        $formSoal = $found;
    } else {
        $editSoalId = 0;
    }
}

$stmtList = $pdo->prepare("SELECT * FROM soal WHERE id_kuis = :id_kuis ORDER BY urutan ASC, id_soal ASC");
$stmtList->execute(['id_kuis' => $quizId]);
$soalList = $stmtList->fetchAll();

$pageTitle = 'Kelola Soal - Quizzy Kids';
$guruMenu = 'dashboard';
require_once __DIR__ . '/../includes/guru_header.php';
?>

<div class="guru-header-row">
    <div>
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
            <span class="pill pill-blue"><?= e($kuis['nama_kelas']) ?></span>
            <span class="pill pill-slate"><?= e($kuis['nama_mapel']) ?></span>
            <span class="pill <?= e(difficultyBadgeClass($kuis['tingkat_kesulitan'])) ?>"><?= e($kuis['tingkat_kesulitan']) ?></span>
        </div>
        <h1 style="margin-bottom: 4px;">Kelola Soal: <?= e($kuis['judul']) ?></h1>
        <p style="margin: 0; color: var(--slate-600);">Tambahkan pertanyaan pilihan ganda dengan 4 opsi jawaban dan tentukan jawaban yang benar.</p>
    </div>
    <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <a href="<?= e(url('kuis.php?id=' . $quizId)) ?>" target="_blank" rel="noopener" class="btn btn-yellow">Coba Kuis Ini</a>
        <a href="<?= e(url('guru/dashboard.php')) ?>" class="btn btn-outline">Kembali ke Dashboard</a>
    </div>
</div>

<!-- Form Tambah / Edit Soal -->
<div class="panel-card">
    <h2 style="margin-bottom: 16px;"><?= $editSoalId > 0 ? 'Edit Pertanyaan' : '+ Tambah Pertanyaan Baru' ?></h2>

    <?php if (!empty($errors)): ?>
        <div class="alert alert-danger" role="alert">
            <?php foreach ($errors as $err): ?>
                <div>&bull; <?= e($err) ?></div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>

    <form method="POST" action="<?= e(url('guru/soal_kelola.php?kuis=' . $quizId . ($editSoalId > 0 ? '&edit_soal=' . $editSoalId : ''))) ?>">
        <input type="hidden" name="csrf_token" value="<?= e(csrfToken()) ?>">
        <input type="hidden" name="action" value="save_soal">
        <input type="hidden" name="id_soal" value="<?= (int)$editSoalId ?>">

        <div class="form-group">
            <label for="pertanyaan" class="form-label">Teks Pertanyaan</label>
            <textarea id="pertanyaan"
                      name="pertanyaan"
                      class="form-control"
                      placeholder="Tuliskan pertanyaan yang jelas dan mudah dipahami siswa SD..."
                      required><?= e($formSoal['pertanyaan']) ?></textarea>
        </div>

        <div class="form-row-2">
            <div class="form-group">
                <label for="opsi_a" class="form-label">Pilihan A</label>
                <input type="text" id="opsi_a" name="opsi_a" class="form-control" value="<?= e($formSoal['opsi_a']) ?>" required>
            </div>
            <div class="form-group">
                <label for="opsi_b" class="form-label">Pilihan B</label>
                <input type="text" id="opsi_b" name="opsi_b" class="form-control" value="<?= e($formSoal['opsi_b']) ?>" required>
            </div>
            <div class="form-group">
                <label for="opsi_c" class="form-label">Pilihan C</label>
                <input type="text" id="opsi_c" name="opsi_c" class="form-control" value="<?= e($formSoal['opsi_c']) ?>" required>
            </div>
            <div class="form-group">
                <label for="opsi_d" class="form-label">Pilihan D</label>
                <input type="text" id="opsi_d" name="opsi_d" class="form-control" value="<?= e($formSoal['opsi_d']) ?>" required>
            </div>
        </div>

        <div class="form-group" style="max-width: 280px;">
            <label for="jawaban_benar" class="form-label">Kunci Jawaban Benar</label>
            <select id="jawaban_benar" name="jawaban_benar" class="form-control">
                <?php foreach (['A', 'B', 'C', 'D'] as $opt): ?>
                    <option value="<?= e($opt) ?>" <?= $formSoal['jawaban_benar'] === $opt ? 'selected' : '' ?>>
                        Pilihan <?= e($opt) ?>
                    </option>
                <?php endforeach; ?>
            </select>
        </div>

        <div style="display:flex; gap:12px; flex-wrap:wrap;">
            <button type="submit" class="btn btn-green">
                <?= $editSoalId > 0 ? 'Simpan Perubahan Soal' : 'Tambah Soal' ?>
            </button>
            <?php if ($editSoalId > 0): ?>
                <a href="<?= e(url('guru/soal_kelola.php?kuis=' . $quizId)) ?>" class="btn btn-outline">Batal Edit</a>
            <?php endif; ?>
        </div>
    </form>
</div>

<!-- Daftar Soal Saat Ini -->
<div class="panel-card">
    <h2 style="margin-bottom: 16px;">Daftar Pertanyaan (<?= count($soalList) ?> Soal)</h2>

    <?php if (empty($soalList)): ?>
        <div class="empty-state">
            <h3>Belum Ada Pertanyaan</h3>
            <p>Gunakan formulir di atas untuk menambahkan soal pertama pada kuis ini.</p>
        </div>
    <?php else: ?>
        <div style="display: grid; gap: 16px;">
            <?php foreach ($soalList as $idx => $s): ?>
                <div style="border: 2px solid var(--slate-200); border-radius: 18px; padding: 18px; background: var(--bg-page);">
                    <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; margin-bottom: 10px;">
                        <span class="pill pill-blue">Soal #<?= $idx + 1 ?></span>
                        <div class="table-actions">
                            <a href="<?= e(url('guru/soal_kelola.php?kuis=' . $quizId . '&edit_soal=' . $s['id_soal'])) ?>" class="btn btn-sm btn-outline">
                                Edit
                            </a>
                            <form method="POST" action="<?= e(url('guru/soal_kelola.php?kuis=' . $quizId)) ?>" style="display:inline;">
                                <input type="hidden" name="csrf_token" value="<?= e(csrfToken()) ?>">
                                <input type="hidden" name="action" value="delete_soal">
                                <input type="hidden" name="id_soal" value="<?= (int)$s['id_soal'] ?>">
                                <button type="submit" class="btn btn-sm btn-danger-outline" data-confirm="Hapus soal #<?= $idx + 1 ?> ini?">
                                    Hapus
                                </button>
                            </form>
                        </div>
                    </div>

                    <p style="font-weight: 800; color: var(--slate-900); margin: 0 0 12px; font-size: 1.05rem;">
                        <?= e($s['pertanyaan']) ?>
                    </p>

                    <div class="form-row-2" style="gap: 10px;">
                        <?php
                        $opts = ['A' => $s['opsi_a'], 'B' => $s['opsi_b'], 'C' => $s['opsi_c'], 'D' => $s['opsi_d']];
                        foreach ($opts as $huruf => $teks):
                            $isRight = ($s['jawaban_benar'] === $huruf);
                        ?>
                            <div style="padding: 10px 14px; border-radius: 12px; border: 2px solid <?= $isRight ? 'var(--green-500)' : 'var(--slate-200)' ?>; background: <?= $isRight ? 'var(--green-50)' : 'var(--white)' ?>; font-weight: <?= $isRight ? '800' : '600' ?>;">
                                <strong><?= e($huruf) ?>.</strong> <?= e($teks) ?>
                                <?php if ($isRight): ?>
                                    <span style="color: var(--green-600); font-size: 0.85rem;">(Benar)</span>
                                <?php endif; ?>
                            </div>
                        <?php endforeach; ?>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>
</div>

</main>
<?php require_once __DIR__ . '/../includes/footer.php'; ?>
