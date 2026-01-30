<?php
/**
 * RVA Snow Removal Theme Functions
 *
 * @package RVA_Snow_Removal
 * @version 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

// Define theme constants
define( 'RVA_SNOW_VERSION', '1.0.0' );
define( 'RVA_SNOW_DIR', get_template_directory() );
define( 'RVA_SNOW_URI', get_template_directory_uri() );

// Include theme files
require_once RVA_SNOW_DIR . '/inc/theme-setup.php';
require_once RVA_SNOW_DIR . '/inc/helpers.php';
require_once RVA_SNOW_DIR . '/inc/cpt-services.php';
require_once RVA_SNOW_DIR . '/inc/meta-boxes.php';
require_once RVA_SNOW_DIR . '/inc/rest-api.php';

/**
 * Enqueue styles and scripts
 */
function rva_snow_enqueue_assets() {
    // Main stylesheet
    wp_enqueue_style(
        'rva-snow-main',
        RVA_SNOW_URI . '/assets/css/main.css',
        array(),
        RVA_SNOW_VERSION
    );

    // Font Awesome 6
    wp_enqueue_style(
        'font-awesome',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
        array(),
        '6.5.1'
    );

    // Google Fonts - Inter
    wp_enqueue_style(
        'google-fonts-inter',
        'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap',
        array(),
        null
    );

    // Main JavaScript
    wp_enqueue_script(
        'rva-snow-main',
        RVA_SNOW_URI . '/assets/js/main.js',
        array(),
        RVA_SNOW_VERSION,
        true
    );

    // Forms JavaScript (only on contact and quote pages)
    if ( is_page_template( 'page-templates/template-contact.php' ) ||
         is_page_template( 'page-templates/template-quote.php' ) ) {
        wp_enqueue_script(
            'rva-snow-forms',
            RVA_SNOW_URI . '/assets/js/forms.js',
            array(),
            RVA_SNOW_VERSION,
            true
        );

        // Pass REST API data to forms script
        wp_localize_script( 'rva-snow-forms', 'rvaSnowAPI', array(
            'restUrl' => esc_url_raw( rest_url( 'rva-snow/v1/' ) ),
            'nonce'   => wp_create_nonce( 'wp_rest' ),
        ) );
    }

    // Before/After Slider (only on portfolio page)
    if ( is_page_template( 'page-templates/template-portfolio.php' ) ) {
        wp_enqueue_script(
            'rva-snow-slider',
            RVA_SNOW_URI . '/assets/js/slider.js',
            array(),
            RVA_SNOW_VERSION,
            true
        );
    }

    // Leaflet Map (only on service areas page)
    if ( is_page_template( 'page-templates/template-service-areas.php' ) ) {
        // Leaflet CSS
        wp_enqueue_style(
            'leaflet',
            'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
            array(),
            '1.9.4'
        );

        // Leaflet JS
        wp_enqueue_script(
            'leaflet',
            'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
            array(),
            '1.9.4',
            true
        );

        // Service Areas Map JS
        wp_enqueue_script(
            'rva-snow-map',
            RVA_SNOW_URI . '/assets/js/service-areas-map.js',
            array( 'leaflet' ),
            RVA_SNOW_VERSION,
            true
        );

        // Pass data to map script
        wp_localize_script( 'rva-snow-map', 'rvaSnowMap', array(
            'quoteUrl' => esc_url( home_url( '/quote/' ) ),
        ) );
    }
}
add_action( 'wp_enqueue_scripts', 'rva_snow_enqueue_assets' );

/**
 * Add custom body classes
 */
function rva_snow_body_classes( $classes ) {
    // Add page-specific classes
    if ( is_front_page() ) {
        $classes[] = 'page-home';
    }

    if ( is_singular( 'service' ) ) {
        $classes[] = 'page-service-single';
    }

    if ( is_post_type_archive( 'service' ) ) {
        $classes[] = 'page-services';
    }

    return $classes;
}
add_filter( 'body_class', 'rva_snow_body_classes' );

/**
 * Custom excerpt length
 */
function rva_snow_excerpt_length( $length ) {
    return 25;
}
add_filter( 'excerpt_length', 'rva_snow_excerpt_length' );

/**
 * Custom excerpt more
 */
function rva_snow_excerpt_more( $more ) {
    return '...';
}
add_filter( 'excerpt_more', 'rva_snow_excerpt_more' );

/**
 * Register widget areas
 */
function rva_snow_widgets_init() {
    register_sidebar( array(
        'name'          => __( 'Footer Column 1', 'rva-snow-removal' ),
        'id'            => 'footer-1',
        'description'   => __( 'First footer widget area', 'rva-snow-removal' ),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="widget-title">',
        'after_title'   => '</h4>',
    ) );

    register_sidebar( array(
        'name'          => __( 'Service Sidebar', 'rva-snow-removal' ),
        'id'            => 'service-sidebar',
        'description'   => __( 'Sidebar for service pages', 'rva-snow-removal' ),
        'before_widget' => '<div id="%1$s" class="widget %2$s">',
        'after_widget'  => '</div>',
        'before_title'  => '<h4 class="widget-title">',
        'after_title'   => '</h4>',
    ) );
}
add_action( 'widgets_init', 'rva_snow_widgets_init' );

/**
 * Customize admin footer
 */
function rva_snow_admin_footer() {
    return 'RVA Snow Removal Theme &mdash; Built for 24/7 Emergency Service';
}
add_filter( 'admin_footer_text', 'rva_snow_admin_footer' );
