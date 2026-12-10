/**
 * Mesin Kuis Interaktif Quizzy Kids
 * - Menampilkan 1 soal per waktu
 * - 4 tombol pilihan besar
 * - Indikator nomor soal & progress bar
 * - Penanda jawaban benar/salah langsung
 * - Skor otomatis & pengiriman ke server PHP untuk disimpan di MySQL
 */
document.addEventListener('DOMContentLoaded', () => {
    const app = document.getElementById('quizApp');
    if (!app) return;

    const questions = JSON.parse(app.dataset.questions || '[]');
    const quizId = parseInt(app.dataset.quizId || '0', 10);
    const saveEndpoint = app.dataset.saveUrl || 'api/simpan_hasil.php';
    const resultBaseUrl = app.dataset.resultUrl || 'hasil.php';

    const startScreen = document.getElementById('quizStartScreen');
    const playScreen = document.getElementById('quizPlayScreen');
    const startForm = document.getElementById('quizStartForm');
    const studentNameInput = document.getElementById('namaSiswaInput');

    const counterEl = document.getElementById('questionCounter');
    const liveScoreEl = document.getElementById('liveScoreBadge');
    const progressFill = document.getElementById('progressFill');
    const questionText = document.getElementById('questionText');
    const optionsList = document.getElementById('optionsList');
    const feedbackBox = document.getElementById('answerFeedback');
    const nextBtn = document.getElementById('nextQuestionBtn');

    if (!questions.length) return;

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
        const percent = Math.round(((currentIndex) / total) * 100);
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

    async function finishQuiz() {
        if (isSubmitting) return;
        isSubmitting = true;
        nextBtn.disabled = true;
        nextBtn.textContent = 'Menyimpan Hasil...';

        const total = questions.length;
        const percentage = Math.round((correctCount / total) * 10000) / 100;
        const score = Math.round((correctCount / total) * 100);

        try {
            const response = await fetch(saveEndpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id_kuis: quizId,
                    nama_siswa: studentName,
                    skor: score,
                    jumlah_benar: correctCount,
                    jumlah_salah: wrongCount,
                    total_soal: total,
                    persentase: percentage,
                }),
            });
            const data = await response.json();
            if (data && data.id_hasil) {
                window.location.href = `${resultBaseUrl}?id_hasil=${encodeURIComponent(data.id_hasil)}`;
                return;
            }
        } catch (err) {
            console.error('Gagal menyimpan hasil ke server:', err);
        }

        // Fallback aman jika penyimpanan gagal
        const params = new URLSearchParams({
            id_kuis: String(quizId),
            nama: studentName,
            skor: String(score),
            benar: String(correctCount),
            salah: String(wrongCount),
            total: String(total),
        });
        window.location.href = `${resultBaseUrl}?${params.toString()}`;
    }

    if (startForm) {
        startForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const rawName = (studentNameInput?.value || '').trim();
            studentName = rawName !== '' ? rawName : 'Siswa Tamu';
            startScreen.style.display = 'none';
            playScreen.style.display = 'block';
            renderQuestion();
        });
    }

    nextBtn.addEventListener('click', () => {
        if (currentIndex < questions.length - 1) {
            currentIndex += 1;
            renderQuestion();
        } else {
            finishQuiz();
        }
    });
});
