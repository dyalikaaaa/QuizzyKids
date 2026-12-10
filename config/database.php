<?php
/**
 * Konfigurasi koneksi database MySQL menggunakan PDO.
 * Default pengaturan sesuai dengan Laragon (host: 127.0.0.1, user: root, password kosong).
 */

define('DB_HOST', getenv('QUIZZY_DB_HOST') ?: '127.0.0.1');
define('DB_PORT', getenv('QUIZZY_DB_PORT') ?: '3306');
define('DB_NAME', getenv('QUIZZY_DB_NAME') ?: 'quizzy_kids_db');
define('DB_USER', getenv('QUIZZY_DB_USER') ?: 'root');
define('DB_PASS', getenv('QUIZZY_DB_PASS') ?: '');

/**
 * Mengembalikan instance PDO tunggal (singleton).
 */
function getDB(): PDO
{
    static $pdo = null;

    if ($pdo === null) {
        $dsn = sprintf(
            'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
            DB_HOST,
            DB_PORT,
            DB_NAME
        );

        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];

        try {
            $pdo = new PDO($dsn, DB_USER, DB_PASS, $options);
        } catch (PDOException $e) {
            error_log('Database connection failed: ' . $e->getMessage());
            http_response_code(500);
            die(
                '<div style="font-family:sans-serif;max-width:560px;margin:60px auto;padding:28px;border-radius:16px;background:#fff;border:2px solid #fecaca;box-shadow:0 10px 25px rgba(0,0,0,.06)">' .
                '<h2 style="color:#dc2626;margin-top:0">Koneksi Database Belum Siap</h2>' .
                '<p style="color:#334155;line-height:1.6">Pastikan layanan <strong>MySQL</strong> di Laragon sudah berjalan dan file <code>database/quizzy_kids_db.sql</code> sudah diimpor ke database <code>quizzy_kids_db</code> melalui phpMyAdmin.</p>' .
                '</div>'
            );
        }
    }

    return $pdo;
}
