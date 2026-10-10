document.addEventListener('DOMContentLoaded', () => {
    // 1. Navigation Menu Setup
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

    // 2. Dynamic Social & Credit Links Assignment
    const socialLinks = {
        '.videos-link': "https://www.youtube.com/@renateelsaerts",
        '.facebook-link': "https://www.facebook.com/people/Els-Renate-Aerts/100063697140653/",
        '.instagram-link': "",
        '.akshat-linkedin-link': "https://www.linkedin.com/in/akshat-verma-319b33264/",
        '.manish-linkedin-link': ""
    };

    Object.entries(socialLinks).forEach(([selector, url]) => {
        document.querySelectorAll(selector).forEach(link => {
            if (url && url.trim() !== "") {
                link.href = url;
            } else {
                // Prevent empty links from reloading the page
                link.href = "javascript:void(0);";
                link.style.cursor = "default";
            }
        });
    });

    // 3. Announcement Banner Logic
    const banner = document.getElementById('constructionBanner');
    const dismissBtn = document.getElementById('dismissBanner');

    if (banner && dismissBtn) {
        // Check if the user already dismissed the banner in this session
        if (sessionStorage.getItem('bannerDismissed') === 'true') {
            banner.style.display = 'none'; // Hides instantly without animation on page load
        }

        // Hide banner and save preference when clicking the 'X'
        dismissBtn.addEventListener('click', () => {
            banner.classList.add('is-hidden');
            sessionStorage.setItem('bannerDismissed', 'true');

            // Optional: Remove it from the DOM entirely after the transition finishes
            setTimeout(() => {
                banner.style.display = 'none';
            }, 300);
        });
    }
});