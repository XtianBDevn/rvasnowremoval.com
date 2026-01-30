<?php
/**
 * Template Name: About Page
 *
 * @package RVA_Snow_Removal
 */

get_header();
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <div class="page-hero-content">
            <div class="badge">
                <i class="fas fa-snowflake"></i>
                <span><?php esc_html_e( 'ABOUT RVA SNOW REMOVAL', 'rva-snow-removal' ); ?></span>
            </div>
            <h1><?php esc_html_e( 'Local, Reliable Snow Removal for Greater Richmond', 'rva-snow-removal' ); ?></h1>
            <p><?php esc_html_e( 'RVA Snow Removal is owned and operated by John Albus, providing fast, dependable snow and ice management for homes and businesses across Central Virginia.', 'rva-snow-removal' ); ?></p>
        </div>
    </div>
</section>

<!-- About Content -->
<section class="content-section">
    <div class="container">
        <div class="max-w-5xl mx-auto">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
                <div>
                    <h2 class="text-2xl md:text-3xl font-bold text-slate-900 mb-4">
                        <?php esc_html_e( 'Meet John Albus', 'rva-snow-removal' ); ?>
                    </h2>
                    <p class="text-slate-700 leading-relaxed mb-4">
                        <?php esc_html_e( 'John has spent years working in exterior property services and understands how critical it is to keep driveways, parking lots, and walkways safe when winter weather hits. RVA Snow Removal was started to give Richmond-area property owners a responsive, professional partner they can call any time snow or ice becomes a problem.', 'rva-snow-removal' ); ?>
                    </p>
                    <p class="text-slate-700 leading-relaxed">
                        <?php esc_html_e( "As a local owner-operator, you'll often see John on-site during storms, checking conditions, talking with customers, and making sure every job is done right.", 'rva-snow-removal' ); ?>
                    </p>
                </div>

                <div class="space-y-4">
                    <div class="flex items-start gap-3">
                        <i class="fas fa-user-shield mt-1 text-sky-500"></i>
                        <p class="text-slate-700">
                            <?php esc_html_e( 'Fully insured and equipped with commercial-grade plows, spreaders, and de-icing products.', 'rva-snow-removal' ); ?>
                        </p>
                    </div>
                    <div class="flex items-start gap-3">
                        <i class="fas fa-truck mt-1 text-sky-500"></i>
                        <p class="text-slate-700">
                            <?php esc_html_e( 'Fleet sized for both residential driveways and larger commercial lots across Greater Richmond.', 'rva-snow-removal' ); ?>
                        </p>
                    </div>
                    <div class="flex items-start gap-3">
                        <i class="fas fa-handshake mt-1 text-sky-500"></i>
                        <p class="text-slate-700">
                            <?php esc_html_e( 'Clear communication, fair pricing, and reliable arrival times whenever winter weather rolls in.', 'rva-snow-removal' ); ?>
                        </p>
                    </div>
                </div>
            </div>

            <?php
            // Get page content if any
            while ( have_posts() ) :
                the_post();
                if ( get_the_content() ) :
                    ?>
                    <div class="mt-12 prose max-w-none">
                        <?php the_content(); ?>
                    </div>
                    <?php
                endif;
            endwhile;
            ?>
        </div>
    </div>
</section>

<?php
get_footer();
