const STORAGE_KEY = 'stormScoutTheme';

function readStoredTheme() {
    try {
        return localStorage.getItem(STORAGE_KEY) || 'light';
    } catch {
        return 'light';
    }
}

function writeStoredTheme(theme) {
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        /* localStorage unavailable; theme still applies for this page load */
    }
}

function setTheme(theme) {
    document.documentElement.setAttribute('data-bs-theme', theme);
}

function updateToggleButtons(theme) {
    const isDark = theme === 'dark';

    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
        button.setAttribute('aria-pressed', String(isDark));
        button.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        button.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');

        const icon = button.querySelector('i');
        if (icon) {
            icon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';
            icon.setAttribute('aria-hidden', 'true');
        }

        const label = button.querySelector('span');
        if (label) {
            label.textContent = isDark ? 'Light' : 'Dark';
        }
    });
}

function applyTheme(theme) {
    setTheme(theme);
    updateToggleButtons(theme);
}

function toggleTheme() {
    const nextTheme = document.documentElement.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
    writeStoredTheme(nextTheme);
    applyTheme(nextTheme);
}

setTheme(readStoredTheme());

document.addEventListener('DOMContentLoaded', () => {
    applyTheme(readStoredTheme());

    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
        button.addEventListener('click', toggleTheme);
    });
});
