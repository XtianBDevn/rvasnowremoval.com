<?php
/**
 * Helper Functions
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Get theme contact information
 */
function rva_snow_get_contact_info() {
    return array(
        'phone'         => '804.218-3105',
        'phone_link'    => '+18042183105',
        'email'         => 'albusjohn23@gmail.com',
        'address'       => 'Serving Greater Richmond, VA',
        'areas'         => 'Henrico, Chesterfield, Hanover',
        'hours_office'  => 'Mon-Fri 8AM-6PM',
        'hours_emergency' => '24/7 Emergency Service',
    );
}

/**
 * Get social media links
 */
function rva_snow_get_social_links() {
    return array(
        array(
            'name'  => 'Facebook',
            'url'   => 'https://facebook.com',
            'icon'  => 'fab fa-facebook-f',
        ),
        array(
            'name'  => 'Instagram',
            'url'   => 'https://instagram.com',
            'icon'  => 'fab fa-instagram',
        ),
        array(
            'name'  => 'Twitter',
            'url'   => 'https://twitter.com',
            'icon'  => 'fab fa-twitter',
        ),
        array(
            'name'  => 'LinkedIn',
            'url'   => 'https://linkedin.com',
            'icon'  => 'fab fa-linkedin-in',
        ),
    );
}

/**
 * Get service options for forms
 */
function rva_snow_get_service_options() {
    return array(
        array( 'value' => 'emergency-snow-plowing', 'label' => 'Emergency Snow Plowing' ),
        array( 'value' => 'commercial-snow-removal', 'label' => 'Commercial Snow Removal' ),
        array( 'value' => 'residential-snow-removal', 'label' => 'Residential Snow Removal' ),
        array( 'value' => 'de-icing-salting', 'label' => 'De-Icing & Salting' ),
        array( 'value' => 'sidewalk-clearing', 'label' => 'Sidewalk & Walkway Clearing' ),
        array( 'value' => 'seasonal-contracts', 'label' => 'Seasonal Contract' ),
        array( 'value' => 'other', 'label' => 'Other / Not Sure' ),
    );
}

/**
 * Get property type options for forms
 */
function rva_snow_get_property_types() {
    return array(
        array( 'value' => 'residential', 'label' => 'Residential (Home/Driveway)' ),
        array( 'value' => 'commercial', 'label' => 'Commercial (Business/Parking Lot)' ),
        array( 'value' => 'hoa', 'label' => 'HOA / Multi-Family' ),
        array( 'value' => 'industrial', 'label' => 'Industrial / Warehouse' ),
    );
}

/**
 * Get urgency options for forms
 */
function rva_snow_get_urgency_options() {
    return array(
        array( 'value' => 'emergency', 'label' => 'Emergency - Need Service NOW' ),
        array( 'value' => 'scheduled', 'label' => 'Scheduled - Before Next Storm' ),
        array( 'value' => 'seasonal-contract', 'label' => 'Seasonal Contract Inquiry' ),
    );
}

/**
 * Get contact method options for forms
 */
function rva_snow_get_contact_methods() {
    return array(
        array( 'value' => 'phone', 'label' => 'Phone Call' ),
        array( 'value' => 'email', 'label' => 'Email' ),
        array( 'value' => 'either', 'label' => 'Either is Fine' ),
    );
}

/**
 * Get Font Awesome icon class for service
 */
function rva_snow_get_service_icon( $icon_name ) {
    $icons = array(
        'snowplow'      => 'fas fa-snowplow',
        'building'      => 'fas fa-building',
        'home'          => 'fas fa-home',
        'tint'          => 'fas fa-tint',
        'walking'       => 'fas fa-walking',
        'file-contract' => 'fas fa-file-contract',
        'truck'         => 'fas fa-truck',
        'clock'         => 'fas fa-clock',
        'snowflake'     => 'fas fa-snowflake',
        'phone'         => 'fas fa-phone',
        'envelope'      => 'fas fa-envelope',
        'map-marker'    => 'fas fa-map-marker-alt',
        'check'         => 'fas fa-check',
        'arrow-right'   => 'fas fa-arrow-right',
        'user-shield'   => 'fas fa-user-shield',
        'handshake'     => 'fas fa-handshake',
        'paper-plane'   => 'fas fa-paper-plane',
        'check-circle'  => 'fas fa-check-circle',
        'bars'          => 'fas fa-bars',
        'times'         => 'fas fa-times',
    );

    return isset( $icons[ $icon_name ] ) ? $icons[ $icon_name ] : 'fas fa-snowflake';
}

/**
 * Get related services
 */
function rva_snow_get_related_services( $current_id, $limit = 3 ) {
    $args = array(
        'post_type'      => 'service',
        'posts_per_page' => $limit,
        'post__not_in'   => array( $current_id ),
        'orderby'        => 'rand',
    );

    return new WP_Query( $args );
}

/**
 * Format phone number for display
 */
function rva_snow_format_phone( $phone ) {
    // Remove all non-digits
    $digits = preg_replace( '/[^0-9]/', '', $phone );

    // Format as (XXX) XXX-XXXX or XXX.XXX-XXXX
    if ( strlen( $digits ) === 10 ) {
        return substr( $digits, 0, 3 ) . '.' . substr( $digits, 3, 3 ) . '-' . substr( $digits, 6 );
    }

    if ( strlen( $digits ) === 11 && $digits[0] === '1' ) {
        $digits = substr( $digits, 1 );
        return substr( $digits, 0, 3 ) . '.' . substr( $digits, 3, 3 ) . '-' . substr( $digits, 6 );
    }

    return $phone;
}

/**
 * Sanitize phone number for tel: link
 */
function rva_snow_phone_link( $phone ) {
    $digits = preg_replace( '/[^0-9]/', '', $phone );

    if ( strlen( $digits ) === 10 ) {
        return '+1' . $digits;
    }

    if ( strlen( $digits ) === 11 && $digits[0] === '1' ) {
        return '+' . $digits;
    }

    return '+' . $digits;
}

/**
 * Generate breadcrumbs
 */
function rva_snow_breadcrumbs() {
    if ( is_front_page() ) {
        return;
    }

    echo '<nav class="breadcrumbs" aria-label="Breadcrumb">';
    echo '<ol class="breadcrumb-list">';

    // Home link
    echo '<li class="breadcrumb-item"><a href="' . esc_url( home_url( '/' ) ) . '">Home</a></li>';

    if ( is_singular( 'service' ) ) {
        echo '<li class="breadcrumb-item"><a href="' . esc_url( get_post_type_archive_link( 'service' ) ) . '">Services</a></li>';
        echo '<li class="breadcrumb-item active" aria-current="page">' . esc_html( get_the_title() ) . '</li>';
    } elseif ( is_post_type_archive( 'service' ) ) {
        echo '<li class="breadcrumb-item active" aria-current="page">Services</li>';
    } elseif ( is_page() ) {
        echo '<li class="breadcrumb-item active" aria-current="page">' . esc_html( get_the_title() ) . '</li>';
    } elseif ( is_single() ) {
        echo '<li class="breadcrumb-item"><a href="' . esc_url( get_permalink( get_option( 'page_for_posts' ) ) ) . '">Blog</a></li>';
        echo '<li class="breadcrumb-item active" aria-current="page">' . esc_html( get_the_title() ) . '</li>';
    } elseif ( is_archive() ) {
        echo '<li class="breadcrumb-item active" aria-current="page">' . esc_html( get_the_archive_title() ) . '</li>';
    } elseif ( is_search() ) {
        echo '<li class="breadcrumb-item active" aria-current="page">Search Results</li>';
    } elseif ( is_404() ) {
        echo '<li class="breadcrumb-item active" aria-current="page">Page Not Found</li>';
    }

    echo '</ol>';
    echo '</nav>';
}

/**
 * Get trust indicators data
 */
function rva_snow_get_trust_indicators() {
    return array(
        array(
            'value' => '24/7',
            'label' => 'Emergency Response',
            'icon'  => 'fas fa-clock',
        ),
        array(
            'value' => '15+',
            'label' => 'Years Experience',
            'icon'  => 'fas fa-award',
        ),
        array(
            'value' => '500+',
            'label' => 'Properties Served',
            'icon'  => 'fas fa-home',
        ),
        array(
            'value' => '<i class="fas fa-truck"></i>',
            'label' => 'Fleet Ready',
            'icon'  => 'fas fa-truck',
            'is_icon' => true,
        ),
    );
}

/**
 * Check if we're on a form page
 */
function rva_snow_is_form_page() {
    return is_page_template( 'page-templates/template-contact.php' ) ||
           is_page_template( 'page-templates/template-quote.php' );
}
