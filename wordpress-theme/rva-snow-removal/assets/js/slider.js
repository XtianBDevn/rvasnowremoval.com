/**
 * RVA Snow Removal - Before/After Slider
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
        initSliders();
    });

    /**
     * Initialize All Sliders
     */
    function initSliders() {
        const sliders = document.querySelectorAll('.before-after-slider');

        sliders.forEach(function(slider) {
            new BeforeAfterSlider(slider);
        });
    }

    /**
     * Before/After Slider Class
     */
    class BeforeAfterSlider {
        constructor(element) {
            this.container = element;
            this.handle = element.querySelector('.slider-handle');
            this.beforeContainer = element.querySelector('.slider-before');

            if (!this.handle || !this.beforeContainer) return;

            this.isDragging = false;
            this.containerWidth = 0;

            this.init();
        }

        init() {
            // Set initial position
            this.updateSize();
            this.setPosition(50);

            // Bind events
            this.bindEvents();

            // Handle resize
            window.addEventListener('resize', this.debounce(this.updateSize.bind(this), 100));
        }

        bindEvents() {
            // Mouse events
            this.handle.addEventListener('mousedown', this.startDrag.bind(this));
            document.addEventListener('mousemove', this.drag.bind(this));
            document.addEventListener('mouseup', this.stopDrag.bind(this));

            // Touch events
            this.handle.addEventListener('touchstart', this.startDrag.bind(this), { passive: true });
            document.addEventListener('touchmove', this.drag.bind(this), { passive: false });
            document.addEventListener('touchend', this.stopDrag.bind(this));

            // Keyboard accessibility
            this.handle.setAttribute('tabindex', '0');
            this.handle.setAttribute('role', 'slider');
            this.handle.setAttribute('aria-valuemin', '0');
            this.handle.setAttribute('aria-valuemax', '100');
            this.handle.setAttribute('aria-valuenow', '50');
            this.handle.setAttribute('aria-label', 'Before and after comparison slider');

            this.handle.addEventListener('keydown', this.handleKeyboard.bind(this));

            // Click on container to move handle
            this.container.addEventListener('click', this.handleClick.bind(this));
        }

        startDrag(e) {
            e.preventDefault();
            this.isDragging = true;
            this.container.style.cursor = 'ew-resize';
        }

        drag(e) {
            if (!this.isDragging) return;

            e.preventDefault();

            const clientX = e.type.includes('touch') ? e.touches[0].clientX : e.clientX;
            const rect = this.container.getBoundingClientRect();
            const position = ((clientX - rect.left) / rect.width) * 100;

            this.setPosition(position);
        }

        stopDrag() {
            this.isDragging = false;
            this.container.style.cursor = '';
        }

        handleClick(e) {
            if (e.target === this.handle || e.target.closest('.slider-handle')) return;

            const rect = this.container.getBoundingClientRect();
            const position = ((e.clientX - rect.left) / rect.width) * 100;

            this.setPosition(position, true);
        }

        handleKeyboard(e) {
            let position = parseFloat(this.handle.getAttribute('aria-valuenow')) || 50;
            const step = e.shiftKey ? 10 : 1;

            switch (e.key) {
                case 'ArrowLeft':
                case 'ArrowDown':
                    e.preventDefault();
                    position -= step;
                    break;

                case 'ArrowRight':
                case 'ArrowUp':
                    e.preventDefault();
                    position += step;
                    break;

                case 'Home':
                    e.preventDefault();
                    position = 0;
                    break;

                case 'End':
                    e.preventDefault();
                    position = 100;
                    break;

                default:
                    return;
            }

            this.setPosition(position, true);
        }

        setPosition(position, animate = false) {
            // Clamp position between 0 and 100
            position = Math.max(0, Math.min(100, position));

            // Apply transition for smooth animation
            if (animate) {
                this.handle.style.transition = 'left 0.2s ease';
                this.beforeContainer.style.transition = 'width 0.2s ease';

                setTimeout(() => {
                    this.handle.style.transition = '';
                    this.beforeContainer.style.transition = '';
                }, 200);
            }

            // Update positions
            this.handle.style.left = position + '%';
            this.beforeContainer.style.width = position + '%';

            // Update ARIA
            this.handle.setAttribute('aria-valuenow', Math.round(position));
        }

        updateSize() {
            this.containerWidth = this.container.offsetWidth;
        }

        debounce(func, wait) {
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
    }

    // Expose to global scope if needed
    window.BeforeAfterSlider = BeforeAfterSlider;

})();
