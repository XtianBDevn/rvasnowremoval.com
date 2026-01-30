/**
 * RVA Snow Removal - Form Handling
 *
 * @package RVA_Snow_Removal
 * @version 1.0.0
 */

(function() {
    'use strict';

    // Animation states
    const STATES = {
        FORM: 'form',
        MORPHING: 'morphing',
        SEALED: 'sealed',
        SENDING: 'sending',
        SENT: 'sent'
    };

    /**
     * DOM Ready
     */
    document.addEventListener('DOMContentLoaded', function() {
        initContactForm();
        initQuoteForm();
    });

    /**
     * Initialize Contact Form
     */
    function initContactForm() {
        const form = document.getElementById('contact-form');
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            if (!validateContactForm(form)) return;

            submitForm(form, 'contact');
        });

        // Real-time validation
        addFieldValidation(form);
    }

    /**
     * Initialize Quote Form
     */
    function initQuoteForm() {
        const form = document.getElementById('quote-form');
        if (!form) return;

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            if (!validateQuoteForm(form)) return;

            submitForm(form, 'quote');
        });

        // Real-time validation
        addFieldValidation(form);
    }

    /**
     * Validate Contact Form
     */
    function validateContactForm(form) {
        let isValid = true;
        clearErrors(form);

        // Name
        const name = form.querySelector('[name="name"]');
        if (!name.value.trim() || name.value.length < 2) {
            showError(name, 'Name must be at least 2 characters');
            isValid = false;
        } else if (name.value.length > 100) {
            showError(name, 'Name must be less than 100 characters');
            isValid = false;
        }

        // Email
        const email = form.querySelector('[name="email"]');
        if (!isValidEmail(email.value)) {
            showError(email, 'Please enter a valid email address');
            isValid = false;
        }

        // Phone
        const phone = form.querySelector('[name="phone"]');
        if (!isValidPhone(phone.value)) {
            showError(phone, 'Phone number must be at least 10 digits');
            isValid = false;
        }

        // Service
        const service = form.querySelector('[name="service"]');
        if (!service.value) {
            showError(service, 'Please select a service');
            isValid = false;
        }

        // Message
        const message = form.querySelector('[name="message"]');
        if (!message.value.trim() || message.value.length < 10) {
            showError(message, 'Message must be at least 10 characters');
            isValid = false;
        } else if (message.value.length > 1000) {
            showError(message, 'Message must be less than 1000 characters');
            isValid = false;
        }

        return isValid;
    }

    /**
     * Validate Quote Form
     */
    function validateQuoteForm(form) {
        let isValid = true;
        clearErrors(form);

        // Name
        const name = form.querySelector('[name="name"]');
        if (!name.value.trim() || name.value.length < 2) {
            showError(name, 'Name must be at least 2 characters');
            isValid = false;
        }

        // Email
        const email = form.querySelector('[name="email"]');
        if (!isValidEmail(email.value)) {
            showError(email, 'Please enter a valid email address');
            isValid = false;
        }

        // Phone
        const phone = form.querySelector('[name="phone"]');
        if (!isValidPhone(phone.value)) {
            showError(phone, 'Phone number must be at least 10 digits');
            isValid = false;
        }

        // Preferred Contact
        const preferredContact = form.querySelector('[name="preferredContact"]');
        if (!preferredContact.value) {
            showError(preferredContact, 'Please select a contact method');
            isValid = false;
        }

        // Property Address
        const address = form.querySelector('[name="propertyAddress"]');
        if (!address.value.trim() || address.value.length < 5) {
            showError(address, 'Please enter a valid address');
            isValid = false;
        }

        // Property Type
        const propertyType = form.querySelector('[name="propertyType"]');
        if (!propertyType.value) {
            showError(propertyType, 'Please select a property type');
            isValid = false;
        }

        // Urgency
        const urgency = form.querySelector('[name="urgency"]');
        if (!urgency.value) {
            showError(urgency, 'Please select urgency level');
            isValid = false;
        }

        // Services (checkboxes)
        const services = form.querySelectorAll('[name="services[]"]:checked');
        if (services.length === 0) {
            const servicesContainer = form.querySelector('.checkbox-grid');
            showContainerError(servicesContainer, 'Please select at least one service');
            isValid = false;
        }

        // Message
        const message = form.querySelector('[name="message"]');
        if (!message.value.trim() || message.value.length < 10) {
            showError(message, 'Message must be at least 10 characters');
            isValid = false;
        }

        return isValid;
    }

    /**
     * Submit Form via AJAX
     */
    async function submitForm(form, type) {
        const container = form.closest('.envelope-container') || form.closest('.form-card');
        const submitBtn = form.querySelector('[type="submit"]');
        const originalBtnText = submitBtn.textContent;

        // Disable form
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        disableFormFields(form, true);

        // Collect form data
        const formData = collectFormData(form, type);

        try {
            // Make API request
            const endpoint = type === 'contact' ? 'contact' : 'quote';
            const response = await fetch(rvaSnowAPI.restUrl + endpoint, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-WP-Nonce': rvaSnowAPI.nonce
                },
                body: JSON.stringify(formData)
            });

            const result = await response.json();

            if (!response.ok) {
                throw new Error(result.message || 'Failed to send message');
            }

            // Start envelope animation sequence
            await runEnvelopeAnimation(container);

            // Show success state
            showSuccess(container, type, result);

            // Reset after delay
            setTimeout(function() {
                resetForm(form, container, submitBtn, originalBtnText);
            }, type === 'quote' ? 4000 : 3000);

        } catch (error) {
            console.error('Form submission error:', error);

            // Reset form state
            submitBtn.disabled = false;
            submitBtn.textContent = originalBtnText;
            disableFormFields(form, false);

            alert(error.message || 'Failed to send message. Please try again or call us directly.');
        }
    }

    /**
     * Collect Form Data
     */
    function collectFormData(form, type) {
        const data = {
            name: form.querySelector('[name="name"]').value.trim(),
            email: form.querySelector('[name="email"]').value.trim(),
            phone: form.querySelector('[name="phone"]').value.trim(),
            message: form.querySelector('[name="message"]').value.trim()
        };

        if (type === 'contact') {
            data.service = form.querySelector('[name="service"]').value;
        } else {
            data.preferredContact = form.querySelector('[name="preferredContact"]').value;
            data.propertyAddress = form.querySelector('[name="propertyAddress"]').value.trim();
            data.propertyType = form.querySelector('[name="propertyType"]').value;
            data.urgency = form.querySelector('[name="urgency"]').value;

            // Collect services checkboxes
            const services = [];
            form.querySelectorAll('[name="services[]"]:checked').forEach(function(checkbox) {
                services.push(checkbox.value);
            });
            data.services = services;
        }

        return data;
    }

    /**
     * Run Envelope Animation Sequence
     */
    async function runEnvelopeAnimation(container) {
        if (!container) return;

        // Morphing state
        container.classList.add('is-morphing');
        await delay(600);

        // Sealed state
        container.classList.remove('is-morphing');
        container.classList.add('is-sealed');
        await delay(400);

        // Sending state
        container.classList.add('is-sending');
        await delay(1000);
    }

    /**
     * Show Success State
     */
    function showSuccess(container, type, result) {
        const formCard = container.closest('.form-container');
        if (!formCard) return;

        // Create success HTML
        const successHtml = type === 'quote' ? `
            <div class="form-success animate-fade-in">
                <div class="success-icon animate-scale-in">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>Quote Request Received!</h3>
                <p>We're preparing your custom quote.</p>
                <p class="sub-text">For emergencies, call John directly at 804.218-3105</p>
            </div>
        ` : `
            <div class="form-success animate-fade-in">
                <div class="success-icon animate-scale-in">
                    <i class="fas fa-check-circle"></i>
                </div>
                <h3>Message Sent!</h3>
                <p>We'll get back to you within 24 hours.</p>
            </div>
        `;

        // Replace content
        formCard.innerHTML = successHtml;
    }

    /**
     * Reset Form
     */
    function resetForm(form, container, submitBtn, originalBtnText) {
        // Reload the page to reset everything
        // This is simpler than trying to restore all the envelope animation elements
        window.location.reload();
    }

    /**
     * Add Field Validation
     */
    function addFieldValidation(form) {
        const inputs = form.querySelectorAll('input, select, textarea');

        inputs.forEach(function(input) {
            input.addEventListener('blur', function() {
                validateField(this);
            });

            input.addEventListener('input', function() {
                // Clear error on input
                const errorEl = this.parentElement.querySelector('.form-error');
                if (errorEl) {
                    errorEl.remove();
                }
            });
        });
    }

    /**
     * Validate Single Field
     */
    function validateField(field) {
        const name = field.getAttribute('name');
        const value = field.value;

        clearFieldError(field);

        switch (name) {
            case 'name':
                if (value && value.length < 2) {
                    showError(field, 'Name must be at least 2 characters');
                }
                break;

            case 'email':
                if (value && !isValidEmail(value)) {
                    showError(field, 'Please enter a valid email address');
                }
                break;

            case 'phone':
                if (value && !isValidPhone(value)) {
                    showError(field, 'Phone number must be at least 10 digits');
                }
                break;

            case 'message':
                if (value && value.length < 10) {
                    showError(field, 'Message must be at least 10 characters');
                }
                break;

            case 'propertyAddress':
                if (value && value.length < 5) {
                    showError(field, 'Please enter a valid address');
                }
                break;
        }
    }

    /**
     * Show Error
     */
    function showError(field, message) {
        const parent = field.parentElement;
        let errorEl = parent.querySelector('.form-error');

        if (!errorEl) {
            errorEl = document.createElement('p');
            errorEl.className = 'form-error';
            parent.appendChild(errorEl);
        }

        errorEl.textContent = message;
    }

    /**
     * Show Container Error (for checkbox groups)
     */
    function showContainerError(container, message) {
        let errorEl = container.parentElement.querySelector('.form-error');

        if (!errorEl) {
            errorEl = document.createElement('p');
            errorEl.className = 'form-error';
            container.parentElement.appendChild(errorEl);
        }

        errorEl.textContent = message;
    }

    /**
     * Clear All Errors
     */
    function clearErrors(form) {
        const errors = form.querySelectorAll('.form-error');
        errors.forEach(function(error) {
            error.remove();
        });
    }

    /**
     * Clear Field Error
     */
    function clearFieldError(field) {
        const parent = field.parentElement;
        const errorEl = parent.querySelector('.form-error');
        if (errorEl) {
            errorEl.remove();
        }
    }

    /**
     * Disable/Enable Form Fields
     */
    function disableFormFields(form, disabled) {
        const fields = form.querySelectorAll('input, select, textarea, button');
        fields.forEach(function(field) {
            field.disabled = disabled;
        });
    }

    /**
     * Validation Helpers
     */
    function isValidEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(String(email).toLowerCase());
    }

    function isValidPhone(phone) {
        const digits = phone.replace(/\D/g, '');
        return digits.length >= 10;
    }

    /**
     * Delay Helper
     */
    function delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

})();
