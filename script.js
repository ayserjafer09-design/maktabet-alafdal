/* ===================================
   مكتبة الأيسر - Main JavaScript
   =================================== */

document.addEventListener('DOMContentLoaded', function () {

    // ===== MOBILE NAVIGATION =====
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    let overlay = null;

    function createOverlay() {
        overlay = document.createElement('div');
        overlay.className = 'nav-overlay';
        document.body.appendChild(overlay);
        overlay.addEventListener('click', closeMenu);
    }

    function openMenu() {
        navToggle.classList.add('active');
        navLinks.classList.add('open');
        if (!overlay) createOverlay();
        setTimeout(function () {
            overlay.classList.add('active');
        }, 10);
        document.body.style.overflow = 'hidden';
    }

    function closeMenu() {
        navToggle.classList.remove('active');
        navLinks.classList.remove('open');
        if (overlay) overlay.classList.remove('active');
        document.body.style.overflow = '';
    }

    navToggle.addEventListener('click', function () {
        if (navLinks.classList.contains('open')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // Close menu when a nav link is clicked
    var allNavLinks = document.querySelectorAll('.nav-link');
    allNavLinks.forEach(function (link) {
        link.addEventListener('click', function () {
            closeMenu();
        });
    });

    // ===== NAVBAR SCROLL EFFECT =====
    var navbar = document.getElementById('navbar');

    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);
    handleNavbarScroll();

    // ===== ACTIVE NAV LINK ON SCROLL =====
    var sections = document.querySelectorAll('section[id]');

    function updateActiveNav() {
        var scrollPos = window.scrollY + 100;

        sections.forEach(function (section) {
            var sectionTop = section.offsetTop;
            var sectionHeight = section.offsetHeight;
            var sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                allNavLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActiveNav);

    // ===== BACK TO TOP BUTTON =====
    var backToTop = document.getElementById('backToTop');

    function handleBackToTop() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }

    window.addEventListener('scroll', handleBackToTop);

    backToTop.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== COUNTER ANIMATION =====
    var statNumbers = document.querySelectorAll('.stat-number');
    var countersAnimated = false;

    function animateCounters() {
        if (countersAnimated) return;

        var heroSection = document.getElementById('hero');
        var heroRect = heroSection.getBoundingClientRect();

        if (heroRect.top < window.innerHeight && heroRect.bottom > 0) {
            countersAnimated = true;

            statNumbers.forEach(function (counter) {
                var target = parseInt(counter.getAttribute('data-target'));
                var duration = 2000;
                var startTime = null;

                function updateCounter(timestamp) {
                    if (!startTime) startTime = timestamp;
                    var progress = Math.min((timestamp - startTime) / duration, 1);
                    var easeProgress = 1 - Math.pow(1 - progress, 3);
                    counter.textContent = Math.floor(easeProgress * target);

                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                }

                requestAnimationFrame(updateCounter);
            });
        }
    }

    window.addEventListener('scroll', animateCounters);
    animateCounters();

    // ===== SCROLL ANIMATIONS =====
    function initScrollAnimations() {
        var animateElements = [
            '.about-card',
            '.feature-item',
            '.review-card',
            '.product-row',
            '.contact-card',
            '.contact-delivery-banner',
            '.contact-buttons'
        ];

        animateElements.forEach(function (selector) {
            var elements = document.querySelectorAll(selector);
            elements.forEach(function (el) {
                el.classList.add('animate-on-scroll');
            });
        });

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var delay = 0;
                    var parent = entry.target.parentElement;
                    if (parent) {
                        var siblings = parent.querySelectorAll('.animate-on-scroll');
                        siblings.forEach(function (sib, index) {
                            if (sib === entry.target) {
                                delay = index * 100;
                            }
                        });
                    }

                    setTimeout(function () {
                        entry.target.classList.add('animated');
                    }, Math.min(delay, 500));

                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        });

        document.querySelectorAll('.animate-on-scroll').forEach(function (el) {
            observer.observe(el);
        });
    }

    initScrollAnimations();

    // ===== SMOOTH SCROLLING FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            var targetId = this.getAttribute('href');
            var targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ===== BOOK FLIP FUNCTION (Global) =====
function flipBook(card) {
    card.classList.toggle('flipped');
}

// ===== BOOK CONTENT SLIDER FUNCTION (Global) =====
function changeSlide(btn, direction) {
    const slider = btn.closest('.book-content-slider');
    const imgs = slider.querySelectorAll('.slider-img');
    const counter = slider.querySelector('.slider-counter');
    
    let activeIdx = 0;
    imgs.forEach(function (img, idx) {
        if (img.classList.contains('active')) {
            activeIdx = idx;
        }
    });
    
    let newIdx = activeIdx + direction;
    if (newIdx < 0 || newIdx >= imgs.length) {
        return;
    }
    
    imgs[activeIdx].classList.remove('active');
    imgs[newIdx].classList.add('active');
    counter.textContent = (newIdx + 1) + " / " + imgs.length;
}
