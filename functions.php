<?php
/**
 * Fungsi pembantu global untuk Quizzy Kids:
 * - Session aman
 * - URL helper dinamis
 * - Sanitasi output HTML (XSS protection)
 * - CSRF token protection
 * - Flash message & autentikasi guru
 * - Ikon SVG edukatif ramah anak
 */

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

/**
 * Menentukan base URL aplikasi agar bekerja di subfolder maupun virtual host Laragon.
 */
function getBaseUrl(): string
{
    $scriptDir = str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/index.php'));
    $scriptDir = rtrim($scriptDir, '/');

    foreach (['/guru', '/api'] as $sub) {
        if (str_ends_with($scriptDir, $sub)) {
            $scriptDir = substr($scriptDir, 0, -strlen($sub));
            break;
        }
    }

    return $scriptDir;
}

/**
 * Membentuk URL relatif terhadap root aplikasi.
 */
function url(string $path = ''): string
{
    $base = getBaseUrl();
    $path = ltrim($path, '/');
    if ($path === '') {
        return $base === '' ? '/' : $base . '/';
    }
    return $base . '/' . $path;
}

/**
 * Escape teks untuk mencegah XSS saat ditampilkan di HTML.
 */
function e(?string $value): string
{
    return htmlspecialchars((string)$value, ENT_QUOTES, 'UTF-8');
}

/**
 * Redirect ke URL tertentu.
 */
function redirect(string $path): never
{
    header('Location: ' . url($path));
    exit;
}

/**
 * Menghasilkan dan mengambil CSRF token sesi.
 */
function csrfToken(): string
{
    if (empty($_SESSION['csrf_token'])) {
        $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
    }
    return $_SESSION['csrf_token'];
}

/**
 * Memverifikasi CSRF token dari form POST.
 */
function verifyCsrf(?string $token): bool
{
    if (empty($_SESSION['csrf_token']) || empty($token)) {
        return false;
    }
    return hash_equals($_SESSION['csrf_token'], $token);
}

/**
 * Menyimpan pesan notifikasi sementara (flash message).
 */
function setFlash(string $type, string $message): void
{
    $_SESSION['flash'] = [
        'type'    => $type,
        'message' => $message,
    ];
}

/**
 * Mengambil dan menghapus flash message.
 */
function getFlash(): ?array
{
    if (!empty($_SESSION['flash'])) {
        $flash = $_SESSION['flash'];
        unset($_SESSION['flash']);
        return $flash;
    }
    return null;
}

/**
 * Memeriksa apakah guru sudah login.
 */
function isGuruLoggedIn(): bool
{
    return !empty($_SESSION['guru_id']);
}

/**
 * Mewajibkan halaman guru diakses oleh guru yang sudah login.
 */
function requireGuruLogin(): void
{
    if (!isGuruLoggedIn()) {
        setFlash('warning', 'Silakan masuk terlebih dahulu untuk mengakses Dashboard Guru.');
        redirect('guru/login.php');
    }
}

/**
 * Mengembalikan badge kelas CSS untuk tingkat kesulitan.
 */
function difficultyBadgeClass(string $level): string
{
    return match ($level) {
        'Mudah'  => 'badge-easy',
        'Sedang' => 'badge-medium',
        'Sulit'  => 'badge-hard',
        default  => 'badge-easy',
    };
}

/**
 * Mengembalikan ikon SVG rapi untuk setiap mata pelajaran.
 */
function subjectIconSvg(string $iconName): string
{
    return match ($iconName) {
        'calculator' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="3"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8.01" y2="11"/><line x1="12" y1="11" x2="12.01" y2="11"/><line x1="16" y1="11" x2="16.01" y2="11"/><line x1="8" y1="15" x2="8.01" y2="15"/><line x1="12" y1="15" x2="12.01" y2="15"/><line x1="16" y1="15" x2="16.01" y2="15"/><line x1="8" y1="19" x2="12" y2="19"/><line x1="16" y1="19" x2="16.01" y2="19"/></svg>',
        'book'       => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="9" y1="7" x2="16" y2="7"/><line x1="9" y1="11" x2="14" y2="11"/></svg>',
        'globe'      => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>',
        'microscope' => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>',
        'shield'     => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
        default      => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>',
    };
}

/**
 * Menghitung pesan motivasi, bintang, dan badge berdasarkan persentase skor.
 */
function getResultFeedback(float $percentage): array
{
    if ($percentage >= 90) {
        return [
            'stars'   => 3,
            'badge'   => 'Juara Bintang Emas',
            'title'   => 'Luar Biasa Hebat!',
            'message' => 'Kamu menguasai materi dengan sangat baik. Pertahankan semangat belajarmu!',
            'tone'    => 'excellent',
        ];
    }
    if ($percentage >= 70) {
        return [
            'stars'   => 2,
            'badge'   => 'Penjelajah Pintar',
            'title'   => 'Kerja Bagus!',
            'message' => 'Hasilmu sudah sangat baik! Sedikit latihan lagi pasti bisa mendapat nilai sempurna.',
            'tone'    => 'good',
        ];
    }
    if ($percentage >= 50) {
        return [
            'stars'   => 2,
            'badge'   => 'Pejuang Belajar',
            'title'   => 'Cukup Bagus!',
            'message' => 'Usahamu patut diapresiasi. Yuk ulangi kuis atau baca lagi materinya agar makin paham!',
            'tone'    => 'fair',
        ];
    }
    return [
        'stars'   => 1,
        'badge'   => 'Bintang Semangat',
        'title'   => 'Tetap Semangat!',
        'message' => 'Jangan menyerah ya! Setiap latihan membuatmu semakin pintar. Coba ulangi kuisnya sekarang!',
        'tone'    => 'encourage',
    ];
}
