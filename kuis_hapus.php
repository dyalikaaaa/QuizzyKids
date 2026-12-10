<?php
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../config/functions.php';

requireGuruLogin();

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    redirect('guru/dashboard.php');
}

if (!verifyCsrf($_POST['csrf_token'] ?? null)) {
    setFlash('danger', 'Token keamanan tidak valid.');
    redirect('guru/dashboard.php');
}

$quizId = isset($_POST['id_kuis']) ? (int)$_POST['id_kuis'] : 0;
$guruId = (int)$_SESSION['guru_id'];

$pdo = getDB();
$stmt = $pdo->prepare("DELETE FROM kuis WHERE id_kuis = :id_kuis AND id_guru = :id_guru");
$stmt->execute([
    'id_kuis' => $quizId,
    'id_guru' => $guruId,
]);

if ($stmt->rowCount() > 0) {
    setFlash('success', 'Kuis beserta seluruh soalnya berhasil dihapus.');
} else {
    setFlash('warning', 'Kuis tidak ditemukan atau gagal dihapus.');
}

redirect('guru/dashboard.php');
