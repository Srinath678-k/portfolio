// Theme Toggle Functionality
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    document.body.classList.toggle('light-mode', savedTheme === 'light');
    updateThemeIcon(savedTheme);
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.textContent = theme === 'light' ? '☀️' : '🌙';
    }
}

function hideLoader() {
    const loader = document.getElementById('loaderOverlay');
    if (loader) {
        loader.classList.add('loaded');
        setTimeout(() => loader.remove(), 500);
    }
    document.body.classList.add('page-ready');
}

function toggleTheme() {
    const isLightMode = document.body.classList.toggle('light-mode');
    const newTheme = isLightMode ? 'light' : 'dark';
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
}

// Wait for the DOM content to fully load
document.addEventListener('DOMContentLoaded', () => {
    // Initialize theme on page load
    initTheme();
    
    // Set up theme toggle button
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function fillSkillBar(skillCard) {
        const bar = skillCard.querySelector('.skill-bar');
        if (!bar) return;
        const target = Number(bar.dataset.progress) || 0;
        bar.style.width = `${target}%`;
    }

    function initScrollReveal() {
        const revealElements = document.querySelectorAll('.animate-section, .reveal');
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const target = entry.target;
                if (target.classList.contains('skill-card')) {
                    const index = Array.from(document.querySelectorAll('.skill-card')).indexOf(target);
                    setTimeout(() => {
                        target.classList.add('in-view');
                        fillSkillBar(target);
                    }, index * 120);
                } else {
                    target.classList.add('in-view');
                }
                if (target.classList.contains('skill-card')) {
                    fillSkillBar(target);
                }
                observer.unobserve(target);
            });
        }, { threshold: 0.15 });

        revealElements.forEach((el) => {
            observer.observe(el);
        });
    }

    function animateLoaderProgress() {
        const progressBar = document.querySelector('.loader-progress-bar');
        const percentageText = document.querySelector('.loader-percentage');
        if (!progressBar || !percentageText) return;

        if (prefersReducedMotion) {
            progressBar.style.width = '100%';
            percentageText.textContent = '100%';
            return;
        }

        let progress = 0;
        const interval = setInterval(() => {
            const increment = Math.floor(Math.random() * 8) + 5;
            progress = Math.min(97, progress + increment);
            progressBar.style.width = `${progress}%`;
            percentageText.textContent = `${progress}%`;

            if (progress >= 97) {
                clearInterval(interval);
            }
        }, 90);
    }

    initScrollReveal();
    animateLoaderProgress();

    window.addEventListener('load', () => {
        const progressBar = document.querySelector('.loader-progress-bar');
        const percentageText = document.querySelector('.loader-percentage');
        if (progressBar) {
            progressBar.style.width = '100%';
        }
        if (percentageText) {
            percentageText.textContent = '100%';
        }
        setTimeout(hideLoader, 1200);
    });

    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('mobile-active');
            menuToggle.setAttribute('aria-expanded', isOpen.toString());
            menuToggle.textContent = isOpen ? '✕' : '☰';
        });
        const navItems = navLinks.querySelectorAll('a');
        navItems.forEach((item) => {
            item.addEventListener('click', () => {
                navLinks.classList.remove('mobile-active');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.textContent = '☰';
            });
        });
    }

    const contactForm = document.getElementById('contactForm');

    // Handle form submission
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name && email && message) {
                const mailTo = `mailto:ksrinath14307@gmail.com?subject=${encodeURIComponent(`Portfolio message from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)}`;
                window.location.href = mailTo;
                contactForm.reset();
            } else {
                alert('Please fill out all fields before sending.');
            }
        });
    }
});