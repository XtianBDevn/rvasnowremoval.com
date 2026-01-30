<?php
/**
 * Before/After Slider Template Part
 *
 * Usage: Pass 'before_image' and 'after_image' in $args
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$before_image = isset( $args['before_image'] ) ? $args['before_image'] : '';
$after_image = isset( $args['after_image'] ) ? $args['after_image'] : '';
$before_label = isset( $args['before_label'] ) ? $args['before_label'] : __( 'Before', 'rva-snow-removal' );
$after_label = isset( $args['after_label'] ) ? $args['after_label'] : __( 'After', 'rva-snow-removal' );

if ( empty( $before_image ) || empty( $after_image ) ) {
    return;
}
?>

<div class="before-after-slider">
    <!-- After Image (Background) -->
    <img src="<?php echo esc_url( $after_image ); ?>"
         alt="<?php echo esc_attr( $after_label ); ?>"
         class="slider-image">

    <!-- Before Image (Overlay) -->
    <div class="slider-before">
        <img src="<?php echo esc_url( $before_image ); ?>"
             alt="<?php echo esc_attr( $before_label ); ?>">
    </div>

    <!-- Slider Handle -->
    <div class="slider-handle"></div>

    <!-- Labels -->
    <span class="slider-label before"><?php echo esc_html( $before_label ); ?></span>
    <span class="slider-label after"><?php echo esc_html( $after_label ); ?></span>
</div>
