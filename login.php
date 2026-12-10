<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/functions.php';

if (isGuruLoggedIn()) {
    redirect('guru/dashboard.php');
}

$error = '';
$identity = '';

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!verifyCsrf($_POST['csrf_token'] ?? null)) {
        $error = 'Sesi formulir tidak valid. Silakan muat ulang halaman dan coba lagi.';
    } else {
        $identity = trim((string)($_POST['identity'] ?? ''));
        $password = (string)($_POST['password'] ?? '');

        if ($identity === '' || $password === '') {
            $error = 'Username/Email dan kata sandi wajib diisi.';
        } else {
            $pdo = getDB();
            $stmt = $pdo->prepare("
                SELECT id_guru, nama_lengkap, username, email, password
                FROM guru
                WHERE username = :username OR email = :email
                LIMIT 1
            ");
            $stmt->execute([
                'username' => $identity,
                'email'    => $identity,
            ]);
            $guru = $stmt->fetch();

            if ($guru && password_verify($password, $guru['password'])) {
                session_regenerate_id(true);
                $_SESSION['guru_id'] = (int)$guru['id_guru'];
                $_SESSION['guru_nama'] = $guru['nama_lengkap'];
                $_SESSION['guru_username'] = $guru['username'];

                setFlash('success', 'Selamat datang kembali, ' . $guru['nama_lengkap'] . '!');
                redirect('guru/dashboard.php');
            } else {
                $error = 'Username/email atau kata sandi salah. Silakan periksa kembali.';
            }
        }
    }
}

$pageTitle = 'Login Guru - Quizzy Kids';
$activeMenu = '';
require_once __DIR__ . '/../includes/header.php';
?>

<main class="auth-wrapper">
    <div class="auth-card">
        <div style="text-align: center; margin-bottom: 22px;">
            <span class="section-badge">Portal Pendidik</span>
            <h1 style="margin-bottom: 6px;">Masuk Dashboard Guru</h1>
            <p style="margin: 0; color: var(--slate-600);">Kelola kuis, soal pilihan ganda, dan pantau hasil belajar siswa SD.</p>
        </div>

        <?php if ($error !== ''): ?>
            <div class="alert alert-danger" role="alert"><?= e($error) ?></div>
        <?php endif; ?>

        <form method="POST" action="<?= e(url('guru/login.php')) ?>" novalidate>
            <input type="hidden" name="csrf_token" value="<?= e(csrfToken()) ?>">

            <div class="form-group">
                <label for="identity" class="form-label">Username atau Email</label>
                <input type="text"
                       id="identity"
                       name="identity"
                       class="form-control"
                       value="<?= e($identity) ?>"
                       placeholder="Contoh: guru_demo"
                       required>
            </div>

            <div class="form-group">
                <label for="password" class="form-label">Kata Sandi</label>
                <input type="password"
                       id="password"
                       name="password"
                       class="form-control"
                       placeholder="Masukkan kata sandi"
                       required>
            </div>

            <button type="submit" class="btn btn-lg btn-primary btn-block">Masuk Sekarang</button>
        </form>

        <div class="demo-box">
            <strong>Akun Demo Guru (Pengujian Lokal):</strong><br>
            Username: <code>guru_demo</code> (atau <code>guru@quizzykids.id</code>)<br>
            Password: <code>guru123</code>
            <div style="margin-top: 10px;">
                <button type="button" id="fillDemoBtn" class="btn btn-sm btn-outline">Isi Akun Demo Otomatis</button>
            </div>
        </div>
    </div>
</main>

<script>
document.getElementById('fillDemoBtn')?.addEventListener('click', () => {
    document.getElementById('identity').value = 'guru_demo';
    document.getElementById('password').value = 'guru123';
});
</script>

<?php require_once __DIR__ . '/../includes/footer.php'; ?>
