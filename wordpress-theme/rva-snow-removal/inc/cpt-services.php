<?php
/**
 * Services Custom Post Type
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Register Services Custom Post Type
 */
function rva_snow_register_services_cpt() {
    $labels = array(
        'name'                  => _x( 'Services', 'Post Type General Name', 'rva-snow-removal' ),
        'singular_name'         => _x( 'Service', 'Post Type Singular Name', 'rva-snow-removal' ),
        'menu_name'             => __( 'Services', 'rva-snow-removal' ),
        'name_admin_bar'        => __( 'Service', 'rva-snow-removal' ),
        'archives'              => __( 'Service Archives', 'rva-snow-removal' ),
        'attributes'            => __( 'Service Attributes', 'rva-snow-removal' ),
        'parent_item_colon'     => __( 'Parent Service:', 'rva-snow-removal' ),
        'all_items'             => __( 'All Services', 'rva-snow-removal' ),
        'add_new_item'          => __( 'Add New Service', 'rva-snow-removal' ),
        'add_new'               => __( 'Add New', 'rva-snow-removal' ),
        'new_item'              => __( 'New Service', 'rva-snow-removal' ),
        'edit_item'             => __( 'Edit Service', 'rva-snow-removal' ),
        'update_item'           => __( 'Update Service', 'rva-snow-removal' ),
        'view_item'             => __( 'View Service', 'rva-snow-removal' ),
        'view_items'            => __( 'View Services', 'rva-snow-removal' ),
        'search_items'          => __( 'Search Service', 'rva-snow-removal' ),
        'not_found'             => __( 'Not found', 'rva-snow-removal' ),
        'not_found_in_trash'    => __( 'Not found in Trash', 'rva-snow-removal' ),
        'featured_image'        => __( 'Service Image', 'rva-snow-removal' ),
        'set_featured_image'    => __( 'Set service image', 'rva-snow-removal' ),
        'remove_featured_image' => __( 'Remove service image', 'rva-snow-removal' ),
        'use_featured_image'    => __( 'Use as service image', 'rva-snow-removal' ),
        'insert_into_item'      => __( 'Insert into service', 'rva-snow-removal' ),
        'uploaded_to_this_item' => __( 'Uploaded to this service', 'rva-snow-removal' ),
        'items_list'            => __( 'Services list', 'rva-snow-removal' ),
        'items_list_navigation' => __( 'Services list navigation', 'rva-snow-removal' ),
        'filter_items_list'     => __( 'Filter services list', 'rva-snow-removal' ),
    );

    $args = array(
        'label'                 => __( 'Service', 'rva-snow-removal' ),
        'description'           => __( 'Snow removal services offered', 'rva-snow-removal' ),
        'labels'                => $labels,
        'supports'              => array( 'title', 'editor', 'thumbnail', 'excerpt', 'page-attributes' ),
        'hierarchical'          => false,
        'public'                => true,
        'show_ui'               => true,
        'show_in_menu'          => true,
        'menu_position'         => 5,
        'menu_icon'             => 'dashicons-cloud',
        'show_in_admin_bar'     => true,
        'show_in_nav_menus'     => true,
        'can_export'            => true,
        'has_archive'           => 'services',
        'exclude_from_search'   => false,
        'publicly_queryable'    => true,
        'capability_type'       => 'post',
        'show_in_rest'          => true,
        'rewrite'               => array(
            'slug'       => 'services',
            'with_front' => false,
        ),
    );

    register_post_type( 'service', $args );
}
add_action( 'init', 'rva_snow_register_services_cpt', 0 );

/**
 * Register Service Category Taxonomy
 */
function rva_snow_register_service_taxonomy() {
    $labels = array(
        'name'                       => _x( 'Service Categories', 'Taxonomy General Name', 'rva-snow-removal' ),
        'singular_name'              => _x( 'Service Category', 'Taxonomy Singular Name', 'rva-snow-removal' ),
        'menu_name'                  => __( 'Categories', 'rva-snow-removal' ),
        'all_items'                  => __( 'All Categories', 'rva-snow-removal' ),
        'parent_item'                => __( 'Parent Category', 'rva-snow-removal' ),
        'parent_item_colon'          => __( 'Parent Category:', 'rva-snow-removal' ),
        'new_item_name'              => __( 'New Category Name', 'rva-snow-removal' ),
        'add_new_item'               => __( 'Add New Category', 'rva-snow-removal' ),
        'edit_item'                  => __( 'Edit Category', 'rva-snow-removal' ),
        'update_item'                => __( 'Update Category', 'rva-snow-removal' ),
        'view_item'                  => __( 'View Category', 'rva-snow-removal' ),
        'separate_items_with_commas' => __( 'Separate categories with commas', 'rva-snow-removal' ),
        'add_or_remove_items'        => __( 'Add or remove categories', 'rva-snow-removal' ),
        'choose_from_most_used'      => __( 'Choose from the most used', 'rva-snow-removal' ),
        'popular_items'              => __( 'Popular Categories', 'rva-snow-removal' ),
        'search_items'               => __( 'Search Categories', 'rva-snow-removal' ),
        'not_found'                  => __( 'Not Found', 'rva-snow-removal' ),
        'no_terms'                   => __( 'No categories', 'rva-snow-removal' ),
        'items_list'                 => __( 'Categories list', 'rva-snow-removal' ),
        'items_list_navigation'      => __( 'Categories list navigation', 'rva-snow-removal' ),
    );

    $args = array(
        'labels'                     => $labels,
        'hierarchical'               => true,
        'public'                     => true,
        'show_ui'                    => true,
        'show_admin_column'          => true,
        'show_in_nav_menus'          => true,
        'show_tagcloud'              => false,
        'show_in_rest'               => true,
        'rewrite'                    => array(
            'slug'         => 'service-category',
            'with_front'   => false,
            'hierarchical' => true,
        ),
    );

    register_taxonomy( 'service_category', array( 'service' ), $args );
}
add_action( 'init', 'rva_snow_register_service_taxonomy', 0 );

/**
 * Flush rewrite rules on theme activation
 */
function rva_snow_flush_rewrites() {
    rva_snow_register_services_cpt();
    rva_snow_register_service_taxonomy();
    flush_rewrite_rules();
}
add_action( 'after_switch_theme', 'rva_snow_flush_rewrites' );

/**
 * Add custom columns to services admin list
 */
function rva_snow_service_columns( $columns ) {
    $new_columns = array();

    foreach ( $columns as $key => $value ) {
        if ( $key === 'date' ) {
            $new_columns['service_icon']    = __( 'Icon', 'rva-snow-removal' );
            $new_columns['service_pricing'] = __( 'Starting Price', 'rva-snow-removal' );
        }
        $new_columns[ $key ] = $value;
    }

    return $new_columns;
}
add_filter( 'manage_service_posts_columns', 'rva_snow_service_columns' );

/**
 * Populate custom columns for services
 */
function rva_snow_service_column_content( $column, $post_id ) {
    switch ( $column ) {
        case 'service_icon':
            $icon = get_post_meta( $post_id, '_service_icon', true );
            if ( $icon ) {
                echo '<i class="' . esc_attr( rva_snow_get_service_icon( $icon ) ) . '" style="font-size: 24px; color: #0ea5e9;"></i>';
            } else {
                echo '<i class="fas fa-snowflake" style="font-size: 24px; color: #0ea5e9;"></i>';
            }
            break;

        case 'service_pricing':
            $pricing = get_post_meta( $post_id, '_service_pricing_starting', true );
            echo $pricing ? esc_html( $pricing ) : '&mdash;';
            break;
    }
}
add_action( 'manage_service_posts_custom_column', 'rva_snow_service_column_content', 10, 2 );

/**
 * Make custom columns sortable
 */
function rva_snow_service_sortable_columns( $columns ) {
    $columns['service_pricing'] = 'service_pricing';
    return $columns;
}
add_filter( 'manage_edit-service_sortable_columns', 'rva_snow_service_sortable_columns' );

/**
 * Add Font Awesome to admin for icon preview
 */
function rva_snow_admin_styles() {
    $screen = get_current_screen();

    if ( $screen && 'service' === $screen->post_type ) {
        wp_enqueue_style(
            'font-awesome-admin',
            'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css',
            array(),
            '6.5.1'
        );
    }
}
add_action( 'admin_enqueue_scripts', 'rva_snow_admin_styles' );
