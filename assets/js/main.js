/**
 * Interaksi umum UI Quizzy Kids:
 * - Helper XSS escape & URL query parameter
 * - Sinkronisasi status login guru pada navbar & footer tahun
 * - Tampilan flash message berbasis sessionStorage
 * - Toggle menu navigasi mobile
 * - Komponen kartu kuis & filter bersama
 */
(function () {
    window.escapeHtml = function (value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    };

    window.getQueryParam = function (name) {
        const params = new URLSearchParams(window.location.search);
        return params.get(name);
    };

    window.getIntQueryParam = function (name, fallback) {
        const raw = window.getQueryParam(name);
        if (raw === null || raw === '') return fallback || 0;
        const parsed = parseInt(raw, 10);
        return Number.isNaN(parsed) ? (fallback || 0) : parsed;
    };

    window.showInlineFlash = function (type, message, targetId) {
        const container = document.getElementById(targetId || 'flashContainer');
        if (!container) return;
        if (!message) {
            container.innerHTML = '';
            return;
        }
        const safeType = ['success', 'danger', 'warning', 'info'].includes(type) ? type : 'info';
        container.innerHTML = `<div class="alert alert-${safeType}" role="alert">${window.escapeHtml(message)}</div>`;
    };

    window.QuizzyUI = {
        renderQuizCard: function (kuis, metaRightText) {
            const e = window.escapeHtml;
            const badgeClass = window.QuizzyStore.difficultyBadgeClass(kuis.tingkat_kesulitan);
            const rightText = metaRightText || `${Number(kuis.jumlah_main || 0)}x Dikerjakan`;

            return `
                <article class="quiz-card">
                    <div>
                        <div class="quiz-card-top">
                            <div class="quiz-tag-group">
                                <span class="pill pill-blue">${e(kuis.nama_kelas)}</span>
                                <span class="pill pill-slate">${e(kuis.nama_mapel)}</span>
                            </div>
                            <span class="pill ${e(badgeClass)}">${e(kuis.tingkat_kesulitan)}</span>
                        </div>
                        <h3>${e(kuis.judul)}</h3>
                        <p>${e(kuis.deskripsi)}</p>
                    </div>
                    <div>
                        <div class="quiz-meta">
                            <span>${Number(kuis.jumlah_soal || 0)} Soal Pilihan Ganda</span>
                            <span>${e(rightText)}</span>
                        </div>
                        <a href="kuis.html?id=${encodeURIComponent(kuis.id_kuis)}" class="btn btn-green btn-block">
                            Mulai Kuis
                        </a>
                    </div>
                </article>
            `;
        },
    };

    document.addEventListener('DOMContentLoaded', () => {
        // Mobile menu toggle
        const navToggle = document.getElementById('navToggle');
        const mainNav = document.getElementById('mainNav');
        if (navToggle && mainNav) {
            navToggle.addEventListener('click', () => {
                const isOpen = mainNav.classList.toggle('open');
                navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            });
        }

        // Dynamic year in footer
        const yearEl = document.getElementById('footerYear');
        if (yearEl) {
            yearEl.textContent = String(new Date().getFullYear());
        }

        if (!window.QuizzyStore) return;

        // Render flash message from sessionStorage
        const flash = window.QuizzyStore.getFlash();
        if (flash && flash.message) {
            window.showInlineFlash(flash.type, flash.message, 'flashContainer');
        }

        // Sync public header teacher button
        const navAuthBtn = document.getElementById('navAuthAction');
        if (navAuthBtn) {
            const prefix = navAuthBtn.dataset.rootPrefix || '';
            if (window.QuizzyStore.isGuruLoggedIn()) {
                navAuthBtn.href = `${prefix}guru/dashboard.html`;
                navAuthBtn.textContent = 'Dashboard Guru';
                navAuthBtn.className = 'btn btn-sm btn-yellow';
            } else {
                navAuthBtn.href = `${prefix}guru/login.html`;
                navAuthBtn.textContent = 'Login Guru';
                navAuthBtn.className = 'btn btn-sm btn-outline';
            }
        }

        // Sync teacher topbar user name & logout button
        const guruNameEl = document.getElementById('guruUserName');
        if (guruNameEl) {
            const guru = window.QuizzyStore.getCurrentGuru();
            guruNameEl.textContent = `Halo, ${guru ? guru.guru_nama : 'Guru'}`;
        }

        const logoutBtn = document.getElementById('guruLogoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', (event) => {
                event.preventDefault();
                window.QuizzyStore.logoutGuru();
                window.QuizzyStore.setFlash('info', 'Anda telah keluar dari Dashboard Guru.');
                window.location.href = 'login.html';
            });
        }
    });
})();
