<?php
/**
 * Single Service Template
 *
 * @package RVA_Snow_Removal
 */

get_header();

$contact = rva_snow_get_contact_info();

while ( have_posts() ) :
    the_post();

    $icon = get_post_meta( get_the_ID(), '_service_icon', true );
    $icon_class = rva_snow_get_service_icon( $icon ?: 'snowflake' );
    $features = rva_snow_get_service_features( get_the_ID() );
    $benefits = rva_snow_get_service_benefits( get_the_ID() );
    $process = rva_snow_get_service_process( get_the_ID() );
    $faq = rva_snow_get_service_faq( get_the_ID() );
    $pricing = rva_snow_get_service_pricing( get_the_ID() );
    $cta = rva_snow_get_service_cta( get_the_ID() );
    ?>

    <!-- Service Hero -->
    <section class="page-hero">
        <div class="container">
            <div class="page-hero-content">
                <div class="badge">
                    <i class="<?php echo esc_attr( $icon_class ); ?>"></i>
                    <span><?php esc_html_e( 'SERVICE', 'rva-snow-removal' ); ?></span>
                </div>
                <h1><?php the_title(); ?></h1>
                <p><?php echo esc_html( get_the_excerpt() ); ?></p>
            </div>
        </div>
    </section>

    <!-- Service Content -->
    <section class="content-section">
        <div class="container">
            <?php rva_snow_breadcrumbs(); ?>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-12 mt-8">
                <!-- Main Content -->
                <div class="lg:col-span-2">
                    <!-- Description -->
                    <div class="prose max-w-none mb-12">
                        <?php the_content(); ?>
                    </div>

                    <!-- Features -->
                    <?php if ( ! empty( $features ) ) : ?>
                        <div class="mb-12">
                            <h2 class="text-2xl font-bold text-slate-900 mb-6">
                                <?php esc_html_e( 'Service Features', 'rva-snow-removal' ); ?>
                            </h2>
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                                <?php foreach ( $features as $feature ) : ?>
                                    <div class="flex items-center gap-3 bg-sky-50 p-3 rounded-lg">
                                        <i class="fas fa-check text-green-500"></i>
                                        <span class="text-slate-700"><?php echo esc_html( $feature ); ?></span>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        </div>
                    <?php endif; ?>

                    <!-- Benefits -->
                    <?php if ( ! empty( $benefits ) ) : ?>
                        <div class="mb-12">
                            <h2 class="text-2xl font-bold text-slate-900 mb-6">
                                <?php esc_html_e( 'Benefits', 'rva-snow-removal' ); ?>
                            </h2>
                            <div class="feature-list">
                                <?php foreach ( $benefits as $benefit ) : ?>
                                    <div class="feature-item check">
                                        <i class="fas fa-check-circle"></i>
                                        <span class="text-slate-700"><?php echo esc_html( $benefit ); ?></span>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        </div>
                    <?php endif; ?>

                    <!-- Process -->
                    <?php if ( ! empty( $process ) ) : ?>
                        <div class="mb-12">
                            <h2 class="text-2xl font-bold text-slate-900 mb-6">
                                <?php esc_html_e( 'How It Works', 'rva-snow-removal' ); ?>
                            </h2>
                            <div class="process-steps">
                                <?php foreach ( $process as $step ) : ?>
                                    <div class="process-step">
                                        <div class="step-number"><?php echo esc_html( $step['step'] ); ?></div>
                                        <div class="step-content">
                                            <h4><?php echo esc_html( $step['title'] ); ?></h4>
                                            <p><?php echo esc_html( $step['description'] ); ?></p>
                                        </div>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        </div>
                    <?php endif; ?>

                    <!-- FAQ -->
                    <?php if ( ! empty( $faq ) ) : ?>
                        <div class="mb-12">
                            <h2 class="text-2xl font-bold text-slate-900 mb-6">
                                <?php esc_html_e( 'Frequently Asked Questions', 'rva-snow-removal' ); ?>
                            </h2>
                            <div class="faq-list">
                                <?php foreach ( $faq as $item ) : ?>
                                    <div class="faq-item">
                                        <button class="faq-question">
                                            <?php echo esc_html( $item['question'] ); ?>
                                            <i class="fas fa-chevron-down"></i>
                                        </button>
                                        <div class="faq-answer">
                                            <p><?php echo esc_html( $item['answer'] ); ?></p>
                                        </div>
                                    </div>
                                <?php endforeach; ?>
                            </div>
                        </div>
                    <?php endif; ?>
                </div>

                <!-- Sidebar -->
                <div class="lg:col-span-1">
                    <div class="sticky top-32 space-y-6">
                        <!-- Pricing Card -->
                        <?php if ( ! empty( $pricing['starting'] ) ) : ?>
                            <div class="pricing-card">
                                <div class="pricing-starting"><?php esc_html_e( 'Starting at', 'rva-snow-removal' ); ?></div>
                                <div class="pricing-amount"><?php echo esc_html( $pricing['starting'] ); ?></div>
                                <?php if ( ! empty( $pricing['note'] ) ) : ?>
                                    <p class="pricing-note"><?php echo esc_html( $pricing['note'] ); ?></p>
                                <?php endif; ?>
                            </div>
                        <?php endif; ?>

                        <!-- CTA Card -->
                        <div class="bg-white rounded-xl shadow-lg p-6">
                            <h3 class="text-xl font-bold text-slate-900 mb-4">
                                <?php esc_html_e( 'Ready to Get Started?', 'rva-snow-removal' ); ?>
                            </h3>
                            <a href="<?php echo esc_url( $cta['link'] ); ?>"
                               class="btn btn-primary w-full mb-4 emergency-pulse">
                                <?php echo esc_html( $cta['text'] ); ?>
                            </a>
                            <div class="text-center">
                                <p class="text-sm text-slate-500 mb-2"><?php esc_html_e( 'Or call for immediate service', 'rva-snow-removal' ); ?></p>
                                <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>"
                                   class="text-xl font-bold text-sky-600 hover:text-sky-700">
                                    <?php echo esc_html( $contact['phone'] ); ?>
                                </a>
                            </div>
                        </div>

                        <!-- Emergency Card -->
                        <div class="bg-red-50 border-2 border-red-200 rounded-xl p-6">
                            <div class="flex items-center gap-3 mb-3">
                                <i class="fas fa-exclamation-triangle text-red-600"></i>
                                <span class="font-bold text-red-600"><?php esc_html_e( '24/7 Emergency', 'rva-snow-removal' ); ?></span>
                            </div>
                            <p class="text-sm text-red-600 mb-3">
                                <?php esc_html_e( "Snow emergency? Don't wait - call John now!", 'rva-snow-removal' ); ?>
                            </p>
                            <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>"
                               class="btn btn-primary w-full">
                                <i class="fas fa-phone"></i>
                                <?php echo esc_html( $contact['phone'] ); ?>
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Related Services -->
            <?php
            $related = rva_snow_get_related_services( get_the_ID(), 3 );
            if ( $related->have_posts() ) :
                ?>
                <div class="mt-16 pt-16 border-t border-slate-200">
                    <h2 class="text-2xl font-bold text-slate-900 mb-8 text-center">
                        <?php esc_html_e( 'Related Services', 'rva-snow-removal' ); ?>
                    </h2>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <?php
                        while ( $related->have_posts() ) :
                            $related->the_post();
                            get_template_part( 'template-parts/service-card' );
                        endwhile;
                        wp_reset_postdata();
                        ?>
                    </div>
                </div>
            <?php endif; ?>
        </div>
    </section>

<?php
endwhile;

get_footer();
