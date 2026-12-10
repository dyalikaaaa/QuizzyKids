<?php
$pageTitle = $pageTitle ?? 'Dashboard Guru - Quizzy Kids';
$guruMenu = $guruMenu ?? 'dashboard';
$flash = getFlash();
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= e($pageTitle) ?></title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<?= e(url('assets/css/style.css')) ?>">
</head>
<body class="guru-body">
<header class="guru-topbar">
    <div class="container guru-topbar-inner">
        <a href="<?= e(url('guru/dashboard.php')) ?>" class="brand-logo">
            <span class="brand-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none">
                    <rect width="48" height="48" rx="14" fill="#2563EB"/>
                    <path d="M13 15.5C13 13.567 14.567 12 16.5 12H23V34H16.5C14.567 34 13 35.567 13 37.5V15.5Z" fill="#FFFFFF"/>
                    <path d="M35 15.5C35 13.567 33.433 12 31.5 12H25V34H31.5C33.433 34 35 35.567 35 37.5V15.5Z" fill="#DBEAFE"/>
                    <path d="M24 7L26.2 11.4L31 12.1L27.5 15.5L28.3 20.3L24 18L19.7 20.3L20.5 15.5L17 12.1L21.8 11.4L24 7Z" fill="#FACC15"/>
                </svg>
            </span>
            <span class="brand-text">
                <span class="brand-name">Quizzy <span class="brand-accent">Kids</span></span>
                <span class="brand-tag">Panel Guru SD</span>
            </span>
        </a>

        <nav class="guru-nav" aria-label="Navigasi Guru">
            <a href="<?= e(url('guru/dashboard.php')) ?>" class="<?= $guruMenu === 'dashboard' ? 'active' : '' ?>">Daftar Kuis</a>
            <a href="<?= e(url('guru/kuis_form.php')) ?>" class="<?= $guruMenu === 'kuis_form' ? 'active' : '' ?>">+ Buat Kuis</a>
            <a href="<?= e(url('guru/hasil_siswa.php')) ?>" class="<?= $guruMenu === 'hasil_siswa' ? 'active' : '' ?>">Hasil Siswa</a>
            <a href="<?= e(url('index.php')) ?>" target="_blank" rel="noopener">Lihat Website</a>
        </nav>

        <div class="guru-user-box">
            <span class="guru-user-name">Halo, <?= e($_SESSION['guru_nama'] ?? 'Guru') ?></span>
            <a href="<?= e(url('guru/logout.php')) ?>" class="btn btn-sm btn-danger-outline">Keluar</a>
        </div>
    </div>
</header>

<main class="guru-main container">
    <?php if ($flash): ?>
        <div class="alert alert-<?= e($flash['type']) ?>" role="alert">
            <?= e($flash['message']) ?>
        </div>
    <?php endif; ?>
