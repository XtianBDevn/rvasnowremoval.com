<?php
/**
 * Custom Meta Boxes for Services
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * Register meta boxes
 */
function rva_snow_register_meta_boxes() {
    add_meta_box(
        'service_details',
        __( 'Service Details', 'rva-snow-removal' ),
        'rva_snow_service_details_callback',
        'service',
        'normal',
        'high'
    );

    add_meta_box(
        'service_features',
        __( 'Features & Benefits', 'rva-snow-removal' ),
        'rva_snow_service_features_callback',
        'service',
        'normal',
        'default'
    );

    add_meta_box(
        'service_faq',
        __( 'FAQ', 'rva-snow-removal' ),
        'rva_snow_service_faq_callback',
        'service',
        'normal',
        'default'
    );
}
add_action( 'add_meta_boxes', 'rva_snow_register_meta_boxes' );

/**
 * Service Details meta box callback
 */
function rva_snow_service_details_callback( $post ) {
    wp_nonce_field( 'rva_snow_service_meta', 'rva_snow_service_nonce' );

    $icon = get_post_meta( $post->ID, '_service_icon', true );
    $pricing_starting = get_post_meta( $post->ID, '_service_pricing_starting', true );
    $pricing_note = get_post_meta( $post->ID, '_service_pricing_note', true );
    $cta_text = get_post_meta( $post->ID, '_service_cta_text', true );
    $cta_link = get_post_meta( $post->ID, '_service_cta_link', true );

    $icon_options = array(
        'snowplow'      => 'Snowplow',
        'building'      => 'Building',
        'home'          => 'Home',
        'tint'          => 'Water Drop',
        'walking'       => 'Walking',
        'file-contract' => 'Contract',
        'truck'         => 'Truck',
        'clock'         => 'Clock',
        'snowflake'     => 'Snowflake',
    );
    ?>
    <style>
        .rva-meta-row { margin-bottom: 20px; }
        .rva-meta-row label { display: block; font-weight: 600; margin-bottom: 5px; }
        .rva-meta-row input[type="text"],
        .rva-meta-row select,
        .rva-meta-row textarea { width: 100%; max-width: 500px; }
        .rva-meta-row textarea { height: 100px; }
        .rva-meta-row .description { color: #666; font-size: 12px; margin-top: 5px; }
        .rva-icon-preview { margin-left: 10px; font-size: 24px; color: #0ea5e9; vertical-align: middle; }
    </style>

    <div class="rva-meta-row">
        <label for="service_icon"><?php _e( 'Service Icon', 'rva-snow-removal' ); ?></label>
        <select name="service_icon" id="service_icon">
            <option value=""><?php _e( 'Select an icon...', 'rva-snow-removal' ); ?></option>
            <?php foreach ( $icon_options as $value => $label ) : ?>
                <option value="<?php echo esc_attr( $value ); ?>" <?php selected( $icon, $value ); ?>>
                    <?php echo esc_html( $label ); ?>
                </option>
            <?php endforeach; ?>
        </select>
        <span class="rva-icon-preview">
            <i class="<?php echo esc_attr( rva_snow_get_service_icon( $icon ?: 'snowflake' ) ); ?>"></i>
        </span>
        <p class="description"><?php _e( 'Icon displayed on service cards and headings.', 'rva-snow-removal' ); ?></p>
    </div>

    <div class="rva-meta-row">
        <label for="service_pricing_starting"><?php _e( 'Starting Price', 'rva-snow-removal' ); ?></label>
        <input type="text" name="service_pricing_starting" id="service_pricing_starting"
               value="<?php echo esc_attr( $pricing_starting ); ?>"
               placeholder="$150/visit">
        <p class="description"><?php _e( 'e.g., "$150/visit", "$45/visit", "$1,500/season"', 'rva-snow-removal' ); ?></p>
    </div>

    <div class="rva-meta-row">
        <label for="service_pricing_note"><?php _e( 'Pricing Note', 'rva-snow-removal' ); ?></label>
        <textarea name="service_pricing_note" id="service_pricing_note"
                  placeholder="Pricing varies by property size..."><?php echo esc_textarea( $pricing_note ); ?></textarea>
        <p class="description"><?php _e( 'Additional pricing details or disclaimers.', 'rva-snow-removal' ); ?></p>
    </div>

    <div class="rva-meta-row">
        <label for="service_cta_text"><?php _e( 'CTA Button Text', 'rva-snow-removal' ); ?></label>
        <input type="text" name="service_cta_text" id="service_cta_text"
               value="<?php echo esc_attr( $cta_text ); ?>"
               placeholder="Get a Free Quote">
    </div>

    <div class="rva-meta-row">
        <label for="service_cta_link"><?php _e( 'CTA Button Link', 'rva-snow-removal' ); ?></label>
        <input type="text" name="service_cta_link" id="service_cta_link"
               value="<?php echo esc_attr( $cta_link ); ?>"
               placeholder="/quote/">
        <p class="description"><?php _e( 'Leave empty to use default quote page.', 'rva-snow-removal' ); ?></p>
    </div>

    <script>
        jQuery(document).ready(function($) {
            var iconMap = {
                'snowplow': 'fas fa-snowplow',
                'building': 'fas fa-building',
                'home': 'fas fa-home',
                'tint': 'fas fa-tint',
                'walking': 'fas fa-walking',
                'file-contract': 'fas fa-file-contract',
                'truck': 'fas fa-truck',
                'clock': 'fas fa-clock',
                'snowflake': 'fas fa-snowflake'
            };

            $('#service_icon').on('change', function() {
                var icon = $(this).val() || 'snowflake';
                $('.rva-icon-preview i').attr('class', iconMap[icon] || 'fas fa-snowflake');
            });
        });
    </script>
    <?php
}

/**
 * Service Features meta box callback
 */
function rva_snow_service_features_callback( $post ) {
    $features = get_post_meta( $post->ID, '_service_features', true );
    $benefits = get_post_meta( $post->ID, '_service_benefits', true );
    $process = get_post_meta( $post->ID, '_service_process', true );
    ?>
    <style>
        .rva-meta-section { margin-bottom: 25px; padding-bottom: 25px; border-bottom: 1px solid #eee; }
        .rva-meta-section:last-child { border-bottom: none; }
        .rva-meta-section h4 { margin: 0 0 10px 0; }
    </style>

    <div class="rva-meta-section">
        <h4><?php _e( 'Features', 'rva-snow-removal' ); ?></h4>
        <p class="description"><?php _e( 'One feature per line. These appear with checkmarks.', 'rva-snow-removal' ); ?></p>
        <textarea name="service_features" rows="8" style="width: 100%;"
                  placeholder="24/7 Emergency Dispatch&#10;30-60 Minute Response Time&#10;Commercial-Grade Equipment"><?php echo esc_textarea( $features ); ?></textarea>
    </div>

    <div class="rva-meta-section">
        <h4><?php _e( 'Benefits', 'rva-snow-removal' ); ?></h4>
        <p class="description"><?php _e( 'One benefit per line. Customer-focused outcomes.', 'rva-snow-removal' ); ?></p>
        <textarea name="service_benefits" rows="6" style="width: 100%;"
                  placeholder="Never get stranded by a winter storm&#10;Maintain business operations during snow events"><?php echo esc_textarea( $benefits ); ?></textarea>
    </div>

    <div class="rva-meta-section">
        <h4><?php _e( 'Process Steps', 'rva-snow-removal' ); ?></h4>
        <p class="description"><?php _e( 'Format: Step Title | Step Description (one per line)', 'rva-snow-removal' ); ?></p>
        <textarea name="service_process" rows="8" style="width: 100%;"
                  placeholder="Emergency Call | Call our 24/7 hotline for immediate dispatch&#10;Rapid Dispatch | Our closest crew is dispatched with GPS routing&#10;Professional Clearing | Experienced operators clear your property"><?php echo esc_textarea( $process ); ?></textarea>
    </div>
    <?php
}

/**
 * Service FAQ meta box callback
 */
function rva_snow_service_faq_callback( $post ) {
    $faq = get_post_meta( $post->ID, '_service_faq', true );
    ?>
    <p class="description"><?php _e( 'Format: Question | Answer (one Q&A per line)', 'rva-snow-removal' ); ?></p>
    <textarea name="service_faq" rows="10" style="width: 100%;"
              placeholder="How quickly can you respond? | Our typical response time is 30-60 minutes.&#10;Do you work overnight? | Yes! Our crews operate 24/7 during snow events."><?php echo esc_textarea( $faq ); ?></textarea>
    <?php
}

/**
 * Save meta box data
 */
function rva_snow_save_service_meta( $post_id ) {
    // Security checks
    if ( ! isset( $_POST['rva_snow_service_nonce'] ) ) {
        return;
    }

    if ( ! wp_verify_nonce( $_POST['rva_snow_service_nonce'], 'rva_snow_service_meta' ) ) {
        return;
    }

    if ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) {
        return;
    }

    if ( ! current_user_can( 'edit_post', $post_id ) ) {
        return;
    }

    // Save service details
    $fields = array(
        'service_icon'           => '_service_icon',
        'service_pricing_starting' => '_service_pricing_starting',
        'service_pricing_note'   => '_service_pricing_note',
        'service_cta_text'       => '_service_cta_text',
        'service_cta_link'       => '_service_cta_link',
        'service_features'       => '_service_features',
        'service_benefits'       => '_service_benefits',
        'service_process'        => '_service_process',
        'service_faq'            => '_service_faq',
    );

    foreach ( $fields as $field => $meta_key ) {
        if ( isset( $_POST[ $field ] ) ) {
            $value = sanitize_textarea_field( $_POST[ $field ] );
            update_post_meta( $post_id, $meta_key, $value );
        }
    }
}
add_action( 'save_post_service', 'rva_snow_save_service_meta' );

/**
 * Helper to get features as array
 */
function rva_snow_get_service_features( $post_id ) {
    $features = get_post_meta( $post_id, '_service_features', true );
    if ( empty( $features ) ) {
        return array();
    }
    return array_filter( array_map( 'trim', explode( "\n", $features ) ) );
}

/**
 * Helper to get benefits as array
 */
function rva_snow_get_service_benefits( $post_id ) {
    $benefits = get_post_meta( $post_id, '_service_benefits', true );
    if ( empty( $benefits ) ) {
        return array();
    }
    return array_filter( array_map( 'trim', explode( "\n", $benefits ) ) );
}

/**
 * Helper to get process steps as array
 */
function rva_snow_get_service_process( $post_id ) {
    $process = get_post_meta( $post_id, '_service_process', true );
    if ( empty( $process ) ) {
        return array();
    }

    $steps = array();
    $lines = array_filter( array_map( 'trim', explode( "\n", $process ) ) );

    foreach ( $lines as $index => $line ) {
        $parts = explode( '|', $line, 2 );
        $steps[] = array(
            'step'        => $index + 1,
            'title'       => isset( $parts[0] ) ? trim( $parts[0] ) : '',
            'description' => isset( $parts[1] ) ? trim( $parts[1] ) : '',
        );
    }

    return $steps;
}

/**
 * Helper to get FAQ as array
 */
function rva_snow_get_service_faq( $post_id ) {
    $faq = get_post_meta( $post_id, '_service_faq', true );
    if ( empty( $faq ) ) {
        return array();
    }

    $items = array();
    $lines = array_filter( array_map( 'trim', explode( "\n", $faq ) ) );

    foreach ( $lines as $line ) {
        $parts = explode( '|', $line, 2 );
        if ( count( $parts ) === 2 ) {
            $items[] = array(
                'question' => trim( $parts[0] ),
                'answer'   => trim( $parts[1] ),
            );
        }
    }

    return $items;
}

/**
 * Helper to get pricing info
 */
function rva_snow_get_service_pricing( $post_id ) {
    return array(
        'starting' => get_post_meta( $post_id, '_service_pricing_starting', true ),
        'note'     => get_post_meta( $post_id, '_service_pricing_note', true ),
    );
}

/**
 * Helper to get CTA info
 */
function rva_snow_get_service_cta( $post_id ) {
    $text = get_post_meta( $post_id, '_service_cta_text', true );
    $link = get_post_meta( $post_id, '_service_cta_link', true );

    return array(
        'text' => $text ?: __( 'Get a Free Quote', 'rva-snow-removal' ),
        'link' => $link ?: home_url( '/quote/' ),
    );
}
