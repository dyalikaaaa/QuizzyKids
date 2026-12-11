/**
 * QuizzyStore - Pengelola State & Penyimpanan LocalStorage Quizzy Kids
 * Menggantikan MySQL PDO & PHP Session agar aplikasi berjalan penuh di GitHub Pages.
 */
window.QuizzyStore = (function () {
    const DB_KEY = 'quizzy_kids_db_v1';
    const SESSION_KEY = 'quizzy_kids_session_v1';
    const FLASH_KEY = 'quizzy_kids_flash_v1';

    let memoryFallbackDb = null;
    let memoryFallbackSession = null;
    let memoryFallbackFlash = null;

    function cloneSeed() {
        const seed = window.QUIZZY_SEED_DATA || {};
        const kuis = JSON.parse(JSON.stringify(seed.kuis || []));
        const soal = JSON.parse(JSON.stringify(seed.soal || []));
        const hasil = JSON.parse(JSON.stringify(seed.hasil_kuis || []));

        const maxKuis = kuis.reduce((m, x) => Math.max(m, Number(x.id_kuis) || 0), 0);
        const maxSoal = soal.reduce((m, x) => Math.max(m, Number(x.id_soal) || 0), 0);
        const maxHasil = hasil.reduce((m, x) => Math.max(m, Number(x.id_hasil) || 0), 0);

        return {
            version: 1,
            kuis,
            soal,
            hasil_kuis: hasil,
            nextIds: {
                kuis: maxKuis + 1,
                soal: maxSoal + 1,
                hasil: maxHasil + 1,
            },
        };
    }

    function readStorage(key, useSession) {
        try {
            const store = useSession ? window.sessionStorage : window.localStorage;
            const raw = store.getItem(key);
            return raw ? JSON.parse(raw) : null;
        } catch (err) {
            return null;
        }
    }

    function writeStorage(key, value, useSession) {
        try {
            const store = useSession ? window.sessionStorage : window.localStorage;
            if (value === null || value === undefined) {
                store.removeItem(key);
            } else {
                store.setItem(key, JSON.stringify(value));
            }
            return true;
        } catch (err) {
            return false;
        }
    }

    function loadDb() {
        let db = readStorage(DB_KEY, false);
        if (!db || !Array.isArray(db.kuis) || !Array.isArray(db.soal) || !Array.isArray(db.hasil_kuis)) {
            if (memoryFallbackDb) {
                return memoryFallbackDb;
            }
            db = cloneSeed();
            saveDb(db);
        }
        return db;
    }

    function saveDb(db) {
        memoryFallbackDb = db;
        writeStorage(DB_KEY, db, false);
    }

    function init() {
        return loadDb();
    }

    function resetDemoData() {
        const fresh = cloneSeed();
        saveDb(fresh);
        return fresh;
    }

    // --------------------------------------------------------
    // FLASH MESSAGES (menggantikan $_SESSION['flash'])
    // --------------------------------------------------------
    function setFlash(type, message) {
        const payload = { type: String(type || 'info'), message: String(message || '') };
        memoryFallbackFlash = payload;
        writeStorage(FLASH_KEY, payload, true);
    }

    function getFlash() {
        const stored = readStorage(FLASH_KEY, true);
        if (stored) {
            writeStorage(FLASH_KEY, null, true);
            memoryFallbackFlash = null;
            return stored;
        }
        if (memoryFallbackFlash) {
            const tmp = memoryFallbackFlash;
            memoryFallbackFlash = null;
            return tmp;
        }
        return null;
    }

    // --------------------------------------------------------
    // AUTENTIKASI DEMO GURU (Simulasi Sisi Klien)
    // --------------------------------------------------------
    function getCurrentGuru() {
        const sess = readStorage(SESSION_KEY, false);
        if (sess && sess.guru_id) return sess;
        return memoryFallbackSession;
    }

    function isGuruLoggedIn() {
        const sess = getCurrentGuru();
        return Boolean(sess && Number(sess.guru_id) > 0);
    }

    function loginGuru(identity, password) {
        const idClean = String(identity || '').trim().toLowerCase();
        const pass = String(password || '');

        if (!idClean || !pass) {
            return { ok: false, error: 'Username/Email dan kata sandi wajib diisi.' };
        }

        const guruList = (window.QUIZZY_SEED_DATA && window.QUIZZY_SEED_DATA.guru) || [];
        const found = guruList.find((g) => {
            return (
                g.username.toLowerCase() === idClean ||
                g.email.toLowerCase() === idClean
            );
        });

        if (!found || found.password_demo !== pass) {
            return { ok: false, error: 'Username/email atau kata sandi salah. Silakan periksa kembali.' };
        }

        const sessionObj = {
            guru_id: Number(found.id_guru),
            guru_nama: found.nama_lengkap,
            guru_username: found.username,
            login_at: new Date().toISOString(),
        };
        memoryFallbackSession = sessionObj;
        writeStorage(SESSION_KEY, sessionObj, false);
        return { ok: true, guru: sessionObj };
    }

    function logoutGuru() {
        memoryFallbackSession = null;
        writeStorage(SESSION_KEY, null, false);
    }

    function requireGuruLogin(loginUrl) {
        if (!isGuruLoggedIn()) {
            setFlash('warning', 'Silakan masuk terlebih dahulu untuk mengakses Dashboard Guru.');
            window.location.href = loginUrl || 'login.html';
            return false;
        }
        return true;
    }

    // --------------------------------------------------------
    // MASTER DATA & HELPER TAMPILAN
    // --------------------------------------------------------
    function getRawKelas() {
        return ((window.QUIZZY_SEED_DATA && window.QUIZZY_SEED_DATA.kelas) || []).slice().sort((a, b) => a.tingkat - b.tingkat);
    }

    function getRawMapel() {
        return ((window.QUIZZY_SEED_DATA && window.QUIZZY_SEED_DATA.mata_pelajaran) || []).slice().sort((a, b) => a.id_mapel - b.id_mapel);
    }

    function findKelas(idKelas) {
        return getRawKelas().find((k) => Number(k.id_kelas) === Number(idKelas)) || null;
    }

    function findMapel(idMapel) {
        return getRawMapel().find((m) => Number(m.id_mapel) === Number(idMapel)) || null;
    }

    function difficultyBadgeClass(level) {
        if (level === 'Mudah') return 'badge-easy';
        if (level === 'Sedang') return 'badge-medium';
        if (level === 'Sulit') return 'badge-hard';
        return 'badge-easy';
    }

    function subjectIconSvg(iconName) {
        switch (iconName) {
            case 'calculator':
                return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="3"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8.01" y2="11"/><line x1="12" y1="11" x2="12.01" y2="11"/><line x1="16" y1="11" x2="16.01" y2="11"/><line x1="8" y1="15" x2="8.01" y2="15"/><line x1="12" y1="15" x2="12.01" y2="15"/><line x1="16" y1="15" x2="16.01" y2="15"/><line x1="8" y1="19" x2="12" y2="19"/><line x1="16" y1="19" x2="16.01" y2="19"/></svg>';
            case 'book':
                return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><line x1="9" y1="7" x2="16" y2="7"/><line x1="9" y1="11" x2="14" y2="11"/></svg>';
            case 'globe':
                return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>';
            case 'microscope':
                return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 18h8"/><path d="M3 22h18"/><path d="M14 22a7 7 0 1 0 0-14h-1"/><path d="M9 14h2"/><path d="M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z"/><path d="M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3"/></svg>';
            case 'shield':
                return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>';
            default:
                return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>';
        }
    }

    function getResultFeedback(percentage) {
        const pct = Number(percentage) || 0;
        if (pct >= 90) {
            return {
                stars: 3,
                badge: 'Juara Bintang Emas',
                title: 'Luar Biasa Hebat!',
                message: 'Kamu menguasai materi dengan sangat baik. Pertahankan semangat belajarmu!',
                tone: 'excellent',
            };
        }
        if (pct >= 70) {
            return {
                stars: 2,
                badge: 'Penjelajah Pintar',
                title: 'Kerja Bagus!',
                message: 'Hasilmu sudah sangat baik! Sedikit latihan lagi pasti bisa mendapat nilai sempurna.',
                tone: 'good',
            };
        }
        if (pct >= 50) {
            return {
                stars: 2,
                badge: 'Pejuang Belajar',
                title: 'Cukup Bagus!',
                message: 'Usahamu patut diapresiasi. Yuk ulangi kuis atau baca lagi materinya agar makin paham!',
                tone: 'fair',
            };
        }
        return {
            stars: 1,
            badge: 'Bintang Semangat',
            title: 'Tetap Semangat!',
            message: 'Jangan menyerah ya! Setiap latihan membuatmu semakin pintar. Coba ulangi kuisnya sekarang!',
            tone: 'encourage',
        };
    }

    // --------------------------------------------------------
    // QUERY HALAMAN PUBLIK / SISWA
    // --------------------------------------------------------
    function enrichQuiz(db, q) {
        const kelas = findKelas(q.id_kelas);
        const mapel = findMapel(q.id_mapel);
        const jumlahSoal = db.soal.filter((s) => Number(s.id_kuis) === Number(q.id_kuis)).length;
        const jumlahMain = db.hasil_kuis.filter((h) => Number(h.id_kuis) === Number(q.id_kuis)).length;

        return Object.assign({}, q, {
            nama_kelas: kelas ? kelas.nama_kelas : 'SD',
            tingkat: kelas ? kelas.tingkat : 1,
            nama_mapel: mapel ? mapel.nama_mapel : 'Umum',
            warna: mapel ? mapel.warna : 'blue',
            jumlah_soal: jumlahSoal,
            jumlah_main: jumlahMain,
            jumlah_pengerjaan: jumlahMain,
        });
    }

    function getHomeStats() {
        const db = loadDb();
        const totalKuis = db.kuis.filter((q) => Number(q.is_active) === 1).length;
        const totalSoal = db.soal.length;
        return { totalKuis, totalSoal };
    }

    function getKelasList() {
        const db = loadDb();
        return getRawKelas().map((k) => {
            const totalKuis = db.kuis.filter(
                (q) => Number(q.id_kelas) === Number(k.id_kelas) && Number(q.is_active) === 1
            ).length;
            return Object.assign({}, k, { total_kuis: totalKuis });
        });
    }

    function getMapelList(filterKelasId) {
        const db = loadDb();
        const hasKelasFilter = Number(filterKelasId) > 0;
        return getRawMapel().map((m) => {
            const totalKuis = db.kuis.filter((q) => {
                if (Number(q.id_mapel) !== Number(m.id_mapel)) return false;
                if (Number(q.is_active) !== 1) return false;
                if (hasKelasFilter && Number(q.id_kelas) !== Number(filterKelasId)) return false;
                return true;
            }).length;
            return Object.assign({}, m, {
                total_kuis: totalKuis,
                jumlah_kuis_kelas: totalKuis,
            });
        });
    }

    function getPlayableQuizzes(filters) {
        const opts = filters || {};
        const db = loadDb();
        const kelasId = Number(opts.kelasId) || 0;
        const mapelId = Number(opts.mapelId) || 0;

        let list = db.kuis
            .filter((q) => Number(q.is_active) === 1)
            .map((q) => enrichQuiz(db, q))
            .filter((q) => q.jumlah_soal > 0);

        if (kelasId > 0) {
            list = list.filter((q) => Number(q.id_kelas) === kelasId);
        }
        if (mapelId > 0) {
            list = list.filter((q) => Number(q.id_mapel) === mapelId);
        }

        list.sort((a, b) => {
            if (a.tingkat !== b.tingkat) return a.tingkat - b.tingkat;
            return a.id_kuis - b.id_kuis;
        });
        return list;
    }

    function getPopularQuizzes(limit) {
        const maxItems = Number(limit) || 6;
        const db = loadDb();
        const list = db.kuis
            .filter((q) => Number(q.is_active) === 1)
            .map((q) => enrichQuiz(db, q))
            .filter((q) => q.jumlah_soal > 0);

        list.sort((a, b) => {
            if (b.jumlah_main !== a.jumlah_main) return b.jumlah_main - a.jumlah_main;
            return a.id_kuis - b.id_kuis;
        });

        return list.slice(0, maxItems);
    }

    function getQuizById(idKuis, onlyActive) {
        const db = loadDb();
        const found = db.kuis.find((q) => Number(q.id_kuis) === Number(idKuis));
        if (!found) return null;
        if (onlyActive && Number(found.is_active) !== 1) return null;
        return enrichQuiz(db, found);
    }

    function getSoalByQuizId(idKuis) {
        const db = loadDb();
        return db.soal
            .filter((s) => Number(s.id_kuis) === Number(idKuis))
            .slice()
            .sort((a, b) => {
                const ua = Number(a.urutan) || 0;
                const ub = Number(b.urutan) || 0;
                if (ua !== ub) return ua - ub;
                return a.id_soal - b.id_soal;
            });
    }

    // --------------------------------------------------------
    // HASIL KUIS SISWA
    // --------------------------------------------------------
    function saveQuizResult(payload) {
        const db = loadDb();
        const quizId = Number(payload.id_kuis) || 0;
        const quiz = db.kuis.find((q) => Number(q.id_kuis) === quizId);
        if (!quiz) return null;

        let namaSiswa = String(payload.nama_siswa || '').trim();
        if (!namaSiswa) namaSiswa = 'Siswa Tamu';
        namaSiswa = namaSiswa.slice(0, 100);

        const totalSoal = Math.max(1, Number(payload.total_soal) || 1);
        let jumlahBenar = Math.max(0, Number(payload.jumlah_benar) || 0);
        if (jumlahBenar > totalSoal) jumlahBenar = totalSoal;
        const jumlahSalah = Math.max(0, totalSoal - jumlahBenar);

        const persentase = Math.round((jumlahBenar / totalSoal) * 10000) / 100;
        const skor = Math.round((jumlahBenar / totalSoal) * 100);

        const newId = db.nextIds.hasil++;
        const record = {
            id_hasil: newId,
            id_kuis: quizId,
            nama_siswa: namaSiswa,
            skor,
            jumlah_benar: jumlahBenar,
            jumlah_salah: jumlahSalah,
            total_soal: totalSoal,
            persentase,
            tanggal_pengerjaan: new Date().toISOString(),
        };

        db.hasil_kuis.push(record);
        saveDb(db);
        return record;
    }

    function getResultById(idHasil) {
        const db = loadDb();
        const found = db.hasil_kuis.find((h) => Number(h.id_hasil) === Number(idHasil));
        if (!found) return null;

        const quiz = db.kuis.find((q) => Number(q.id_kuis) === Number(found.id_kuis));
        const kelas = quiz ? findKelas(quiz.id_kelas) : null;
        const mapel = quiz ? findMapel(quiz.id_mapel) : null;

        return Object.assign({}, found, {
            judul_kuis: quiz ? quiz.judul : 'Kuis Quizzy Kids',
            nama_kelas: kelas ? kelas.nama_kelas : 'SD',
            nama_mapel: mapel ? mapel.nama_mapel : 'Umum',
        });
    }

    // --------------------------------------------------------
    // PORTAL GURU (STATISTIK & CRUD LOCALSTORAGE)
    // --------------------------------------------------------
    function getGuruStats(guruId) {
        const db = loadDb();
        const myQuizzes = db.kuis.filter((q) => Number(q.id_guru) === Number(guruId));
        const quizIds = new Set(myQuizzes.map((q) => Number(q.id_kuis)));

        const totalKuis = myQuizzes.length;
        const totalSoal = db.soal.filter((s) => quizIds.has(Number(s.id_kuis))).length;
        const myResults = db.hasil_kuis.filter((h) => quizIds.has(Number(h.id_kuis)));
        const totalPengerjaan = myResults.length;

        let rataRata = null;
        if (totalPengerjaan > 0) {
            const sum = myResults.reduce((acc, r) => acc + (Number(r.persentase) || 0), 0);
            rataRata = Math.round((sum / totalPengerjaan) * 10) / 10;
        }

        return {
            total_kuis: totalKuis,
            total_soal: totalSoal,
            total_pengerjaan: totalPengerjaan,
            rata_rata: rataRata,
        };
    }

    function getGuruQuizzes(guruId) {
        const db = loadDb();
        return db.kuis
            .filter((q) => Number(q.id_guru) === Number(guruId))
            .map((q) => enrichQuiz(db, q))
            .sort((a, b) => {
                const ta = new Date(a.created_at || 0).getTime();
                const tb = new Date(b.created_at || 0).getTime();
                if (tb !== ta) return tb - ta;
                return b.id_kuis - a.id_kuis;
            });
    }

    function getGuruQuizById(guruId, quizId) {
        const db = loadDb();
        const found = db.kuis.find(
            (q) => Number(q.id_kuis) === Number(quizId) && Number(q.id_guru) === Number(guruId)
        );
        return found ? enrichQuiz(db, found) : null;
    }

    function validateQuizInput(data) {
        const errors = [];
        const judul = String(data.judul || '').trim();
        const idKelas = Number(data.id_kelas) || 0;
        const idMapel = Number(data.id_mapel) || 0;
        const tingkatKesulitan = String(data.tingkat_kesulitan || 'Mudah');
        const deskripsi = String(data.deskripsi || '').trim();
        const isActive = data.is_active ? 1 : 0;

        if (judul.length < 3) errors.push('Judul kuis minimal 3 karakter.');
        if (!findKelas(idKelas)) errors.push('Silakan pilih kelas.');
        if (!findMapel(idMapel)) errors.push('Silakan pilih mata pelajaran.');
        if (!['Mudah', 'Sedang', 'Sulit'].includes(tingkatKesulitan)) {
            errors.push('Tingkat kesulitan tidak valid.');
        }
        if (!deskripsi) errors.push('Deskripsi singkat kuis wajib diisi.');

        return {
            errors,
            clean: {
                judul: judul.slice(0, 150),
                id_kelas: idKelas,
                id_mapel: idMapel,
                tingkat_kesulitan: tingkatKesulitan,
                deskripsi,
                is_active: isActive,
            },
        };
    }

    function createQuiz(guruId, data) {
        const { errors, clean } = validateQuizInput(data);
        if (errors.length > 0) return { ok: false, errors };

        const db = loadDb();
        const newId = db.nextIds.kuis++;
        const newQuiz = Object.assign(
            {
                id_kuis: newId,
                id_guru: Number(guruId),
                created_at: new Date().toISOString(),
            },
            clean
        );
        db.kuis.push(newQuiz);
        saveDb(db);
        return { ok: true, id_kuis: newId, kuis: newQuiz };
    }

    function updateQuiz(guruId, quizId, data) {
        const { errors, clean } = validateQuizInput(data);
        if (errors.length > 0) return { ok: false, errors };

        const db = loadDb();
        const idx = db.kuis.findIndex(
            (q) => Number(q.id_kuis) === Number(quizId) && Number(q.id_guru) === Number(guruId)
        );
        if (idx === -1) {
            return { ok: false, errors: ['Kuis tidak ditemukan atau Anda tidak memiliki hak akses.'] };
        }

        db.kuis[idx] = Object.assign({}, db.kuis[idx], clean);
        saveDb(db);
        return { ok: true, kuis: db.kuis[idx] };
    }

    function deleteQuiz(guruId, quizId) {
        const db = loadDb();
        const idx = db.kuis.findIndex(
            (q) => Number(q.id_kuis) === Number(quizId) && Number(q.id_guru) === Number(guruId)
        );
        if (idx === -1) return false;

        db.kuis.splice(idx, 1);
        db.soal = db.soal.filter((s) => Number(s.id_kuis) !== Number(quizId));
        db.hasil_kuis = db.hasil_kuis.filter((h) => Number(h.id_kuis) !== Number(quizId));
        saveDb(db);
        return true;
    }

    function saveSoal(guruId, quizId, soalId, data) {
        const db = loadDb();
        const quiz = db.kuis.find(
            (q) => Number(q.id_kuis) === Number(quizId) && Number(q.id_guru) === Number(guruId)
        );
        if (!quiz) {
            return { ok: false, errors: ['Kuis tidak ditemukan atau Anda tidak memiliki akses.'] };
        }

        const pertanyaan = String(data.pertanyaan || '').trim();
        const opsiA = String(data.opsi_a || '').trim();
        const opsiB = String(data.opsi_b || '').trim();
        const opsiC = String(data.opsi_c || '').trim();
        const opsiD = String(data.opsi_d || '').trim();
        const jawabanBenar = String(data.jawaban_benar || 'A').toUpperCase();

        const errors = [];
        if (!pertanyaan) errors.push('Pertanyaan wajib diisi.');
        if (!opsiA) errors.push('Pilihan A wajib diisi.');
        if (!opsiB) errors.push('Pilihan B wajib diisi.');
        if (!opsiC) errors.push('Pilihan C wajib diisi.');
        if (!opsiD) errors.push('Pilihan D wajib diisi.');
        if (!['A', 'B', 'C', 'D'].includes(jawabanBenar)) {
            errors.push('Jawaban benar harus A, B, C, atau D.');
        }

        if (errors.length > 0) return { ok: false, errors };

        const editId = Number(soalId) || 0;
        if (editId > 0) {
            const idx = db.soal.findIndex(
                (s) => Number(s.id_soal) === editId && Number(s.id_kuis) === Number(quizId)
            );
            if (idx === -1) {
                return { ok: false, errors: ['Soal yang akan diedit tidak ditemukan.'] };
            }
            db.soal[idx] = Object.assign({}, db.soal[idx], {
                pertanyaan,
                opsi_a: opsiA,
                opsi_b: opsiB,
                opsi_c: opsiC,
                opsi_d: opsiD,
                jawaban_benar: jawabanBenar,
            });
            saveDb(db);
            return { ok: true, isEdit: true, soal: db.soal[idx] };
        }

        const maxUrutan = db.soal
            .filter((s) => Number(s.id_kuis) === Number(quizId))
            .reduce((m, s) => Math.max(m, Number(s.urutan) || 0), 0);

        const newSoal = {
            id_soal: db.nextIds.soal++,
            id_kuis: Number(quizId),
            pertanyaan,
            opsi_a: opsiA,
            opsi_b: opsiB,
            opsi_c: opsiC,
            opsi_d: opsiD,
            jawaban_benar: jawabanBenar,
            urutan: maxUrutan + 1,
        };
        db.soal.push(newSoal);
        saveDb(db);
        return { ok: true, isEdit: false, soal: newSoal };
    }

    function deleteSoal(guruId, quizId, soalId) {
        const db = loadDb();
        const quiz = db.kuis.find(
            (q) => Number(q.id_kuis) === Number(quizId) && Number(q.id_guru) === Number(guruId)
        );
        if (!quiz) return false;

        const before = db.soal.length;
        db.soal = db.soal.filter(
            (s) => !(Number(s.id_soal) === Number(soalId) && Number(s.id_kuis) === Number(quizId))
        );
        if (db.soal.length === before) return false;
        saveDb(db);
        return true;
    }

    function getGuruResults(guruId, filterQuizId) {
        const db = loadDb();
        const myQuizzes = db.kuis.filter((q) => Number(q.id_guru) === Number(guruId));
        const quizMap = new Map(myQuizzes.map((q) => [Number(q.id_kuis), q]));
        const targetQuizId = Number(filterQuizId) || 0;

        return db.hasil_kuis
            .filter((h) => {
                const qId = Number(h.id_kuis);
                if (!quizMap.has(qId)) return false;
                if (targetQuizId > 0 && qId !== targetQuizId) return false;
                return true;
            })
            .map((h) => {
                const quiz = quizMap.get(Number(h.id_kuis));
                const kelas = quiz ? findKelas(quiz.id_kelas) : null;
                const mapel = quiz ? findMapel(quiz.id_mapel) : null;
                return Object.assign({}, h, {
                    judul_kuis: quiz ? quiz.judul : 'Kuis',
                    nama_kelas: kelas ? kelas.nama_kelas : 'SD',
                    nama_mapel: mapel ? mapel.nama_mapel : 'Umum',
                });
            })
            .sort((a, b) => {
                const ta = new Date(a.tanggal_pengerjaan || 0).getTime();
                const tb = new Date(b.tanggal_pengerjaan || 0).getTime();
                if (tb !== ta) return tb - ta;
                return b.id_hasil - a.id_hasil;
            })
            .slice(0, 100);
    }

    // Inisialisasi seed data saat modul dimuat
    init();

    return {
        init,
        resetDemoData,
        setFlash,
        getFlash,
        getCurrentGuru,
        isGuruLoggedIn,
        loginGuru,
        logoutGuru,
        requireGuruLogin,
        getRawKelas,
        getRawMapel,
        difficultyBadgeClass,
        subjectIconSvg,
        getResultFeedback,
        getHomeStats,
        getKelasList,
        getMapelList,
        getPlayableQuizzes,
        getPopularQuizzes,
        getQuizById,
        getSoalByQuizId,
        saveQuizResult,
        getResultById,
        getGuruStats,
        getGuruQuizzes,
        getGuruQuizById,
        createQuiz,
        updateQuiz,
        deleteQuiz,
        saveSoal,
        deleteSoal,
        getGuruResults,
    };
})();
