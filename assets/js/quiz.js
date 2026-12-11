/**
 * Mesin Kuis Interaktif Quizzy Kids (Static / LocalStorage)
 * - Mengambil data kuis & soal dari QuizzyStore berdasarkan parameter ?id=
 * - Menampilkan 1 soal per waktu dengan 4 opsi pilihan ganda (A, B, C, D)
 * - Indikator nomor soal & progress bar
 * - Penanda jawaban benar/salah langsung
 * - Skor otomatis & penyimpanan hasil ke LocalStorage
 */
document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('quizApp');
    if (!app || !window.QuizzyStore) return;

    const Store = window.QuizzyStore;
    const e = window.escapeHtml;
    const quizId = window.getIntQueryParam('id', 0);
    const kuis = Store.getQuizById(quizId, true);

    if (!kuis) {
        Store.setFlash('warning', 'Kuis tidak ditemukan atau sudah tidak aktif.');
        window.location.href = 'kategori.html';
        return;
    }

    document.title = `${kuis.judul} - Quizzy Kids`;

    const questions = Store.getSoalByQuizId(quizId);
    const emptyEl = document.getElementById('quizEmptyState');
    const startScreen = document.getElementById('quizStartScreen');
    const playScreen = document.getElementById('quizPlayScreen');

    if (!questions.length) {
        app.style.display = 'none';
        if (emptyEl) emptyEl.style.display = 'block';
        return;
    }

    // Render metadata kuis pada layar intro
    const badgesEl = document.getElementById('quizIntroBadges');
    const titleEl = document.getElementById('quizIntroTitle');
    const descEl = document.getElementById('quizIntroDesc');

    if (badgesEl) {
        const diffCls = Store.difficultyBadgeClass(kuis.tingkat_kesulitan);
        badgesEl.innerHTML = `
            <span class="pill pill-blue">${e(kuis.nama_kelas)}</span>
            <span class="pill pill-slate">${e(kuis.nama_mapel)}</span>
            <span class="pill ${e(diffCls)}">${e(kuis.tingkat_kesulitan)}</span>
            <span class="pill pill-blue">${questions.length} Soal</span>
        `;
    }
    if (titleEl) titleEl.textContent = kuis.judul;
    if (descEl) descEl.textContent = kuis.deskripsi;

    const startForm = document.getElementById('quizStartForm');
    const studentNameInput = document.getElementById('namaSiswaInput');
    const counterEl = document.getElementById('questionCounter');
    const liveScoreEl = document.getElementById('liveScoreBadge');
    const progressFill = document.getElementById('progressFill');
    const questionText = document.getElementById('questionText');
    const optionsList = document.getElementById('optionsList');
    const feedbackBox = document.getElementById('answerFeedback');
    const nextBtn = document.getElementById('nextQuestionBtn');

    let currentIndex = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let studentName = 'Siswa Tamu';
    let isSubmitting = false;

    const optionKeys = ['A', 'B', 'C', 'D'];
    const optionFields = {
        A: 'opsi_a',
        B: 'opsi_b',
        C: 'opsi_c',
        D: 'opsi_d',
    };

    function updateProgress() {
        const total = questions.length;
        const currentNum = currentIndex + 1;
        counterEl.textContent = `Soal ${currentNum} dari ${total}`;
        const percent = Math.round((currentIndex / total) * 100);
        progressFill.style.width = `${percent}%`;
        liveScoreEl.textContent = `Benar: ${correctCount}`;
    }

    function renderQuestion() {
        const q = questions[currentIndex];
        updateProgress();

        questionText.textContent = q.pertanyaan;
        optionsList.innerHTML = '';
        feedbackBox.className = 'answer-feedback';
        feedbackBox.textContent = '';
        nextBtn.style.display = 'none';

        optionKeys.forEach((key) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'option-btn';
            btn.dataset.choice = key;

            const letterSpan = document.createElement('span');
            letterSpan.className = 'option-letter';
            letterSpan.textContent = key;

            const textSpan = document.createElement('span');
            textSpan.textContent = q[optionFields[key]];

            btn.appendChild(letterSpan);
            btn.appendChild(textSpan);

            btn.addEventListener('click', () => handleAnswer(key));
            optionsList.appendChild(btn);
        });
    }

    function handleAnswer(selectedKey) {
        const q = questions[currentIndex];
        const buttons = optionsList.querySelectorAll('.option-btn');
        const isCorrect = selectedKey === q.jawaban_benar;

        buttons.forEach((btn) => {
            btn.disabled = true;
            const choice = btn.dataset.choice;
            if (choice === q.jawaban_benar) {
                btn.classList.add('is-correct');
            } else if (choice === selectedKey && !isCorrect) {
                btn.classList.add('is-wrong');
            }
        });

        if (isCorrect) {
            correctCount += 1;
            feedbackBox.className = 'answer-feedback show correct';
            feedbackBox.textContent = 'Hebat! Jawaban kamu benar!';
        } else {
            wrongCount += 1;
            const rightText = q[optionFields[q.jawaban_benar]];
            feedbackBox.className = 'answer-feedback show wrong';
            feedbackBox.textContent = `Kurang tepat! Jawaban yang benar adalah ${q.jawaban_benar}. ${rightText}`;
        }

        liveScoreEl.textContent = `Benar: ${correctCount}`;
        const answeredPercent = Math.round(((currentIndex + 1) / questions.length) * 100);
        progressFill.style.width = `${answeredPercent}%`;

        nextBtn.textContent =
            currentIndex === questions.length - 1 ? 'Lihat Hasil Kuis' : 'Soal Selanjutnya';
        nextBtn.style.display = 'inline-flex';
    }

    function finishQuiz() {
        if (isSubmitting) return;
        isSubmitting = true;
        nextBtn.disabled = true;
        nextBtn.textContent = 'Menyimpan Hasil...';

        const total = questions.length;
        const saved = Store.saveQuizResult({
            id_kuis: quizId,
            nama_siswa: studentName,
            jumlah_benar: correctCount,
            jumlah_salah: wrongCount,
            total_soal: total,
        });

        if (saved && saved.id_hasil) {
            window.location.href = `hasil.html?id_hasil=${encodeURIComponent(saved.id_hasil)}`;
            return;
        }

        const params = new URLSearchParams({
            id_kuis: String(quizId),
            nama: studentName,
            benar: String(correctCount),
            total: String(total),
        });
        window.location.href = `hasil.html?${params.toString()}`;
    }

    if (startForm) {
        startForm.addEventListener('submit', (ev) => {
            ev.preventDefault();
            const rawName = (studentNameInput ? studentNameInput.value : '').trim();
            studentName = rawName !== '' ? rawName : 'Siswa Tamu';
            startScreen.style.display = 'none';
            playScreen.style.display = 'block';
            renderQuestion();
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentIndex < questions.length - 1) {
                currentIndex += 1;
                renderQuestion();
            } else {
                finishQuiz();
            }
        });
    }
});
