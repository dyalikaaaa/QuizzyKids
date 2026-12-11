/**
 * Controller Halaman Publik Siswa Quizzy Kids:
 * - Beranda (index.html)
 * - Pemilihan Kelas 1-6 SD (kelas.html)
 * - Kategori 6 Mata Pelajaran (kategori.html)
 * - Halaman Hasil & Bintang Pencapaian (hasil.html)
 */
document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    if (!page || !window.QuizzyStore) return;

    const e = window.escapeHtml;
    const Store = window.QuizzyStore;

    // --------------------------------------------------------
    // 1. BERANDA (index.html)
    // --------------------------------------------------------
    if (page === 'home') {
        const stats = Store.getHomeStats();
        const kuisCountEl = document.getElementById('heroTotalKuis');
        const soalCountEl = document.getElementById('heroTotalSoal');
        if (kuisCountEl) kuisCountEl.textContent = `${stats.totalKuis}+ Kuis`;
        if (soalCountEl) soalCountEl.textContent = `${stats.totalSoal}+ Soal Pilihan`;

        const gradesGrid = document.getElementById('homeGradesGrid');
        if (gradesGrid) {
            const kelasList = Store.getKelasList();
            gradesGrid.innerHTML = kelasList
                .map(
                    (k) => `
                    <a href="kelas.html?kelas=${encodeURIComponent(k.id_kelas)}" class="grade-card">
                        <div class="grade-badge-num grade-color-${Number(k.tingkat)}">${Number(k.tingkat)}</div>
                        <h3>${e(k.nama_kelas)}</h3>
                        <span>${Number(k.total_kuis)} Kuis Tersedia</span>
                    </a>
                `
                )
                .join('');
        }

        const subjectsGrid = document.getElementById('homeSubjectsGrid');
        if (subjectsGrid) {
            const mapelList = Store.getMapelList();
            subjectsGrid.innerHTML = mapelList
                .map(
                    (m) => `
                    <a href="kategori.html?mapel=${encodeURIComponent(m.id_mapel)}" class="subject-card">
                        <div class="subject-icon theme-${e(m.warna)}" aria-hidden="true">
                            ${Store.subjectIconSvg(m.ikon)}
                        </div>
                        <div class="subject-body">
                            <h3>${e(m.nama_mapel)}</h3>
                            <p>${e(m.deskripsi)}</p>
                            <span class="subject-count">${Number(m.total_kuis)} Kuis</span>
                        </div>
                    </a>
                `
                )
                .join('');
        }

        const popularGrid = document.getElementById('popularQuizzesGrid');
        if (popularGrid) {
            const populer = Store.getPopularQuizzes(6);
            if (!populer.length) {
                popularGrid.innerHTML = `
                    <div class="empty-state" style="grid-column: 1 / -1;">
                        <h3>Belum Ada Kuis Tersedia</h3>
                        <p>Guru dapat menambahkan kuis dan soal baru melalui Dashboard Guru.</p>
                    </div>
                `;
            } else {
                popularGrid.innerHTML = populer.map((q) => window.QuizzyUI.renderQuizCard(q)).join('');
            }
        }
        return;
    }

    // --------------------------------------------------------
    // 2. PILIH KELAS (kelas.html)
    // --------------------------------------------------------
    if (page === 'kelas') {
        let selectedKelasId = window.getIntQueryParam('kelas', 1);
        let selectedMapelId = window.getIntQueryParam('mapel', 0);

        function renderKelasPage(pushHistory) {
            const kelasList = Store.getKelasList();
            let activeKelas = kelasList.find((k) => Number(k.id_kelas) === selectedKelasId);
            if (!activeKelas && kelasList.length > 0) {
                activeKelas = kelasList[0];
                selectedKelasId = Number(activeKelas.id_kelas);
            }

            if (pushHistory && window.history && window.history.replaceState) {
                const params = new URLSearchParams();
                params.set('kelas', String(selectedKelasId));
                if (selectedMapelId > 0) params.set('mapel', String(selectedMapelId));
                window.history.replaceState(null, '', `kelas.html?${params.toString()}`);
            }

            const gradesGrid = document.getElementById('kelasGradesGrid');
            if (gradesGrid) {
                gradesGrid.innerHTML = kelasList
                    .map(
                        (k) => `
                        <a href="kelas.html?kelas=${encodeURIComponent(k.id_kelas)}"
                           data-kelas-id="${Number(k.id_kelas)}"
                           class="grade-card ${Number(k.id_kelas) === selectedKelasId ? 'is-active' : ''}">
                            <div class="grade-badge-num grade-color-${Number(k.tingkat)}">${Number(k.tingkat)}</div>
                            <h3>${e(k.nama_kelas)}</h3>
                            <span>${Number(k.total_kuis)} Kuis</span>
                        </a>
                    `
                    )
                    .join('');
            }

            const activeBox = document.getElementById('activeKelasBox');
            if (activeBox && activeKelas) {
                activeBox.innerHTML = `
                    <h2 style="margin-bottom: 6px;">${e(activeKelas.nama_kelas)}</h2>
                    <p style="margin: 0; color: var(--slate-600);">${e(activeKelas.deskripsi)}</p>
                `;
            }

            const heading = document.getElementById('kelasMapelHeading');
            if (heading) {
                heading.textContent = `Mata Pelajaran di ${activeKelas ? activeKelas.nama_kelas : 'Kelas Ini'}`;
            }

            const mapelBar = document.getElementById('kelasMapelFilterBar');
            if (mapelBar) {
                const mapelKelas = Store.getMapelList(selectedKelasId);
                let html = `
                    <a href="kelas.html?kelas=${encodeURIComponent(selectedKelasId)}"
                       data-mapel-id="0"
                       class="filter-chip ${selectedMapelId === 0 ? 'active' : ''}">
                        Semua Mata Pelajaran
                    </a>
                `;
                html += mapelKelas
                    .map(
                        (m) => `
                        <a href="kelas.html?kelas=${encodeURIComponent(selectedKelasId)}&mapel=${encodeURIComponent(m.id_mapel)}"
                           data-mapel-id="${Number(m.id_mapel)}"
                           class="filter-chip ${selectedMapelId === Number(m.id_mapel) ? 'active' : ''}">
                            ${e(m.nama_mapel)} (${Number(m.jumlah_kuis_kelas)})
                        </a>
                    `
                    )
                    .join('');
                mapelBar.innerHTML = html;
            }

            const listContainer = document.getElementById('kelasQuizzesContainer');
            if (listContainer) {
                const kuisList = Store.getPlayableQuizzes({
                    kelasId: selectedKelasId,
                    mapelId: selectedMapelId,
                });

                if (!kuisList.length) {
                    listContainer.innerHTML = `
                        <div class="empty-state">
                            <h3>Belum Ada Kuis untuk Filter Ini</h3>
                            <p>Guru dapat menambahkan kuis baru melalui Dashboard Guru, atau coba pilih mata pelajaran lain di atas.</p>
                            <a href="kategori.html" class="btn btn-primary">Jelajahi Semua Kategori Kuis</a>
                        </div>
                    `;
                } else {
                    listContainer.innerHTML = `
                        <div class="quizzes-grid">
                            ${kuisList.map((q) => window.QuizzyUI.renderQuizCard(q, 'Gratis & Langsung Main')).join('')}
                        </div>
                    `;
                }
            }
        }

        document.getElementById('kelasGradesGrid')?.addEventListener('click', (ev) => {
            const card = ev.target.closest('a[data-kelas-id]');
            if (!card) return;
            ev.preventDefault();
            selectedKelasId = Number(card.dataset.kelasId) || 1;
            selectedMapelId = 0;
            renderKelasPage(true);
        });

        document.getElementById('kelasMapelFilterBar')?.addEventListener('click', (ev) => {
            const chip = ev.target.closest('a[data-mapel-id]');
            if (!chip) return;
            ev.preventDefault();
            selectedMapelId = Number(chip.dataset.mapelId) || 0;
            renderKelasPage(true);
        });

        renderKelasPage(false);
        return;
    }

    // --------------------------------------------------------
    // 3. KATEGORI MATA PELAJARAN (kategori.html)
    // --------------------------------------------------------
    if (page === 'kategori') {
        let selectedMapelId = window.getIntQueryParam('mapel', 0);
        let selectedKelasId = window.getIntQueryParam('kelas', 0);

        function buildKategoriUrl(mapelId, kelasId) {
            const params = new URLSearchParams();
            if (mapelId > 0) params.set('mapel', String(mapelId));
            if (kelasId > 0) params.set('kelas', String(kelasId));
            const qs = params.toString();
            return qs ? `kategori.html?${qs}` : 'kategori.html';
        }

        function renderKategoriPage(pushHistory) {
            if (pushHistory && window.history && window.history.replaceState) {
                window.history.replaceState(null, '', buildKategoriUrl(selectedMapelId, selectedKelasId));
            }

            const subjectsGrid = document.getElementById('kategoriSubjectsGrid');
            if (subjectsGrid) {
                const mapelList = Store.getMapelList();
                subjectsGrid.innerHTML = mapelList
                    .map((m) => {
                        const isActive = selectedMapelId === Number(m.id_mapel);
                        const styleAttr = isActive
                            ? 'border-color: var(--blue-600); background: var(--blue-50);'
                            : '';
                        return `
                            <a href="${e(buildKategoriUrl(m.id_mapel, selectedKelasId))}"
                               data-mapel-id="${Number(m.id_mapel)}"
                               class="subject-card"
                               style="${styleAttr}">
                                <div class="subject-icon theme-${e(m.warna)}" aria-hidden="true">
                                    ${Store.subjectIconSvg(m.ikon)}
                                </div>
                                <div class="subject-body">
                                    <h3>${e(m.nama_mapel)}</h3>
                                    <p>${e(m.deskripsi)}</p>
                                    <span class="subject-count">${Number(m.total_kuis)} Kuis</span>
                                </div>
                            </a>
                        `;
                    })
                    .join('');
            }

            const kelasBar = document.getElementById('kategoriKelasFilterBar');
            if (kelasBar) {
                const kelasList = Store.getRawKelas();
                let html = `
                    <a href="${e(buildKategoriUrl(selectedMapelId, 0))}"
                       data-kelas-id="0"
                       class="filter-chip ${selectedKelasId === 0 ? 'active' : ''}">
                        Semua Kelas
                    </a>
                `;
                html += kelasList
                    .map(
                        (k) => `
                        <a href="${e(buildKategoriUrl(selectedMapelId, k.id_kelas))}"
                           data-kelas-id="${Number(k.id_kelas)}"
                           class="filter-chip ${selectedKelasId === Number(k.id_kelas) ? 'active' : ''}">
                            ${e(k.nama_kelas)}
                        </a>
                    `
                    )
                    .join('');

                if (selectedMapelId > 0 || selectedKelasId > 0) {
                    html += `
                        <a href="kategori.html"
                           data-reset-filter="1"
                           class="filter-chip"
                           style="border-color: var(--yellow-500); color: #92400E;">
                            Reset Filter
                        </a>
                    `;
                }
                kelasBar.innerHTML = html;
            }

            const listContainer = document.getElementById('kategoriQuizzesContainer');
            if (listContainer) {
                const kuisList = Store.getPlayableQuizzes({
                    kelasId: selectedKelasId,
                    mapelId: selectedMapelId,
                });

                if (!kuisList.length) {
                    listContainer.innerHTML = `
                        <div class="empty-state">
                            <h3>Belum Ada Kuis untuk Kombinasi Filter Ini</h3>
                            <p>Coba tampilkan semua kelas atau pilih kategori mata pelajaran lainnya.</p>
                            <button type="button" id="emptyResetFilterBtn" class="btn btn-primary">Tampilkan Semua Kuis</button>
                        </div>
                    `;
                } else {
                    listContainer.innerHTML = `
                        <div class="quizzes-grid">
                            ${kuisList
                                .map((q) =>
                                    window.QuizzyUI.renderQuizCard(q, `Kesulitan: ${q.tingkat_kesulitan}`)
                                )
                                .join('')}
                        </div>
                    `;
                }
            }
        }

        document.getElementById('kategoriSubjectsGrid')?.addEventListener('click', (ev) => {
            const card = ev.target.closest('a[data-mapel-id]');
            if (!card) return;
            ev.preventDefault();
            const clickedId = Number(card.dataset.mapelId) || 0;
            selectedMapelId = selectedMapelId === clickedId ? 0 : clickedId;
            renderKategoriPage(true);
        });

        document.getElementById('kategoriKelasFilterBar')?.addEventListener('click', (ev) => {
            const reset = ev.target.closest('a[data-reset-filter]');
            if (reset) {
                ev.preventDefault();
                selectedMapelId = 0;
                selectedKelasId = 0;
                renderKategoriPage(true);
                return;
            }
            const chip = ev.target.closest('a[data-kelas-id]');
            if (!chip) return;
            ev.preventDefault();
            selectedKelasId = Number(chip.dataset.kelasId) || 0;
            renderKategoriPage(true);
        });

        document.getElementById('kategoriQuizzesContainer')?.addEventListener('click', (ev) => {
            if (ev.target.id === 'emptyResetFilterBtn') {
                selectedMapelId = 0;
                selectedKelasId = 0;
                renderKategoriPage(true);
            }
        });

        renderKategoriPage(false);
        return;
    }

    // --------------------------------------------------------
    // 4. HASIL KUIS (hasil.html)
    // --------------------------------------------------------
    if (page === 'hasil') {
        const idHasil = window.getIntQueryParam('id_hasil', 0);
        let hasil = idHasil > 0 ? Store.getResultById(idHasil) : null;

        if (!hasil) {
            const quizId = window.getIntQueryParam('id_kuis', 0);
            if (quizId <= 0) {
                Store.setFlash('warning', 'Data hasil kuis tidak ditemukan.');
                window.location.href = 'kategori.html';
                return;
            }
            const total = Math.max(1, window.getIntQueryParam('total', 1));
            const benar = Math.max(0, Math.min(total, window.getIntQueryParam('benar', 0)));
            const salah = Math.max(0, total - benar);
            const persen = Math.round((benar / total) * 10000) / 100;
            const qInfo = Store.getQuizById(quizId, false);
            const namaParam = (window.getQueryParam('nama') || '').trim();

            hasil = {
                id_kuis: quizId,
                nama_siswa: namaParam || 'Siswa Tamu',
                skor: Math.round(persen),
                jumlah_benar: benar,
                jumlah_salah: salah,
                total_soal: total,
                persentase: persen,
                judul_kuis: qInfo ? qInfo.judul : 'Kuis Quizzy Kids',
                nama_kelas: qInfo ? qInfo.nama_kelas : 'SD',
                nama_mapel: qInfo ? qInfo.nama_mapel : 'Umum',
            };
        }

        const feedback = Store.getResultFeedback(hasil.persentase);
        const starsEarned = feedback.stars;

        const starsHtml = [1, 2, 3]
            .map((i) => {
                const fill = i <= starsEarned ? '#FACC15' : '#E2E8F0';
                const stroke = i <= starsEarned ? '#CA8A04' : '#CBD5E1';
                return `
                    <svg class="star-item" viewBox="0 0 24 24" fill="${fill}" stroke="${stroke}" stroke-width="1.5">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                `;
            })
            .join('');

        const pctDisplay = Math.round(Number(hasil.persentase) || 0);
        const container = document.getElementById('resultCardContainer');
        if (container) {
            container.innerHTML = `
                <div class="result-card">
                    <div class="stars-row" aria-label="Mendapat ${starsEarned} dari 3 bintang">
                        ${starsHtml}
                    </div>

                    <div class="achievement-badge">
                        &#127942; Badge: ${e(feedback.badge)}
                    </div>

                    <h1>${e(feedback.title)}</h1>
                    <p style="font-weight: 700; color: var(--slate-600); margin-bottom: 16px;">
                        Hebat, <strong>${e(hasil.nama_siswa)}</strong>! Kamu telah menyelesaikan kuis
                        <strong>${e(hasil.judul_kuis)}</strong> (${e(hasil.nama_kelas)} - ${e(hasil.nama_mapel)}).
                    </p>

                    <div class="result-score-big">${Number(hasil.skor)}</div>
                    <div style="font-weight: 800; color: var(--slate-500); margin-bottom: 12px;">
                        Total Skor (Persentase: ${pctDisplay}%)
                    </div>

                    <p style="max-width: 500px; margin: 0 auto; color: var(--slate-700);">
                        ${e(feedback.message)}
                    </p>

                    <div class="result-stats-grid">
                        <div class="result-stat-box correct">
                            <strong>${Number(hasil.jumlah_benar)}</strong>
                            <span>Jawaban Benar</span>
                        </div>
                        <div class="result-stat-box wrong">
                            <strong>${Number(hasil.jumlah_salah)}</strong>
                            <span>Jawaban Salah</span>
                        </div>
                        <div class="result-stat-box">
                            <strong>${pctDisplay}%</strong>
                            <span>Persentase Nilai</span>
                        </div>
                    </div>

                    <div class="result-actions">
                        <a href="kuis.html?id=${encodeURIComponent(hasil.id_kuis)}" class="btn btn-lg btn-yellow">
                            Ulangi Kuis
                        </a>
                        <a href="index.html" class="btn btn-lg btn-primary">
                            Kembali ke Beranda
                        </a>
                        <a href="kategori.html" class="btn btn-lg btn-outline">
                            Pilih Kuis Lain
                        </a>
                    </div>
                </div>
            `;
        }
    }
});
