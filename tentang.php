<?php
require_once __DIR__ . '/config/database.php';
require_once __DIR__ . '/config/functions.php';

$pageTitle = 'Tentang Kami - Quizzy Kids';
$activeMenu = 'tentang';
require_once __DIR__ . '/includes/header.php';
?>

<section class="page-banner">
    <div class="container">
        <h1>Tentang Quizzy Kids</h1>
        <p>Mengenal lebih dekat misi kami dalam menghadirkan media pembelajaran kuis digital yang seru bagi guru dan siswa SD.</p>
    </div>
</section>

<main class="section">
    <div class="container">
        <div class="panel-card" style="padding: 32px; margin-bottom: 28px;">
            <h2>Misi Pendidikan Kami</h2>
            <p>
                <strong>Quizzy Kids</strong> hadir sebagai platform kuis interaktif berbasis web yang dirancang khusus untuk siswa Sekolah Dasar (Kelas 1 sampai Kelas 6 SD) dan para guru di Indonesia. Kami percaya bahwa anak-anak belajar paling efektif ketika mereka merasa senang, tertantang secara positif, dan langsung melihat hasil usahanya.
            </p>
            <p style="margin-bottom: 0;">
                Dengan akses terbuka langsung melalui browser tanpa perlu menginstal aplikasi tambahan, Quizzy Kids memudahkan guru mengadakan evaluasi pembelajaran di kelas maupun latihan mandiri di rumah.
            </p>
        </div>

        <div class="benefits-grid">
            <div class="benefit-card" style="background: var(--white);">
                <div class="benefit-icon theme-blue">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                </div>
                <h3>Untuk Siswa SD</h3>
                <p>Berlatih Matematika, Bahasa Indonesia, Bahasa Inggris, IPAS, Pendidikan Pancasila, dan Pengetahuan Umum lewat tombol besar dan tampilan penuh warna.</p>
            </div>

            <div class="benefit-card" style="background: var(--white);">
                <div class="benefit-icon theme-green">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                </div>
                <h3>Untuk Guru SD</h3>
                <p>Dashboard guru yang sederhana dan cepat untuk membuat kuis baru, mengelola bank soal pilihan ganda, serta memantau skor pengerjaan siswa.</p>
            </div>

            <div class="benefit-card" style="background: var(--white);">
                <div class="benefit-icon theme-yellow">
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                </div>
                <h3>Privasi Anak Terjaga</h3>
                <p>Quizzy Kids tidak mengumpulkan informasi pribadi anak yang sensitif dan tidak menyediakan fitur berbayar yang mengganggu fokus belajar.</p>
            </div>
        </div>

        <div style="text-align: center; margin-top: 36px;">
            <a href="<?= e(url('kelas.php')) ?>" class="btn btn-lg btn-primary">Mulai Belajar Sekarang</a>
            <a href="<?= e(url('guru/login.php')) ?>" class="btn btn-lg btn-outline">Masuk sebagai Guru</a>
        </div>
    </div>
</main>

<?php require_once __DIR__ . '/includes/footer.php'; ?>
