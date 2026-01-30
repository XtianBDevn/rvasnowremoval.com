<?php
/**
 * Testimonial Card Template Part
 *
 * Usage: Pass 'text', 'name', 'title', 'stars' in $args
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$text = isset( $args['text'] ) ? $args['text'] : '';
$name = isset( $args['name'] ) ? $args['name'] : '';
$title = isset( $args['title'] ) ? $args['title'] : '';
$stars = isset( $args['stars'] ) ? intval( $args['stars'] ) : 5;

if ( empty( $text ) || empty( $name ) ) {
    return;
}
?>

<div class="testimonial-card">
    <div class="testimonial-stars">
        <?php for ( $i = 0; $i < $stars; $i++ ) : ?>
            <i class="fas fa-star"></i>
        <?php endfor; ?>
        <?php for ( $i = $stars; $i < 5; $i++ ) : ?>
            <i class="far fa-star"></i>
        <?php endfor; ?>
    </div>

    <p class="testimonial-text">"<?php echo esc_html( $text ); ?>"</p>

    <div class="testimonial-author"><?php echo esc_html( $name ); ?></div>

    <?php if ( ! empty( $title ) ) : ?>
        <div class="testimonial-title"><?php echo esc_html( $title ); ?></div>
    <?php endif; ?>
</div>
