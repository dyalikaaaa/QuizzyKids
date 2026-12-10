<?php
/**
 * Endpoint API sederhana untuk menyimpan hasil pengerjaan kuis siswa ke MySQL.
 */
header('Content-Type: application/json; charset=utf-8');

require_once __DIR__ . '/../config/database.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Metode tidak diizinkan.']);
    exit;
}

$raw = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Data JSON tidak valid.']);
    exit;
}

$quizId = isset($data['id_kuis']) ? (int)$data['id_kuis'] : 0;
$namaSiswa = trim((string)($data['nama_siswa'] ?? ''));
if ($namaSiswa === '') {
    $namaSiswa = 'Siswa Tamu';
}
$namaSiswa = mb_substr($namaSiswa, 0, 100);

$jumlahBenar = max(0, (int)($data['jumlah_benar'] ?? 0));
$jumlahSalah = max(0, (int)($data['jumlah_salah'] ?? 0));
$totalSoal = max(1, (int)($data['total_soal'] ?? 1));

if ($jumlahBenar > $totalSoal) {
    $jumlahBenar = $totalSoal;
}
$jumlahSalah = max(0, $totalSoal - $jumlahBenar);

$persentase = round(($jumlahBenar / $totalSoal) * 100, 2);
$skor = (int)round($persentase);

try {
    $pdo = getDB();

    // Pastikan kuis benar-benar ada
    $stmtCheck = $pdo->prepare("SELECT id_kuis FROM kuis WHERE id_kuis = :id LIMIT 1");
    $stmtCheck->execute(['id' => $quizId]);
    if (!$stmtCheck->fetch()) {
        http_response_code(404);
        echo json_encode(['success' => false, 'message' => 'Kuis tidak ditemukan.']);
        exit;
    }

    $stmtInsert = $pdo->prepare("
        INSERT INTO hasil_kuis (id_kuis, nama_siswa, skor, jumlah_benar, jumlah_salah, total_soal, persentase)
        VALUES (:id_kuis, :nama_siswa, :skor, :jumlah_benar, :jumlah_salah, :total_soal, :persentase)
    ");
    $stmtInsert->execute([
        'id_kuis'      => $quizId,
        'nama_siswa'   => $namaSiswa,
        'skor'         => $skor,
        'jumlah_benar' => $jumlahBenar,
        'jumlah_salah' => $jumlahSalah,
        'total_soal'   => $totalSoal,
        'persentase'   => $persentase,
    ]);

    echo json_encode([
        'success'  => true,
        'id_hasil' => (int)$pdo->lastInsertId(),
    ]);
} catch (Throwable $e) {
    error_log('Simpan hasil error: ' . $e->getMessage());
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Gagal menyimpan hasil kuis.']);
}
