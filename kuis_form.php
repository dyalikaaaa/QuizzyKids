<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/functions.php';

requireGuruLogin();

$pdo = getDB();
$guruId = (int)$_SESSION['guru_id'];
$editId = isset($_GET['id']) ? (int)$_GET['id'] : 0;
$isEdit = $editId > 0;

$kelasList = $pdo->query("SELECT id_kelas, nama_kelas FROM kelas ORDER BY tingkat ASC")->fetchAll();
$mapelList = $pdo->query("SELECT id_mapel, nama_mapel FROM mata_pelajaran ORDER BY id_mapel ASC")->fetchAll();

$formData = [
    'judul'             => '',
    'id_kelas'          => 1,
    'id_mapel'          => 1,
    'tingkat_kesulitan' => 'Mudah',
    'deskripsi'         => '',
    'is_active'         => 1,
];

if ($isEdit) {
    $stmt = $pdo->prepare("SELECT * FROM kuis WHERE id_kuis = :id AND id_guru = :guru_id LIMIT 1");
    $stmt->execute(['id' => $editId, 'guru_id' => $guruId]);
    $existing = $stmt->fetch();

    if (!$existing) {
        setFlash('danger', 'Kuis tidak ditemukan atau Anda tidak memiliki hak akses untuk mengeditnya.');
        redirect('guru/dashboard.php');
    }
    $formData = $existing;
}

$errors = [];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!verifyCsrf($_POST['csrf_token'] ?? null)) {
        $errors[] = 'Token keamanan formulir tidak valid. Silakan coba lagi.';
    } else {
        $formData['judul'] = trim((string)($_POST['judul'] ?? ''));
        $formData['id_kelas'] = (int)($_POST['id_kelas'] ?? 0);
        $formData['id_mapel'] = (int)($_POST['id_mapel'] ?? 0);
        $formData['tingkat_kesulitan'] = (string)($_POST['tingkat_kesulitan'] ?? 'Mudah');
        $formData['deskripsi'] = trim((string)($_POST['deskripsi'] ?? ''));
        $formData['is_active'] = isset($_POST['is_active']) ? 1 : 0;

        if ($formData['judul'] === '' || mb_strlen($formData['judul']) < 3) {
            $errors[] = 'Judul kuis minimal 3 karakter.';
        }
        if ($formData['id_kelas'] <= 0) {
            $errors[] = 'Silakan pilih kelas.';
        }
        if ($formData['id_mapel'] <= 0) {
            $errors[] = 'Silakan pilih mata pelajaran.';
        }
        if (!in_array($formData['tingkat_kesulitan'], ['Mudah', 'Sedang', 'Sulit'], true)) {
            $errors[] = 'Tingkat kesulitan tidak valid.';
        }
        if ($formData['deskripsi'] === '') {
            $errors[] = 'Deskripsi singkat kuis wajib diisi.';
        }

        if (empty($errors)) {
            if ($isEdit) {
                $stmtUpd = $pdo->prepare("
                    UPDATE kuis
                    SET id_kelas = :id_kelas,
                        id_mapel = :id_mapel,
                        judul = :judul,
                        deskripsi = :deskripsi,
                        tingkat_kesulitan = :tingkat_kesulitan,
                        is_active = :is_active
                    WHERE id_kuis = :id_kuis AND id_guru = :id_guru
                ");
                $stmtUpd->execute([
                    'id_kelas'          => $formData['id_kelas'],
                    'id_mapel'          => $formData['id_mapel'],
                    'judul'             => $formData['judul'],
                    'deskripsi'         => $formData['deskripsi'],
                    'tingkat_kesulitan' => $formData['tingkat_kesulitan'],
                    'is_active'         => $formData['is_active'],
                    'id_kuis'           => $editId,
                    'id_guru'           => $guruId,
                ]);
                setFlash('success', 'Data kuis berhasil diperbarui.');
                redirect('guru/dashboard.php');
            } else {
                $stmtIns = $pdo->prepare("
                    INSERT INTO kuis (id_guru, id_kelas, id_mapel, judul, deskripsi, tingkat_kesulitan, is_active)
                    VALUES (:id_guru, :id_kelas, :id_mapel, :judul, :deskripsi, :tingkat_kesulitan, :is_active)
                ");
                $stmtIns->execute([
                    'id_guru'           => $guruId,
                    'id_kelas'          => $formData['id_kelas'],
                    'id_mapel'          => $formData['id_mapel'],
                    'judul'             => $formData['judul'],
                    'deskripsi'         => $formData['deskripsi'],
                    'tingkat_kesulitan' => $formData['tingkat_kesulitan'],
                    'is_active'         => $formData['is_active'],
                ]);
                $newQuizId = (int)$pdo->lastInsertId();
                setFlash('success', 'Kuis baru berhasil dibuat! Silakan tambahkan soal untuk kuis ini.');
                redirect('guru/soal_kelola.php?kuis=' . $newQuizId);
            }
        }
    }
}

$pageTitle = ($isEdit ? 'Edit Kuis' : 'Tambah Kuis Baru') . ' - Quizzy Kids';
$guruMenu = 'kuis_form';
require_once __DIR__ . '/../includes/guru_header.php';
?>

<div class="guru-header-row">
    <div>
        <h1 style="margin-bottom: 4px;"><?= $isEdit ? 'Edit Kuis' : 'Buat Kuis Baru' ?></h1>
        <p style="margin: 0; color: var(--slate-600);">Tentukan kelas, mata pelajaran, dan deskripsi kuis untuk siswa.</p>
    </div>
    <a href="<?= e(url('guru/dashboard.php')) ?>" class="btn btn-outline">Kembali ke Dashboard</a>
</div>

<div class="panel-card" style="max-width: 780px;">
    <?php if (!empty($errors)): ?>
        <div class="alert alert-danger" role="alert">
            <?php foreach ($errors as $err): ?>
                <div>&bull; <?= e($err) ?></div>
            <?php endforeach; ?>
        </div>
    <?php endif; ?>

    <form method="POST" action="">
        <input type="hidden" name="csrf_token" value="<?= e(csrfToken()) ?>">

        <div class="form-group">
            <label for="judul" class="form-label">Judul Kuis</label>
            <input type="text"
                   id="judul"
                   name="judul"
                   class="form-control"
                   maxlength="150"
                   value="<?= e($formData['judul']) ?>"
                   placeholder="Contoh: Kuis Pecahan Sederhana Kelas 4"
                   required>
        </div>

        <div class="form-row-2">
            <div class="form-group">
                <label for="id_kelas" class="form-label">Pilih Kelas</label>
                <select id="id_kelas" name="id_kelas" class="form-control" required>
                    <?php foreach ($kelasList as $kelas): ?>
                        <option value="<?= (int)$kelas['id_kelas'] ?>" <?= (int)$formData['id_kelas'] === (int)$kelas['id_kelas'] ? 'selected' : '' ?>>
                            <?= e($kelas['nama_kelas']) ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>

            <div class="form-group">
                <label for="id_mapel" class="form-label">Pilih Mata Pelajaran</label>
                <select id="id_mapel" name="id_mapel" class="form-control" required>
                    <?php foreach ($mapelList as $mapel): ?>
                        <option value="<?= (int)$mapel['id_mapel'] ?>" <?= (int)$formData['id_mapel'] === (int)$mapel['id_mapel'] ? 'selected' : '' ?>>
                            <?= e($mapel['nama_mapel']) ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>
        </div>

        <div class="form-row-2">
            <div class="form-group">
                <label for="tingkat_kesulitan" class="form-label">Tingkat Kesulitan</label>
                <select id="tingkat_kesulitan" name="tingkat_kesulitan" class="form-control">
                    <?php foreach (['Mudah', 'Sedang', 'Sulit'] as $lvl): ?>
                        <option value="<?= e($lvl) ?>" <?= $formData['tingkat_kesulitan'] === $lvl ? 'selected' : '' ?>>
                            <?= e($lvl) ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>

            <div class="form-group" style="display: flex; align-items: center; padding-top: 28px;">
                <label style="display: inline-flex; align-items: center; gap: 10px; font-weight: 800; cursor: pointer;">
                    <input type="checkbox" name="is_active" value="1" <?= (int)$formData['is_active'] === 1 ? 'checked' : '' ?> style="width: 20px; height: 20px;">
                    Tampilkan kuis ini kepada siswa (Aktif)
                </label>
            </div>
        </div>

        <div class="form-group">
            <label for="deskripsi" class="form-label">Deskripsi Kuis</label>
            <textarea id="deskripsi"
                      name="deskripsi"
                      class="form-control"
                      placeholder="Tuliskan penjelasan singkat tentang materi yang diujikan..."
                      required><?= e($formData['deskripsi']) ?></textarea>
        </div>

        <div style="display: flex; gap: 12px; flex-wrap: wrap;">
            <button type="submit" class="btn btn-lg btn-green">
                <?= $isEdit ? 'Simpan Perubahan Kuis' : 'Simpan & Tambah Soal' ?>
            </button>
            <a href="<?= e(url('guru/dashboard.php')) ?>" class="btn btn-lg btn-outline">Batal</a>
        </div>
    </form>
</div>

</main>
<?php require_once __DIR__ . '/../includes/footer.php'; ?>
