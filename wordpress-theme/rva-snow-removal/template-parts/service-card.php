<?php
/**
 * Service Card Template Part
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$icon = get_post_meta( get_the_ID(), '_service_icon', true );
$icon_class = rva_snow_get_service_icon( $icon ?: 'snowflake' );
$pricing = rva_snow_get_service_pricing( get_the_ID() );
?>

<a href="<?php the_permalink(); ?>" class="service-card group">
    <!-- Icon -->
    <div class="service-card-icon">
        <i class="<?php echo esc_attr( $icon_class ); ?>"></i>
    </div>

    <!-- Title -->
    <h3><?php the_title(); ?></h3>

    <!-- Description -->
    <p><?php echo esc_html( get_the_excerpt() ); ?></p>

    <!-- Pricing teaser -->
    <?php if ( ! empty( $pricing['starting'] ) ) : ?>
        <div class="service-card-pricing">
            <?php esc_html_e( 'Starting at', 'rva-snow-removal' ); ?>
            <strong><?php echo esc_html( $pricing['starting'] ); ?></strong>
        </div>
    <?php endif; ?>

    <!-- Learn more link -->
    <div class="service-card-link">
        <?php esc_html_e( 'Learn More', 'rva-snow-removal' ); ?>
        <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
        </svg>
    </div>
</a>
