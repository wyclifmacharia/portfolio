// Portfolio JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    initializeMobileNav();

    // Smooth Scrolling for Navigation Links
    initializeSmoothScrolling();

    // Active Navigation Highlighting
    initializeActiveNavigation();

    // Animate Wyclid name popup
    animateWyclidName();

    // Initialize scroll animations
    setTimeout(initializeScrollAnimations, 100);

    // Technology items click interaction
    const techItems = document.querySelectorAll('.tech-item');

    techItems.forEach(item => {
        item.addEventListener('click', function() {
            // Add a pulse animation
            this.style.animation = 'pulse 0.3s ease';

            setTimeout(() => {
                this.style.animation = '';
            }, 300);
        });
    });

    // Add pulse animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
    `;
    document.head.appendChild(style);
});


function initializeMobileNav() {
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('nav');
    const navLinks = document.querySelectorAll('nav ul li a');

    if (navToggle && nav) {
        navToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
        });

        // Close mobile nav when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
            });
        });

        // Close mobile nav when clicking outside
        document.addEventListener('click', function(event) {
            if (!nav.contains(event.target) && !navToggle.contains(event.target)) {
                nav.classList.remove('active');
            }
        });
    }
}


function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('nav ul li a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetSection.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}


function animateWyclidName() {
    const wyclidName = document.getElementById('wyclidName');
    if (wyclidName) {
        // Initial pop-up animation
        wyclidName.style.opacity = '1';
        wyclidName.style.transform = 'translateY(0) scale(1)';
        wyclidName.style.animation = 'gradientAnimation 10s ease infinite, popUpGradient 2s ease-out forwards';

        // After 4 seconds, fade out
        setTimeout(() => {
            wyclidName.style.animation = 'fadeOut 1s ease forwards';
        }, 4000);

        // After fade out, return with flourish
        setTimeout(() => {
            wyclidName.style.animation = 'returnFlourish 2s ease forwards, gradientAnimation 10s ease infinite';
            wyclidName.style.opacity = '1';
            wyclidName.style.transform = 'translateY(0) scale(1)';
        }, 6000);
    }
}


function initializeActiveNavigation() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav ul li a[href^="#"]');

    function updateActiveNav() {
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    // Add active class styles
    const style = document.createElement('style');
    style.textContent = `
        nav ul li a.active {
            color: #ff6347 !important;
            border-bottom: 2px solid #ff6347;
        }
    `;
    document.head.appendChild(style);

    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Initialize on page load
}


function initializeScrollAnimations() {
    const cards = document.querySelectorAll('.exp-card, .edu-card, .tech-category');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close mobile nav with Escape key
    if (e.key === 'Escape') {
        const nav = document.querySelector('nav');
        if (nav && nav.classList.contains('active')) {
            nav.classList.remove('active');
        }
    }
});
