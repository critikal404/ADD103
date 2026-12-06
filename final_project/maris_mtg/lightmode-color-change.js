const toggleBtn = document.getElementById('themeToggle');

if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add ('light-mode');
    if (toggleBtn) {
        toggleBtn.textContent = 'Dark Mode';
        toggleBtn.classList.replace('btn-outline-light', 'btn-outline-dark');
    }
}
if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');

        if (document.body.classList.contains('light-mode')) {
            toggleBtn.textContent = 'Dark Mode';
            toggleBtn.classList.replace('btn-outline-light', 'btn-outline-dark');
            localStorage.setItem('theme', 'light');
        } else {
            toggleBtn.textContent = 'Light Mode';
            toggleBtn.classList.replace('btn-outline-dark', 'btn-outline-light');
            localStorage.setItem('theme', 'dark');
        }
    });
}