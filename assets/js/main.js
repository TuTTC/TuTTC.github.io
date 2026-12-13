document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle (Paper Light <-> Radiology Dark)
    const root = document.documentElement;
    const themeBtn = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    const applyTheme = (theme) => {
        root.setAttribute('data-theme', theme);
        if (themeBtn) {
            themeBtn.innerHTML = theme === 'dark'
                ? '<i class="fas fa-sun"></i>'
                : '<i class="fas fa-moon"></i>';
        }
    };

    applyTheme(savedTheme || (prefersDark ? 'dark' : 'light'));

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            localStorage.setItem('theme', next);
            applyTheme(next);
        });
    }

    // 2. BibTeX toggle
    document.querySelectorAll('.bibtex-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const box = document.getElementById(btn.dataset.bib);
            if (box) {
                box.hidden = !box.hidden;
            }
        });
    });
});
