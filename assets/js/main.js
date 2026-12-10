/**
 * Interaksi umum UI Quizzy Kids:
 * - Toggle menu mobile
 * - Konfirmasi aksi hapus yang aman
 */
document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const mainNav = document.getElementById('mainNav');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        });
    }

    document.querySelectorAll('[data-confirm]').forEach((el) => {
        el.addEventListener('click', (event) => {
            const msg = el.getAttribute('data-confirm') || 'Apakah Anda yakin?';
            if (!window.confirm(msg)) {
                event.preventDefault();
            }
        });
    });
});
