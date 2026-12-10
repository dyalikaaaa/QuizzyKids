<?php
$pageTitle = $pageTitle ?? 'Quizzy Kids - Platform Kuis Interaktif SD';
$activeMenu = $activeMenu ?? 'beranda';
$flash = getFlash();
?>
<!DOCTYPE html>
<html lang="id">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?= e($pageTitle) ?></title>
    <meta name="description" content="Quizzy Kids adalah platform kuis edukasi interaktif untuk siswa SD kelas 1 sampai kelas 6 serta media evaluasi bagi guru.">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@500;600;700;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="<?= e(url('assets/css/style.css')) ?>">
</head>
<body>
<header class="site-header">
    <div class="container nav-wrapper">
        <a href="<?= e(url('index.php')) ?>" class="brand-logo" aria-label="Quizzy Kids Beranda">
            <span class="brand-icon" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none">
                    <rect width="48" height="48" rx="14" fill="#2563EB"/>
                    <path d="M13 15.5C13 13.567 14.567 12 16.5 12H23V34H16.5C14.567 34 13 35.567 13 37.5V15.5Z" fill="#FFFFFF"/>
                    <path d="M35 15.5C35 13.567 33.433 12 31.5 12H25V34H31.5C33.433 34 35 35.567 35 37.5V15.5Z" fill="#DBEAFE"/>
                    <path d="M24 7L26.2 11.4L31 12.1L27.5 15.5L28.3 20.3L24 18L19.7 20.3L20.5 15.5L17 12.1L21.8 11.4L24 7Z" fill="#FACC15" stroke="#1E3A8A" stroke-width="1.5"/>
                </svg>
            </span>
            <span class="brand-text">
                <span class="brand-name">Quizzy <span class="brand-accent">Kids</span></span>
                <span class="brand-tag">Kuis Seru Anak SD</span>
            </span>
        </a>

        <button class="nav-toggle" id="navToggle" type="button" aria-label="Buka Menu Navigasi" aria-expanded="false">
            <span></span>
            <span></span>
            <span></span>
        </button>

        <nav class="main-nav" id="mainNav" aria-label="Navigasi Utama">
            <ul class="nav-links">
                <li><a href="<?= e(url('index.php')) ?>" class="<?= $activeMenu === 'beranda' ? 'active' : '' ?>">Beranda</a></li>
                <li><a href="<?= e(url('kategori.php')) ?>" class="<?= $activeMenu === 'kategori' ? 'active' : '' ?>">Kategori Kuis</a></li>
                <li><a href="<?= e(url('index.php#cara-bermain')) ?>" class="<?= $activeMenu === 'cara-bermain' ? 'active' : '' ?>">Cara Bermain</a></li>
                <li><a href="<?= e(url('tentang.php')) ?>" class="<?= $activeMenu === 'tentang' ? 'active' : '' ?>">Tentang Kami</a></li>
            </ul>
            <div class="nav-actions">
                <a href="<?= e(url('kelas.php')) ?>" class="btn btn-sm btn-green">Pilih Kelas</a>
                <?php if (isGuruLoggedIn()): ?>
                    <a href="<?= e(url('guru/dashboard.php')) ?>" class="btn btn-sm btn-yellow">Dashboard Guru</a>
                <?php else: ?>
                    <a href="<?= e(url('guru/login.php')) ?>" class="btn btn-sm btn-outline">Login Guru</a>
                <?php endif; ?>
            </div>
        </nav>
    </div>
</header>

<?php if ($flash): ?>
    <div class="container flash-container">
        <div class="alert alert-<?= e($flash['type']) ?>" role="alert">
            <?= e($flash['message']) ?>
        </div>
    </div>
<?php endif; ?>
