/**
 * Controller Portal Guru Quizzy Kids (Static / LocalStorage)
 * - Login demo guru (guru/login.html)
 * - Dashboard statistik & daftar kuis (guru/dashboard.html)
 * - Tambah/Edit kuis + pengelola soal terpadu (guru/kuis-form.html)
 * - Kelola soal pilihan ganda (guru/soal-kelola.html)
 * - Rekap hasil pengerjaan siswa (guru/hasil-siswa.html)
 */
document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page;
    if (!page || !window.QuizzyStore) return;

    const Store = window.QuizzyStore;
    const e = window.escapeHtml;

    function formatTanggal(isoString) {
        const dt = new Date(isoString);
        if (Number.isNaN(dt.getTime())) return '-';
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
        const dd = String(dt.getDate()).padStart(2, '0');
        const mmm = months[dt.getMonth()];
        const yyyy = dt.getFullYear();
        const hh = String(dt.getHours()).padStart(2, '0');
        const min = String(dt.getMinutes()).padStart(2, '0');
        return `${dd} ${mmm} ${yyyy}, ${hh}:${min}`;
    }

    /**
     * Komponen bersama untuk CRUD Soal (dipakai di soal-kelola.html dan kuis-form.html mode edit).
     */
    function mountSoalManager(container, guruId, quizId, onSoalChanged) {
        if (!container) return;
        let editSoalId = window.getIntQueryParam('edit_soal', 0);

        function render(errors, draft) {
            const soalList = Store.getSoalByQuizId(quizId);
            let formSoal = draft || {
                pertanyaan: '',
                opsi_a: '',
                opsi_b: '',
                opsi_c: '',
                opsi_d: '',
                jawaban_benar: 'A',
            };

            if (!draft && editSoalId > 0) {
                const found = soalList.find((s) => Number(s.id_soal) === editSoalId);
                if (found) {
                    formSoal = found;
                } else {
                    editSoalId = 0;
                }
            }

            const errHtml =
                errors && errors.length
                    ? `<div class="alert alert-danger" role="alert">${errors
                          .map((msg) => `<div>&bull; ${e(msg)}</div>`)
                          .join('')}</div>`
                    : '';

            const optionsHtml = ['A', 'B', 'C', 'D']
                .map(
                    (opt) =>
                        `<option value="${opt}" ${formSoal.jawaban_benar === opt ? 'selected' : ''}>Pilihan ${opt}</option>`
                )
                .join('');

            const listHtml = !soalList.length
                ? `
                    <div class="empty-state">
                        <h3>Belum Ada Pertanyaan</h3>
                        <p>Gunakan formulir di atas untuk menambahkan soal pertama pada kuis ini.</p>
                    </div>
                `
                : `
                    <div style="display: grid; gap: 16px;">
                        ${soalList
                            .map((s, idx) => {
                                const opts = [
                                    ['A', s.opsi_a],
                                    ['B', s.opsi_b],
                                    ['C', s.opsi_c],
                                    ['D', s.opsi_d],
                                ];
                                return `
                                    <div style="border: 2px solid var(--slate-200); border-radius: 18px; padding: 18px; background: var(--bg-page);">
                                        <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; flex-wrap: wrap; margin-bottom: 10px;">
                                            <span class="pill pill-blue">Soal #${idx + 1}</span>
                                            <div class="table-actions">
                                                <button type="button" class="btn btn-sm btn-outline" data-edit-soal="${Number(s.id_soal)}">Edit</button>
                                                <button type="button" class="btn btn-sm btn-danger-outline" data-delete-soal="${Number(s.id_soal)}" data-soal-num="${idx + 1}">Hapus</button>
                                            </div>
                                        </div>
                                        <p style="font-weight: 800; color: var(--slate-900); margin: 0 0 12px; font-size: 1.05rem;">
                                            ${e(s.pertanyaan)}
                                        </p>
                                        <div class="form-row-2" style="gap: 10px;">
                                            ${opts
                                                .map(([huruf, teks]) => {
                                                    const isRight = s.jawaban_benar === huruf;
                                                    return `
                                                        <div style="padding: 10px 14px; border-radius: 12px; border: 2px solid ${
                                                            isRight ? 'var(--green-500)' : 'var(--slate-200)'
                                                        }; background: ${
                                                            isRight ? 'var(--green-50)' : 'var(--white)'
                                                        }; font-weight: ${isRight ? '800' : '600'};">
                                                            <strong>${huruf}.</strong> ${e(teks)}
                                                            ${
                                                                isRight
                                                                    ? '<span style="color: var(--green-600); font-size: 0.85rem;"> (Benar)</span>'
                                                                    : ''
                                                            }
                                                        </div>
                                                    `;
                                                })
                                                .join('')}
                                        </div>
                                    </div>
                                `;
                            })
                            .join('')}
                    </div>
                `;

            container.innerHTML = `
                <div class="panel-card" id="soalFormCard">
                    <h2 style="margin-bottom: 16px;">${
                        editSoalId > 0 ? 'Edit Pertanyaan' : '+ Tambah Pertanyaan Baru'
                    }</h2>
                    ${errHtml}
                    <form id="soalManagerForm" novalidate>
                        <div class="form-group">
                            <label for="soalPertanyaan" class="form-label">Teks Pertanyaan</label>
                            <textarea id="soalPertanyaan" class="form-control" placeholder="Tuliskan pertanyaan yang jelas dan mudah dipahami siswa SD..." required>${e(
                                formSoal.pertanyaan
                            )}</textarea>
                        </div>
                        <div class="form-row-2">
                            <div class="form-group">
                                <label for="soalOpsiA" class="form-label">Pilihan A</label>
                                <input type="text" id="soalOpsiA" class="form-control" value="${e(formSoal.opsi_a)}" required>
                            </div>
                            <div class="form-group">
                                <label for="soalOpsiB" class="form-label">Pilihan B</label>
                                <input type="text" id="soalOpsiB" class="form-control" value="${e(formSoal.opsi_b)}" required>
                            </div>
                            <div class="form-group">
                                <label for="soalOpsiC" class="form-label">Pilihan C</label>
                                <input type="text" id="soalOpsiC" class="form-control" value="${e(formSoal.opsi_c)}" required>
                            </div>
                            <div class="form-group">
                                <label for="soalOpsiD" class="form-label">Pilihan D</label>
                                <input type="text" id="soalOpsiD" class="form-control" value="${e(formSoal.opsi_d)}" required>
                            </div>
                        </div>
                        <div class="form-group" style="max-width: 280px;">
                            <label for="soalJawabanBenar" class="form-label">Kunci Jawaban Benar</label>
                            <select id="soalJawabanBenar" class="form-control">${optionsHtml}</select>
                        </div>
                        <div style="display:flex; gap:12px; flex-wrap:wrap;">
                            <button type="submit" class="btn btn-green">
                                ${editSoalId > 0 ? 'Simpan Perubahan Soal' : 'Tambah Soal'}
                            </button>
                            ${
                                editSoalId > 0
                                    ? '<button type="button" id="cancelEditSoalBtn" class="btn btn-outline">Batal Edit</button>'
                                    : ''
                            }
                        </div>
                    </form>
                </div>

                <div class="panel-card">
                    <h2 style="margin-bottom: 16px;">Daftar Pertanyaan (${soalList.length} Soal)</h2>
                    ${listHtml}
                </div>
            `;

            const form = container.querySelector('#soalManagerForm');
            form?.addEventListener('submit', (ev) => {
                ev.preventDefault();
                const payload = {
                    pertanyaan: container.querySelector('#soalPertanyaan')?.value || '',
                    opsi_a: container.querySelector('#soalOpsiA')?.value || '',
                    opsi_b: container.querySelector('#soalOpsiB')?.value || '',
                    opsi_c: container.querySelector('#soalOpsiC')?.value || '',
                    opsi_d: container.querySelector('#soalOpsiD')?.value || '',
                    jawaban_benar: container.querySelector('#soalJawabanBenar')?.value || 'A',
                };
                const res = Store.saveSoal(guruId, quizId, editSoalId, payload);
                if (!res.ok) {
                    render(res.errors, payload);
                    return;
                }
                editSoalId = 0;
                window.showInlineFlash(
                    'success',
                    res.isEdit ? 'Pertanyaan berhasil diperbarui.' : 'Pertanyaan baru berhasil ditambahkan.',
                    'flashContainer'
                );
                render([], null);
                if (typeof onSoalChanged === 'function') onSoalChanged();
            });

            container.querySelector('#cancelEditSoalBtn')?.addEventListener('click', () => {
                editSoalId = 0;
                render([], null);
            });

            container.querySelectorAll('[data-edit-soal]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    editSoalId = Number(btn.dataset.editSoal) || 0;
                    render([], null);
                    container.querySelector('#soalFormCard')?.scrollIntoView({ behavior: 'smooth' });
                });
            });

            container.querySelectorAll('[data-delete-soal]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const num = btn.dataset.soalNum || '';
                    if (!window.confirm(`Hapus soal #${num} ini?`)) return;
                    const targetId = Number(btn.dataset.deleteSoal) || 0;
                    if (Store.deleteSoal(guruId, quizId, targetId)) {
                        if (editSoalId === targetId) editSoalId = 0;
                        window.showInlineFlash('success', 'Soal berhasil dihapus.', 'flashContainer');
                        render([], null);
                        if (typeof onSoalChanged === 'function') onSoalChanged();
                    }
                });
            });
        }

        render([], null);
    }

    // --------------------------------------------------------
    // 1. LOGIN GURU (guru/login.html)
    // --------------------------------------------------------
    if (page === 'guru-login') {
        if (Store.isGuruLoggedIn()) {
            window.location.href = 'dashboard.html';
            return;
        }

        const loginForm = document.getElementById('guruLoginForm');
        const identityInput = document.getElementById('identity');
        const passwordInput = document.getElementById('password');
        const errorBox = document.getElementById('loginErrorBox');

        document.getElementById('fillDemoBtn')?.addEventListener('click', () => {
            if (identityInput) identityInput.value = 'guru_demo';
            if (passwordInput) passwordInput.value = 'guru123';
        });

        loginForm?.addEventListener('submit', (ev) => {
            ev.preventDefault();
            const res = Store.loginGuru(identityInput?.value, passwordInput?.value);
            if (!res.ok) {
                if (errorBox) {
                    errorBox.style.display = 'block';
                    errorBox.textContent = res.error;
                }
                return;
            }
            Store.setFlash('success', `Selamat datang kembali, ${res.guru.guru_nama}!`);
            window.location.href = 'dashboard.html';
        });
        return;
    }

    // Semua halaman guru di bawah ini wajib login demo
    if (!Store.requireGuruLogin('login.html')) return;
    const currentGuru = Store.getCurrentGuru();
    const guruId = Number(currentGuru.guru_id);

    // --------------------------------------------------------
    // 2. DASHBOARD GURU (guru/dashboard.html)
    // --------------------------------------------------------
    if (page === 'guru-dashboard') {
        function renderDashboard() {
            const stats = Store.getGuruStats(guruId);
            const kuisList = Store.getGuruQuizzes(guruId);

            const elKuis = document.getElementById('statTotalKuis');
            const elSoal = document.getElementById('statTotalSoal');
            const elPlay = document.getElementById('statTotalPengerjaan');
            const elAvg = document.getElementById('statRataRata');

            if (elKuis) elKuis.textContent = String(stats.total_kuis);
            if (elSoal) elSoal.textContent = String(stats.total_soal);
            if (elPlay) elPlay.textContent = String(stats.total_pengerjaan);
            if (elAvg) elAvg.textContent = stats.rata_rata !== null ? `${stats.rata_rata}%` : '0%';

            const tableWrap = document.getElementById('guruQuizTableWrap');
            if (!tableWrap) return;

            if (!kuisList.length) {
                tableWrap.innerHTML = `
                    <div class="empty-state">
                        <h3>Belum Ada Kuis yang Dibuat</h3>
                        <p>Mulai buat kuis pertama Anda untuk siswa SD kelas 1 sampai 6.</p>
                        <a href="kuis-form.html" class="btn btn-primary">+ Buat Kuis Pertama</a>
                    </div>
                `;
                return;
            }

            tableWrap.innerHTML = `
                <div class="table-responsive">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Judul Kuis</th>
                                <th>Kelas</th>
                                <th>Mata Pelajaran</th>
                                <th>Kesulitan</th>
                                <th>Soal</th>
                                <th>Status</th>
                                <th>Aksi</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${kuisList
                                .map((kuis) => {
                                    const diffCls = Store.difficultyBadgeClass(kuis.tingkat_kesulitan);
                                    const statusBadge =
                                        Number(kuis.is_active) === 1
                                            ? '<span class="pill badge-easy">Aktif</span>'
                                            : '<span class="pill pill-slate">Draft</span>';
                                    return `
                                        <tr>
                                            <td>
                                                <strong>${e(kuis.judul)}</strong><br>
                                                <small style="color: var(--slate-500);">${Number(
                                                    kuis.jumlah_pengerjaan || 0
                                                )}x dikerjakan</small>
                                            </td>
                                            <td>${e(kuis.nama_kelas)}</td>
                                            <td>${e(kuis.nama_mapel)}</td>
                                            <td><span class="pill ${e(diffCls)}">${e(
                                        kuis.tingkat_kesulitan
                                    )}</span></td>
                                            <td><strong>${Number(kuis.jumlah_soal)}</strong> soal</td>
                                            <td>${statusBadge}</td>
                                            <td>
                                                <div class="table-actions">
                                                    <a href="soal-kelola.html?kuis=${encodeURIComponent(
                                                        kuis.id_kuis
                                                    )}" class="btn btn-sm btn-primary">Kelola Soal</a>
                                                    <a href="kuis-form.html?id=${encodeURIComponent(
                                                        kuis.id_kuis
                                                    )}" class="btn btn-sm btn-outline">Edit</a>
                                                    <button type="button"
                                                            class="btn btn-sm btn-danger-outline"
                                                            data-delete-kuis="${Number(kuis.id_kuis)}"
                                                            data-kuis-title="${e(kuis.judul)}">Hapus</button>
                                                </div>
                                            </td>
                                        </tr>
                                    `;
                                })
                                .join('')}
                        </tbody>
                    </table>
                </div>
            `;

            tableWrap.querySelectorAll('[data-delete-kuis]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    const idKuis = Number(btn.dataset.deleteKuis) || 0;
                    const judul = btn.dataset.kuisTitle || '';
                    if (
                        !window.confirm(
                            `Hapus kuis '${judul}'? Semua soal dan riwayat nilainya juga akan terhapus.`
                        )
                    ) {
                        return;
                    }
                    if (Store.deleteQuiz(guruId, idKuis)) {
                        window.showInlineFlash(
                            'success',
                            'Kuis beserta seluruh soalnya berhasil dihapus.',
                            'flashContainer'
                        );
                        renderDashboard();
                    } else {
                        window.showInlineFlash('warning', 'Kuis tidak ditemukan atau gagal dihapus.', 'flashContainer');
                    }
                });
            });
        }

        document.getElementById('resetDemoDataBtn')?.addEventListener('click', () => {
            if (
                !window.confirm(
                    'Kembalikan semua data kuis, soal, dan nilai siswa ke data contoh awal?'
                )
            ) {
                return;
            }
            Store.resetDemoData();
            window.showInlineFlash('info', 'Data contoh Quizzy Kids berhasil dipulihkan.', 'flashContainer');
            renderDashboard();
        });

        renderDashboard();
        return;
    }

    // --------------------------------------------------------
    // 3. FORM TAMBAH / EDIT KUIS (guru/kuis-form.html)
    // --------------------------------------------------------
    if (page === 'guru-kuis-form') {
        const editId = window.getIntQueryParam('id', 0);
        const isEdit = editId > 0;
        let existing = null;

        if (isEdit) {
            existing = Store.getGuruQuizById(guruId, editId);
            if (!existing) {
                Store.setFlash('danger', 'Kuis tidak ditemukan atau Anda tidak memiliki hak akses untuk mengeditnya.');
                window.location.href = 'dashboard.html';
                return;
            }
        }

        document.title = `${isEdit ? 'Edit Kuis' : 'Tambah Kuis Baru'} - Quizzy Kids`;
        const headingEl = document.getElementById('kuisFormHeading');
        const submitBtn = document.getElementById('kuisFormSubmitBtn');
        if (headingEl) headingEl.textContent = isEdit ? 'Edit Kuis' : 'Buat Kuis Baru';
        if (submitBtn) {
            submitBtn.textContent = isEdit ? 'Simpan Perubahan Kuis' : 'Simpan & Tambah Soal';
        }

        const kelasSelect = document.getElementById('id_kelas');
        const mapelSelect = document.getElementById('id_mapel');
        const judulInput = document.getElementById('judul');
        const diffSelect = document.getElementById('tingkat_kesulitan');
        const activeCheckbox = document.getElementById('is_active');
        const descTextarea = document.getElementById('deskripsi');
        const errorBox = document.getElementById('kuisFormErrors');

        if (kelasSelect) {
            kelasSelect.innerHTML = Store.getRawKelas()
                .map((k) => `<option value="${Number(k.id_kelas)}">${e(k.nama_kelas)}</option>`)
                .join('');
        }
        if (mapelSelect) {
            mapelSelect.innerHTML = Store.getRawMapel()
                .map((m) => `<option value="${Number(m.id_mapel)}">${e(m.nama_mapel)}</option>`)
                .join('');
        }

        if (existing) {
            if (judulInput) judulInput.value = existing.judul;
            if (kelasSelect) kelasSelect.value = String(existing.id_kelas);
            if (mapelSelect) mapelSelect.value = String(existing.id_mapel);
            if (diffSelect) diffSelect.value = existing.tingkat_kesulitan;
            if (activeCheckbox) activeCheckbox.checked = Number(existing.is_active) === 1;
            if (descTextarea) descTextarea.value = existing.deskripsi;
        } else {
            if (activeCheckbox) activeCheckbox.checked = true;
        }

        const form = document.getElementById('kuisForm');
        form?.addEventListener('submit', (ev) => {
            ev.preventDefault();
            const payload = {
                judul: judulInput?.value || '',
                id_kelas: kelasSelect?.value || 0,
                id_mapel: mapelSelect?.value || 0,
                tingkat_kesulitan: diffSelect?.value || 'Mudah',
                is_active: activeCheckbox?.checked ? 1 : 0,
                deskripsi: descTextarea?.value || '',
            };

            const res = isEdit
                ? Store.updateQuiz(guruId, editId, payload)
                : Store.createQuiz(guruId, payload);

            if (!res.ok) {
                if (errorBox) {
                    errorBox.style.display = 'block';
                    errorBox.innerHTML = res.errors.map((err) => `<div>&bull; ${e(err)}</div>`).join('');
                }
                return;
            }

            if (isEdit) {
                Store.setFlash('success', 'Data kuis berhasil diperbarui.');
                window.location.href = 'dashboard.html';
            } else {
                Store.setFlash('success', 'Kuis baru berhasil dibuat! Silakan tambahkan soal untuk kuis ini.');
                window.location.href = `soal-kelola.html?kuis=${encodeURIComponent(res.id_kuis)}`;
            }
        });

        // Saat mode edit, tampilkan juga pengelola soal langsung di bawah form kuis
        if (isEdit) {
            const embeddedWrap = document.getElementById('embeddedSoalSection');
            const embeddedMount = document.getElementById('embeddedSoalMount');
            const tryQuizLink = document.getElementById('editTryQuizLink');
            if (embeddedWrap) embeddedWrap.style.display = 'block';
            if (tryQuizLink) tryQuizLink.href = `../kuis.html?id=${encodeURIComponent(editId)}`;
            if (embeddedMount) mountSoalManager(embeddedMount, guruId, editId);
        }
        return;
    }

    // --------------------------------------------------------
    // 4. KELOLA SOAL KUIS (guru/soal-kelola.html)
    // --------------------------------------------------------
    if (page === 'guru-soal-kelola') {
        const quizId = window.getIntQueryParam('kuis', 0);
        const kuis = Store.getGuruQuizById(guruId, quizId);

        if (!kuis) {
            Store.setFlash('danger', 'Kuis tidak ditemukan atau Anda tidak memiliki akses.');
            window.location.href = 'dashboard.html';
            return;
        }

        document.title = `Kelola Soal: ${kuis.judul} - Quizzy Kids`;

        const badgesEl = document.getElementById('soalKuisBadges');
        const headingEl = document.getElementById('soalKuisHeading');
        const tryBtn = document.getElementById('soalTryQuizBtn');
        const editQuizBtn = document.getElementById('soalEditKuisBtn');

        if (badgesEl) {
            const diffCls = Store.difficultyBadgeClass(kuis.tingkat_kesulitan);
            badgesEl.innerHTML = `
                <span class="pill pill-blue">${e(kuis.nama_kelas)}</span>
                <span class="pill pill-slate">${e(kuis.nama_mapel)}</span>
                <span class="pill ${e(diffCls)}">${e(kuis.tingkat_kesulitan)}</span>
            `;
        }
        if (headingEl) headingEl.textContent = `Kelola Soal: ${kuis.judul}`;
        if (tryBtn) tryBtn.href = `../kuis.html?id=${encodeURIComponent(quizId)}`;
        if (editQuizBtn) editQuizBtn.href = `kuis-form.html?id=${encodeURIComponent(quizId)}`;

        mountSoalManager(document.getElementById('soalManagerMount'), guruId, quizId);
        return;
    }

    // --------------------------------------------------------
    // 5. HASIL PENGERJAAN SISWA (guru/hasil-siswa.html)
    // --------------------------------------------------------
    if (page === 'guru-hasil-siswa') {
        let filterQuizId = window.getIntQueryParam('kuis', 0);
        const myQuizzes = Store.getGuruQuizzes(guruId);
        const selectEl = document.getElementById('kuisFilter');
        const resetBtn = document.getElementById('hasilResetBtn');
        const filterForm = document.getElementById('hasilFilterForm');

        if (selectEl) {
            selectEl.innerHTML =
                '<option value="0">Semua Kuis Saya</option>' +
                myQuizzes
                    .map(
                        (mq) =>
                            `<option value="${Number(mq.id_kuis)}" ${
                                filterQuizId === Number(mq.id_kuis) ? 'selected' : ''
                            }>${e(mq.judul)}</option>`
                    )
                    .join('');
        }

        function renderResultsTable(pushHistory) {
            if (pushHistory && window.history && window.history.replaceState) {
                const url =
                    filterQuizId > 0
                        ? `hasil-siswa.html?kuis=${encodeURIComponent(filterQuizId)}`
                        : 'hasil-siswa.html';
                window.history.replaceState(null, '', url);
            }
            if (resetBtn) {
                resetBtn.style.display = filterQuizId > 0 ? 'inline-flex' : 'none';
            }

            const hasilList = Store.getGuruResults(guruId, filterQuizId);
            const tableWrap = document.getElementById('hasilSiswaTableWrap');
            if (!tableWrap) return;

            if (!hasilList.length) {
                tableWrap.innerHTML = `
                    <div class="empty-state">
                        <h3>Belum Ada Hasil Pengerjaan Siswa</h3>
                        <p>Bagikan tautan kuis kepada siswa Anda agar hasil pengerjaan mereka tercatat di sini.</p>
                    </div>
                `;
                return;
            }

            tableWrap.innerHTML = `
                <div class="table-responsive">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Nama Siswa</th>
                                <th>Judul Kuis</th>
                                <th>Kelas &amp; Mapel</th>
                                <th>Benar / Total</th>
                                <th>Skor</th>
                                <th>Persentase</th>
                                <th>Tanggal</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${hasilList
                                .map((row) => {
                                    const pct = Number(row.persentase) || 0;
                                    const cls =
                                        pct >= 80
                                            ? 'badge-easy'
                                            : pct >= 60
                                            ? 'badge-medium'
                                            : 'badge-hard';
                                    return `
                                        <tr>
                                            <td><strong>${e(row.nama_siswa)}</strong></td>
                                            <td>${e(row.judul_kuis)}</td>
                                            <td>
                                                <span class="pill pill-blue">${e(row.nama_kelas)}</span>
                                                <span class="pill pill-slate">${e(row.nama_mapel)}</span>
                                            </td>
                                            <td>${Number(row.jumlah_benar)} / ${Number(row.total_soal)}</td>
                                            <td><strong>${Number(row.skor)}</strong></td>
                                            <td><span class="pill ${cls}">${Math.round(pct)}%</span></td>
                                            <td>${e(formatTanggal(row.tanggal_pengerjaan))}</td>
                                        </tr>
                                    `;
                                })
                                .join('')}
                        </tbody>
                    </table>
                </div>
            `;
        }

        filterForm?.addEventListener('submit', (ev) => {
            ev.preventDefault();
            filterQuizId = Number(selectEl?.value || 0) || 0;
            renderResultsTable(true);
        });

        resetBtn?.addEventListener('click', (ev) => {
            ev.preventDefault();
            filterQuizId = 0;
            if (selectEl) selectEl.value = '0';
            renderResultsTable(true);
        });

        renderResultsTable(false);
    }
});
