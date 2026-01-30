/**
 * RVA Snow Removal - Main JavaScript
 *
 * @package RVA_Snow_Removal
 * @version 1.0.0
 */

(function() {
    'use strict';

    /**
     * DOM Ready
     */
    document.addEventListener('DOMContentLoaded', function() {
        initMobileMenu();
        initSnowflakes();
        initSmoothScroll();
        initFaqAccordion();
    });

    /**
     * Mobile Menu Toggle
     */
    function initMobileMenu() {
        const toggle = document.querySelector('.mobile-menu-toggle');
        const mobileNav = document.querySelector('.mobile-nav');

        if (!toggle || !mobileNav) return;

        toggle.addEventListener('click', function() {
            const isOpen = mobileNav.classList.contains('is-open');

            if (isOpen) {
                mobileNav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.innerHTML = '<i class="fas fa-bars fa-lg"></i>';
            } else {
                mobileNav.classList.add('is-open');
                toggle.setAttribute('aria-expanded', 'true');
                toggle.innerHTML = '<i class="fas fa-times fa-lg"></i>';
            }
        });

        // Close menu when clicking a link
        const mobileLinks = mobileNav.querySelectorAll('a');
        mobileLinks.forEach(function(link) {
            link.addEventListener('click', function() {
                mobileNav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.innerHTML = '<i class="fas fa-bars fa-lg"></i>';
            });
        });

        // Close menu on window resize to desktop
        window.addEventListener('resize', function() {
            if (window.innerWidth >= 1024) {
                mobileNav.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.innerHTML = '<i class="fas fa-bars fa-lg"></i>';
            }
        });
    }

    /**
     * Snowflake Animation
     */
    function initSnowflakes() {
        const container = document.querySelector('.snowflakes-container');

        if (!container) return;

        const snowflakeCount = 50;

        for (let i = 0; i < snowflakeCount; i++) {
            const snowflake = document.createElement('div');
            snowflake.className = 'snowflake';
            snowflake.innerHTML = '<i class="fas fa-snowflake"></i>';

            // Random positioning and animation
            const left = Math.random() * 100;
            const animationDuration = Math.random() * 10 + 10; // 10-20 seconds
            const animationDelay = Math.random() * 10; // 0-10 seconds
            const size = Math.random() * 10 + 5; // 5-15px
            const opacity = Math.random() * 0.6 + 0.2; // 0.2-0.8

            snowflake.style.left = left + '%';
            snowflake.style.animationDuration = animationDuration + 's';
            snowflake.style.animationDelay = animationDelay + 's';
            snowflake.style.fontSize = size + 'px';
            snowflake.style.opacity = opacity;

            container.appendChild(snowflake);
        }
    }

    /**
     * Smooth Scroll for Anchor Links
     */
    function initSmoothScroll() {
        const anchors = document.querySelectorAll('a[href^="#"]');

        anchors.forEach(function(anchor) {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');

                if (href === '#') return;

                const target = document.querySelector(href);

                if (target) {
                    e.preventDefault();

                    const headerHeight = document.querySelector('.site-header')?.offsetHeight || 0;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }

    /**
     * FAQ Accordion
     */
    function initFaqAccordion() {
        const faqItems = document.querySelectorAll('.faq-item');

        faqItems.forEach(function(item) {
            const question = item.querySelector('.faq-question');

            if (!question) return;

            question.addEventListener('click', function() {
                const isOpen = item.classList.contains('is-open');

                // Close all other items
                faqItems.forEach(function(otherItem) {
                    if (otherItem !== item) {
                        otherItem.classList.remove('is-open');
                    }
                });

                // Toggle current item
                if (isOpen) {
                    item.classList.remove('is-open');
                } else {
                    item.classList.add('is-open');
                }
            });
        });
    }

    /**
     * Utility: Debounce
     */
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    /**
     * Active Navigation State
     */
    function updateActiveNav() {
        const currentPath = window.location.pathname;
        const navLinks = document.querySelectorAll('.nav-link');

        navLinks.forEach(function(link) {
            const href = link.getAttribute('href');

            if (href === currentPath || (href !== '/' && currentPath.startsWith(href))) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }

    // Update active nav on load
    updateActiveNav();

})();
