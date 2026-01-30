<?php
/**
 * Quote Request Form Template Part
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$service_options = rva_snow_get_service_options();
$property_types = rva_snow_get_property_types();
$urgency_options = rva_snow_get_urgency_options();
$contact_methods = rva_snow_get_contact_methods();
$contact = rva_snow_get_contact_info();
?>

<div class="form-container">
    <div class="envelope-container form-card quote-form">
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
        <form id="quote-form" class="space-y-6 relative z-10">
            <div class="form-header">
                <div class="badge">
                    <i class="fas fa-snowflake"></i>
                    <span><?php esc_html_e( 'FREE QUOTE', 'rva-snow-removal' ); ?></span>
                    <i class="fas fa-snowflake"></i>
                </div>
                <h2><?php esc_html_e( 'Request Your Snow Removal Quote', 'rva-snow-removal' ); ?></h2>
                <p><?php esc_html_e( "Tell us about your property and we'll prepare a custom quote", 'rva-snow-removal' ); ?></p>
            </div>

            <!-- Contact Information -->
            <div class="form-grid">
                <!-- Name -->
                <div class="form-group">
                    <label for="quote-name" class="form-label">
                        <?php esc_html_e( 'Your Name', 'rva-snow-removal' ); ?> *
                    </label>
                    <input type="text"
                           id="quote-name"
                           name="name"
                           class="form-input"
                           placeholder="<?php esc_attr_e( 'John Smith', 'rva-snow-removal' ); ?>"
                           required>
                </div>

                <!-- Email -->
                <div class="form-group">
                    <label for="quote-email" class="form-label">
                        <?php esc_html_e( 'Email Address', 'rva-snow-removal' ); ?> *
                    </label>
                    <input type="email"
                           id="quote-email"
                           name="email"
                           class="form-input"
                           placeholder="<?php esc_attr_e( 'john@example.com', 'rva-snow-removal' ); ?>"
                           required>
                </div>

                <!-- Phone -->
                <div class="form-group">
                    <label for="quote-phone" class="form-label">
                        <?php esc_html_e( 'Phone Number', 'rva-snow-removal' ); ?> *
                    </label>
                    <input type="tel"
                           id="quote-phone"
                           name="phone"
                           class="form-input"
                           placeholder="<?php esc_attr_e( '(804) 555-1234', 'rva-snow-removal' ); ?>"
                           required>
                </div>

                <!-- Preferred Contact -->
                <div class="form-group">
                    <label for="quote-preferred-contact" class="form-label">
                        <?php esc_html_e( 'Preferred Contact Method', 'rva-snow-removal' ); ?> *
                    </label>
                    <select id="quote-preferred-contact" name="preferredContact" class="form-select" required>
                        <option value=""><?php esc_html_e( 'Select method...', 'rva-snow-removal' ); ?></option>
                        <?php foreach ( $contact_methods as $option ) : ?>
                            <option value="<?php echo esc_attr( $option['value'] ); ?>">
                                <?php echo esc_html( $option['label'] ); ?>
                            </option>
                        <?php endforeach; ?>
                    </select>
                </div>
            </div>

            <!-- Property Information -->
            <div class="form-section">
                <h3><?php esc_html_e( 'Property Details', 'rva-snow-removal' ); ?></h3>

                <div class="form-grid">
                    <!-- Property Address -->
                    <div class="form-group full-width">
                        <label for="quote-address" class="form-label">
                            <?php esc_html_e( 'Property Address', 'rva-snow-removal' ); ?> *
                        </label>
                        <input type="text"
                               id="quote-address"
                               name="propertyAddress"
                               class="form-input"
                               placeholder="<?php esc_attr_e( '123 Main St, Richmond, VA 23220', 'rva-snow-removal' ); ?>"
                               required>
                    </div>

                    <!-- Property Type -->
                    <div class="form-group">
                        <label for="quote-property-type" class="form-label">
                            <?php esc_html_e( 'Property Type', 'rva-snow-removal' ); ?> *
                        </label>
                        <select id="quote-property-type" name="propertyType" class="form-select" required>
                            <option value=""><?php esc_html_e( 'Select type...', 'rva-snow-removal' ); ?></option>
                            <?php foreach ( $property_types as $option ) : ?>
                                <option value="<?php echo esc_attr( $option['value'] ); ?>">
                                    <?php echo esc_html( $option['label'] ); ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    </div>

                    <!-- Urgency -->
                    <div class="form-group">
                        <label for="quote-urgency" class="form-label">
                            <?php esc_html_e( 'Urgency Level', 'rva-snow-removal' ); ?> *
                        </label>
                        <select id="quote-urgency" name="urgency" class="form-select" required>
                            <option value=""><?php esc_html_e( 'Select urgency...', 'rva-snow-removal' ); ?></option>
                            <?php foreach ( $urgency_options as $option ) : ?>
                                <option value="<?php echo esc_attr( $option['value'] ); ?>">
                                    <?php echo esc_html( $option['label'] ); ?>
                                </option>
                            <?php endforeach; ?>
                        </select>
                    </div>
                </div>
            </div>

            <!-- Services -->
            <div class="form-group">
                <label class="form-label">
                    <?php esc_html_e( 'Services Needed', 'rva-snow-removal' ); ?> * (<?php esc_html_e( 'Select all that apply', 'rva-snow-removal' ); ?>)
                </label>
                <div class="checkbox-grid">
                    <?php foreach ( $service_options as $option ) : ?>
                        <?php if ( $option['value'] !== 'other' ) : ?>
                            <label class="checkbox-label">
                                <input type="checkbox"
                                       name="services[]"
                                       value="<?php echo esc_attr( $option['value'] ); ?>">
                                <span><?php echo esc_html( $option['label'] ); ?></span>
                            </label>
                        <?php endif; ?>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- Message -->
            <div class="form-group">
                <label for="quote-message" class="form-label">
                    <?php esc_html_e( 'Additional Details', 'rva-snow-removal' ); ?> *
                </label>
                <textarea id="quote-message"
                          name="message"
                          class="form-textarea"
                          rows="5"
                          placeholder="<?php esc_attr_e( 'Tell us about your property (driveway size, parking lot spaces, sidewalk length, special requirements...)', 'rva-snow-removal' ); ?>"
                          required></textarea>
            </div>

            <!-- Submit Button -->
            <button type="submit" class="form-submit btn-emergency">
                <?php esc_html_e( 'Get My Free Quote', 'rva-snow-removal' ); ?>
            </button>

            <p class="form-footer">
                <?php esc_html_e( 'No obligation', 'rva-snow-removal' ); ?> &bull;
                <?php esc_html_e( 'Free estimates', 'rva-snow-removal' ); ?> &bull;
                <?php esc_html_e( 'Fast response', 'rva-snow-removal' ); ?>
            </p>
        </form>
    </div>
</div>
