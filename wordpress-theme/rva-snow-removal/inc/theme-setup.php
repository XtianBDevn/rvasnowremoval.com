<?php
/**
 * Theme Setup
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Sets up theme defaults and registers support for various WordPress features.
 */
function rva_snow_setup() {
    // Add default posts and comments RSS feed links to head.
    add_theme_support( 'automatic-feed-links' );

    // Let WordPress manage the document title.
    add_theme_support( 'title-tag' );

    // Enable support for Post Thumbnails on posts and pages.
    add_theme_support( 'post-thumbnails' );

    // Add custom image sizes
    add_image_size( 'service-card', 600, 400, true );
    add_image_size( 'service-hero', 1200, 600, true );
    add_image_size( 'gallery-thumb', 400, 300, true );
    add_image_size( 'gallery-full', 1200, 800, true );

    // Register navigation menus
    register_nav_menus( array(
        'primary'        => __( 'Primary Menu', 'rva-snow-removal' ),
        'footer-services' => __( 'Footer Services Menu', 'rva-snow-removal' ),
        'footer-company'  => __( 'Footer Company Menu', 'rva-snow-removal' ),
        'footer-resources' => __( 'Footer Resources Menu', 'rva-snow-removal' ),
    ) );

    // Switch default core markup to output valid HTML5.
    add_theme_support( 'html5', array(
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ) );

    // Add support for custom logo
    add_theme_support( 'custom-logo', array(
        'height'      => 80,
        'width'       => 300,
        'flex-height' => true,
        'flex-width'  => true,
    ) );

    // Add support for responsive embeds
    add_theme_support( 'responsive-embeds' );

    // Add support for editor styles
    add_theme_support( 'editor-styles' );

    // Add support for wide alignments
    add_theme_support( 'align-wide' );

    // Add support for custom background
    add_theme_support( 'custom-background', array(
        'default-color' => 'ffffff',
    ) );
}
add_action( 'after_setup_theme', 'rva_snow_setup' );

/**
 * Set the content width in pixels.
 */
function rva_snow_content_width() {
    $GLOBALS['content_width'] = apply_filters( 'rva_snow_content_width', 1200 );
}
add_action( 'after_setup_theme', 'rva_snow_content_width', 0 );

/**
 * Add custom walker for navigation menu
 */
class RVA_Snow_Nav_Walker extends Walker_Nav_Menu {
    /**
     * Starts the element output.
     */
    public function start_el( &$output, $item, $depth = 0, $args = null, $id = 0 ) {
        $classes = empty( $item->classes ) ? array() : (array) $item->classes;
        $classes[] = 'menu-item-' . $item->ID;

        // Add active class
        if ( in_array( 'current-menu-item', $classes ) || in_array( 'current-menu-ancestor', $classes ) ) {
            $classes[] = 'active';
        }

        $class_names = join( ' ', apply_filters( 'nav_menu_css_class', array_filter( $classes ), $item, $args, $depth ) );
        $class_names = $class_names ? ' class="' . esc_attr( $class_names ) . '"' : '';

        $output .= '<li' . $class_names . '>';

        $atts = array();
        $atts['title']  = ! empty( $item->attr_title ) ? $item->attr_title : '';
        $atts['target'] = ! empty( $item->target ) ? $item->target : '';
        $atts['rel']    = ! empty( $item->xfn ) ? $item->xfn : '';
        $atts['href']   = ! empty( $item->url ) ? $item->url : '';

        // Add nav link class
        $atts['class'] = 'nav-link';

        $atts = apply_filters( 'nav_menu_link_attributes', $atts, $item, $args, $depth );

        $attributes = '';
        foreach ( $atts as $attr => $value ) {
            if ( ! empty( $value ) ) {
                $value = ( 'href' === $attr ) ? esc_url( $value ) : esc_attr( $value );
                $attributes .= ' ' . $attr . '="' . $value . '"';
            }
        }

        $title = apply_filters( 'the_title', $item->title, $item->ID );

        $item_output = $args->before;
        $item_output .= '<a' . $attributes . '>';
        $item_output .= $args->link_before . $title . $args->link_after;
        $item_output .= '</a>';
        $item_output .= $args->after;

        $output .= apply_filters( 'walker_nav_menu_start_el', $item_output, $item, $depth, $args );
    }
}

/**
 * Fallback menu if no menu is assigned
 */
function rva_snow_fallback_menu() {
    $menu_items = array(
        array( 'title' => 'Home', 'url' => home_url( '/' ) ),
        array( 'title' => 'Services', 'url' => get_post_type_archive_link( 'service' ) ),
        array( 'title' => 'About', 'url' => home_url( '/about/' ) ),
        array( 'title' => 'Contact', 'url' => home_url( '/contact/' ) ),
    );

    echo '<ul class="nav-menu">';
    foreach ( $menu_items as $item ) {
        $active = ( trailingslashit( home_url( $_SERVER['REQUEST_URI'] ) ) === trailingslashit( $item['url'] ) ) ? ' class="active"' : '';
        echo '<li' . $active . '><a href="' . esc_url( $item['url'] ) . '" class="nav-link">' . esc_html( $item['title'] ) . '</a></li>';
    }
    echo '</ul>';
}
