<?php
/**
 * Services Archive Template
 *
 * @package RVA_Snow_Removal
 */

get_header();
$contact = rva_snow_get_contact_info();
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <div class="page-hero-content">
            <div class="badge">
                <i class="fas fa-snowflake"></i>
                <span><?php esc_html_e( 'OUR SERVICES', 'rva-snow-removal' ); ?></span>
            </div>
            <h1><?php esc_html_e( 'Snow & Ice Removal Services', 'rva-snow-removal' ); ?></h1>
            <p><?php esc_html_e( 'Professional snow plowing, de-icing, and winter storm response for residential and commercial properties across Greater Richmond.', 'rva-snow-removal' ); ?></p>
        </div>
    </div>
</section>

<!-- Services Grid -->
<section class="content-section bg-gray">
    <div class="container">
        <?php rva_snow_breadcrumbs(); ?>

        <?php if ( have_posts() ) : ?>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
                <?php while ( have_posts() ) : the_post(); ?>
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

<?php
get_footer();
