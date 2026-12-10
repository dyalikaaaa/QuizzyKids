<footer class="site-footer">
    <div class="container">
        <div class="footer-grid">
            <div class="footer-brand">
                <a href="<?= e(url('index.php')) ?>" class="brand-logo footer-logo">
                    <span class="brand-icon" aria-hidden="true">
                        <svg viewBox="0 0 48 48" fill="none">
                            <rect width="48" height="48" rx="14" fill="#FACC15"/>
                            <path d="M13 15.5C13 13.567 14.567 12 16.5 12H23V34H16.5C14.567 34 13 35.567 13 37.5V15.5Z" fill="#1E3A8A"/>
                            <path d="M35 15.5C35 13.567 33.433 12 31.5 12H25V34H31.5C33.433 34 35 35.567 35 37.5V15.5Z" fill="#2563EB"/>
                            <circle cx="24" cy="14" r="4" fill="#FFFFFF"/>
                        </svg>
                    </span>
                    <span class="brand-text">
                        <span class="brand-name text-white">Quizzy Kids</span>
                        <span class="brand-tag text-blue-100">Belajar Ceria Kelas 1 - 6 SD</span>
                    </span>
                </a>
                <p class="footer-desc">
                    Platform kuis interaktif gratis yang dirancang khusus untuk membantu guru Sekolah Dasar mengevaluasi pembelajaran dan membuat siswa lebih bersemangat belajar.
                </p>
            </div>

            <div class="footer-col">
                <h3>Navigasi</h3>
                <ul>
                    <li><a href="<?= e(url('index.php')) ?>">Beranda</a></li>
                    <li><a href="<?= e(url('kelas.php')) ?>">Pilih Kelas (1 - 6 SD)</a></li>
                    <li><a href="<?= e(url('kategori.php')) ?>">Kategori Kuis</a></li>
                    <li><a href="<?= e(url('tentang.php')) ?>">Tentang Kami</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h3>Mata Pelajaran</h3>
                <ul>
                    <li><a href="<?= e(url('kategori.php?mapel=1')) ?>">Matematika</a></li>
                    <li><a href="<?= e(url('kategori.php?mapel=2')) ?>">Bahasa Indonesia</a></li>
                    <li><a href="<?= e(url('kategori.php?mapel=3')) ?>">Bahasa Inggris</a></li>
                    <li><a href="<?= e(url('kategori.php?mapel=4')) ?>">IPAS &amp; Pancasila</a></li>
                </ul>
            </div>

            <div class="footer-col">
                <h3>Portal Guru</h3>
                <ul>
                    <li><a href="<?= e(url('guru/login.php')) ?>">Masuk Dashboard Guru</a></li>
                    <li><a href="<?= e(url('guru/dashboard.php')) ?>">Kelola Kuis &amp; Soal</a></li>
                    <li><a href="<?= e(url('guru/hasil_siswa.php')) ?>">Rekap Nilai Siswa</a></li>
                </ul>
                <p class="footer-note">Aman untuk anak &bull; Tanpa data pribadi sensitif &bull; Gratis melalui browser.</p>
            </div>
        </div>

        <div class="footer-bottom">
            <p>&copy; <?= date('Y') ?> <strong>Quizzy Kids</strong> &mdash; Media Pembelajaran Interaktif Sekolah Dasar.</p>
        </div>
    </div>
</footer>

<script src="<?= e(url('assets/js/main.js')) ?>"></script>
<?php if (!empty($extraScripts)): ?>
    <?php foreach ($extraScripts as $script): ?>
        <script src="<?= e(url($script)) ?>"></script>
    <?php endforeach; ?>
<?php endif; ?>
</body>
</html>
