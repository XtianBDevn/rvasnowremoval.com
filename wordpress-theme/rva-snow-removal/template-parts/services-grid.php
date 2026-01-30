<?php
/**
 * Services Grid Section Template
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$contact = rva_snow_get_contact_info();

// Query services
$services = new WP_Query( array(
    'post_type'      => 'service',
    'posts_per_page' => 6,
    'orderby'        => 'menu_order',
    'order'          => 'ASC',
) );
?>

<section class="py-20 bg-slate-50">
    <div class="container">
        <!-- Section header -->
        <div class="text-center mb-16">
            <div class="inline-flex items-center gap-2 text-sky-600 font-semibold mb-4">
                <i class="fas fa-snowflake"></i>
                <span>WINTER SERVICES</span>
                <i class="fas fa-snowflake"></i>
            </div>
            <h2 class="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
                <?php esc_html_e( 'Complete Snow & Ice Solutions', 'rva-snow-removal' ); ?>
            </h2>
            <p class="text-xl text-slate-600 max-w-3xl mx-auto">
                <?php esc_html_e( 'From emergency response to seasonal contracts, we keep Richmond properties safe and accessible all winter long.', 'rva-snow-removal' ); ?>
            </p>
        </div>

        <!-- Services grid -->
        <?php if ( $services->have_posts() ) : ?>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <?php while ( $services->have_posts() ) : $services->the_post(); ?>
                    <?php get_template_part( 'template-parts/service-card' ); ?>
                <?php endwhile; ?>
            </div>
        <?php else : ?>
            <div class="text-center py-12">
                <p class="text-slate-600">
                    <?php esc_html_e( 'Services coming soon. Please contact us for information.', 'rva-snow-removal' ); ?>
                </p>
            </div>
        <?php endif; ?>

        <?php wp_reset_postdata(); ?>

        <!-- Emergency CTA -->
        <div class="emergency-cta mt-16">
            <h3><?php esc_html_e( 'Need Emergency Snow Removal?', 'rva-snow-removal' ); ?></h3>
            <p><?php esc_html_e( 'Our crews are standing by 24/7. Call now for immediate dispatch.', 'rva-snow-removal' ); ?></p>
            <div class="cta-buttons">
                <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>" class="btn btn-white">
                    <?php printf( esc_html__( 'Call %s', 'rva-snow-removal' ), esc_html( $contact['phone'] ) ); ?>
                </a>
                <a href="<?php echo esc_url( home_url( '/quote/' ) ); ?>" class="btn btn-outline">
                    <?php esc_html_e( 'Get Emergency Quote', 'rva-snow-removal' ); ?>
                </a>
            </div>
        </div>
    </div>
</section>
