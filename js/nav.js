document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const navList = document.getElementById('navList');

    // Guard clause
    if (!navToggle || !navList) return;

    const toggleMenu = (state) => {
        const isOpen = state !== undefined ? state : navList.classList.toggle('is-active');
        if (state !== undefined) {
            navList.classList.toggle('is-active', isOpen);
        }
        navToggle.classList.toggle('is-active', isOpen);
        navToggle.setAttribute('aria-expanded', isOpen);
    };

    navToggle.addEventListener('click', () => toggleMenu());

    // Close menu on ESC key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navList.classList.contains('is-active')) {
            toggleMenu(false);
        }
    });

    // Close menu when clicking navigation links
    navList.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => toggleMenu(false));
    });
});