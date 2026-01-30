<?php
/**
 * Contact Form Template Part
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$service_options = rva_snow_get_service_options();
?>

<div class="form-container">
    <div class="envelope-container form-card">
        <!-- Envelope Flap (for animation) -->
        <div class="envelope-flap"></div>

        <!-- Stamp (for animation) -->
        <div class="envelope-stamp">
            <i class="fas fa-paper-plane"></i>
        </div>

        <!-- Envelope overlays -->
        <div class="envelope-overlay"></div>
        <div class="envelope-line"></div>

        <!-- Form Content -->
        <form id="contact-form" class="space-y-6 relative z-10">
            <div class="form-header">
                <h2><?php esc_html_e( 'Get In Touch', 'rva-snow-removal' ); ?></h2>
                <p><?php esc_html_e( "Fill out the form below and we'll respond within 24 hours", 'rva-snow-removal' ); ?></p>
            </div>

            <!-- Name -->
            <div class="form-group">
                <label for="contact-name" class="form-label">
                    <?php esc_html_e( 'Your Name', 'rva-snow-removal' ); ?> *
                </label>
                <input type="text"
                       id="contact-name"
                       name="name"
                       class="form-input"
                       placeholder="<?php esc_attr_e( 'John Smith', 'rva-snow-removal' ); ?>"
                       required>
            </div>

            <!-- Email -->
            <div class="form-group">
                <label for="contact-email" class="form-label">
                    <?php esc_html_e( 'Email Address', 'rva-snow-removal' ); ?> *
                </label>
                <input type="email"
                       id="contact-email"
                       name="email"
                       class="form-input"
                       placeholder="<?php esc_attr_e( 'john@example.com', 'rva-snow-removal' ); ?>"
                       required>
            </div>

            <!-- Phone -->
            <div class="form-group">
                <label for="contact-phone" class="form-label">
                    <?php esc_html_e( 'Phone Number', 'rva-snow-removal' ); ?> *
                </label>
                <input type="tel"
                       id="contact-phone"
                       name="phone"
                       class="form-input"
                       placeholder="<?php esc_attr_e( '(804) 555-1234', 'rva-snow-removal' ); ?>"
                       required>
            </div>

            <!-- Service -->
            <div class="form-group">
                <label for="contact-service" class="form-label">
                    <?php esc_html_e( 'Service Interested In', 'rva-snow-removal' ); ?> *
                </label>
                <select id="contact-service" name="service" class="form-select" required>
                    <option value=""><?php esc_html_e( 'Select a service...', 'rva-snow-removal' ); ?></option>
                    <?php foreach ( $service_options as $option ) : ?>
                        <option value="<?php echo esc_attr( $option['value'] ); ?>">
                            <?php echo esc_html( $option['label'] ); ?>
                        </option>
                    <?php endforeach; ?>
                </select>
            </div>

            <!-- Message -->
            <div class="form-group">
                <label for="contact-message" class="form-label">
                    <?php esc_html_e( 'Message', 'rva-snow-removal' ); ?> *
                </label>
                <textarea id="contact-message"
                          name="message"
                          class="form-textarea"
                          rows="5"
                          placeholder="<?php esc_attr_e( 'Tell us about your snow removal needs...', 'rva-snow-removal' ); ?>"
                          required></textarea>
            </div>

            <!-- Submit Button -->
            <button type="submit" class="form-submit">
                <?php esc_html_e( 'Send Message', 'rva-snow-removal' ); ?>
            </button>
        </form>
    </div>
</div>
