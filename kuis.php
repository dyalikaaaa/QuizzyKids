<?php
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/config/functions.php';

$pdo = getDB();
$quizId = isset($_GET['id']) ? (int)$_GET['id'] : 0;

$stmt = $pdo->prepare("
    SELECT q.*, k.nama_kelas, m.nama_mapel
    FROM kuis q
    INNER JOIN kelas k ON q.id_kelas = k.id_kelas
    INNER JOIN mata_pelajaran m ON q.id_mapel = m.id_mapel
    WHERE q.id_kuis = :id AND q.is_active = 1
    LIMIT 1
");
$stmt->execute(['id' => $quizId]);
$kuis = $stmt->fetch();

if (!$kuis) {
    setFlash('warning', 'Kuis tidak ditemukan atau sudah tidak aktif.');
    redirect('kategori.php');
}

$stmtSoal = $pdo->prepare("
    SELECT id_soal, pertanyaan, opsi_a, opsi_b, opsi_c, opsi_d, jawaban_benar
    FROM soal
    WHERE id_kuis = :id
    ORDER BY urutan ASC, id_soal ASC
");
$stmtSoal->execute(['id' => $quizId]);
$soalList = $stmtSoal->fetchAll();

$pageTitle = $kuis['judul'] . ' - Quizzy Kids';
$activeMenu = 'kategori';
$extraScripts = ['assets/js/quiz.js'];
require_once __DIR__ . '/includes/header.php';
?>

<main class="quiz-workspace">
    <div class="container">
        <?php if (empty($soalList)): ?>
            <div class="quiz-box" style="text-align: center;">
                <h2>Soal Belum Tersedia</h2>
                <p>Kuis ini belum memiliki soal. Silakan pilih kuis seru lainnya!</p>
                <a href="<?= e(url('kategori.php')) ?>" class="btn btn-primary">Kembali ke Kategori Kuis</a>
            </div>
        <?php else: ?>
            <div id="quizApp"
                 class="quiz-box"
                 data-quiz-id="<?= (int)$kuis['id_kuis'] ?>"
                 data-questions='<?= e(json_encode($soalList, JSON_UNESCAPED_UNICODE)) ?>'
                 data-save-url="<?= e(url('api/simpan_hasil.php')) ?>"
                 data-result-url="<?= e(url('hasil.php')) ?>">

                <!-- Layar Mulai Kuis (Tanpa Login Wajib) -->
                <div id="quizStartScreen">
                    <div class="quiz-intro-header">
                        <div class="quiz-intro-badges">
                            <span class="pill pill-blue"><?= e($kuis['nama_kelas']) ?></span>
                            <span class="pill pill-slate"><?= e($kuis['nama_mapel']) ?></span>
                            <span class="pill <?= e(difficultyBadgeClass($kuis['tingkat_kesulitan'])) ?>">
                                <?= e($kuis['tingkat_kesulitan']) ?>
                            </span>
                            <span class="pill pill-blue"><?= count($soalList) ?> Soal</span>
                        </div>
                        <h1><?= e($kuis['judul']) ?></h1>
                        <p style="color: var(--slate-600);"><?= e($kuis['deskripsi']) ?></p>
                    </div>

                    <form id="quizStartForm" class="quiz-start-form">
                        <div class="form-group">
                            <label for="namaSiswaInput" class="form-label">Nama Panggilanmu (Opsional)</label>
                            <input type="text"
                                   id="namaSiswaInput"
                                   class="form-control"
                                   maxlength="60"
                                   placeholder="Contoh: Alya atau Budi (boleh dikosongkan)">
                            <small style="color: var(--slate-500); display: block; margin-top: 6px;">
                                Tidak perlu login atau mengisi data pribadi lengkap.
                            </small>
                        </div>
                        <button type="submit" class="btn btn-lg btn-green btn-block">
                            Mulai Kuis Sekarang!
                        </button>
                    </form>
                </div>

                <!-- Layar Pengerjaan Soal (1 Soal dalam Satu Waktu) -->
                <div id="quizPlayScreen" style="display: none;">
                    <div class="quiz-topbar">
                        <span id="questionCounter" class="quiz-counter">Soal 1 dari <?= count($soalList) ?></span>
                        <span id="liveScoreBadge" class="quiz-live-score">Benar: 0</span>
                    </div>

                    <div class="progress-track" aria-label="Progres pengerjaan kuis">
                        <div id="progressFill" class="progress-fill"></div>
                    </div>

                    <h2 id="questionText" class="question-text"></h2>

                    <div id="optionsList" class="options-list"></div>

                    <div id="answerFeedback" class="answer-feedback" aria-live="polite"></div>

                    <div class="quiz-footer-actions">
                        <button type="button" id="nextQuestionBtn" class="btn btn-lg btn-primary" style="display: none;">
                            Soal Selanjutnya
                        </button>
                    </div>
                </div>
            </div>
        <?php endif; ?>
    </div>
</main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
