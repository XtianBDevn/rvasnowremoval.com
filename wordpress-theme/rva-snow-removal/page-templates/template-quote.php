<?php
/**
 * Template Name: Quote Request Page
 *
 * @package RVA_Snow_Removal
 */

get_header();
$contact = rva_snow_get_contact_info();

// Process steps
$process_steps = array(
    array(
        'icon'        => 'fa-file-alt',
        'title'       => 'Submit Details',
        'description' => 'Fill out our simple form with your property information and service needs.',
    ),
    array(
        'icon'        => 'fa-clock',
        'title'       => 'Quick Review',
        'description' => 'Our team reviews your request and may reach out for clarifications.',
    ),
    array(
        'icon'        => 'fa-file-invoice-dollar',
        'title'       => 'Receive Quote',
        'description' => 'Get a detailed quote with pricing breakdown within 24 hours.',
    ),
    array(
        'icon'        => 'fa-handshake',
        'title'       => 'Move Forward',
        'description' => "Schedule your service and we'll keep your property safe all winter!",
    ),
);

// Testimonials
$testimonials = array(
    array(
        'text'     => 'John and his team saved us during the big storm last winter. They had our parking lot cleared before our employees arrived. Excellent service!',
        'name'     => 'Sarah M.',
        'location' => 'Henrico, VA',
    ),
    array(
        'text'     => 'From the initial quote to service, everything was transparent and professional. Highly recommend!',
        'name'     => 'Michael T.',
        'location' => 'Glen Allen, VA',
    ),
    array(
        'text'     => "The seasonal contract was the best decision we made. No more worrying about calling every time it snows!",
        'name'     => 'Jennifer L.',
        'location' => 'Midlothian, VA',
    ),
);
?>

<!-- Hero Section -->
<section class="page-hero">
    <div class="absolute inset-0 opacity-10" style="background-image: url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');"></div>

    <div class="container relative z-10">
        <div class="max-w-4xl mx-auto text-center">
            <div class="hero-badge">
                <i class="fas fa-check-circle"></i>
                <span><?php esc_html_e( 'Free &bull; No Obligation &bull; Fast Response', 'rva-snow-removal' ); ?></span>
            </div>

            <h1 class="text-5xl md:text-6xl font-bold text-white mb-6">
                <?php esc_html_e( 'Get Your Free Quote', 'rva-snow-removal' ); ?>
            </h1>

            <p class="text-xl md:text-2xl text-slate-100 leading-relaxed mb-8">
                <?php esc_html_e( "Tell us about your property and we'll prepare a detailed, customized quote tailored to your needs.", 'rva-snow-removal' ); ?>
            </p>

            <!-- Trust Indicators -->
            <div class="flex flex-wrap justify-center gap-8 text-sky-100">
                <div class="flex items-center gap-2">
                    <i class="fas fa-check-circle text-sky-300"></i>
                    <span><?php esc_html_e( 'No Pressure', 'rva-snow-removal' ); ?></span>
                </div>
                <div class="flex items-center gap-2">
                    <i class="fas fa-check-circle text-sky-300"></i>
                    <span><?php esc_html_e( 'Transparent Pricing', 'rva-snow-removal' ); ?></span>
                </div>
                <div class="flex items-center gap-2">
                    <i class="fas fa-check-circle text-sky-300"></i>
                    <span><?php esc_html_e( 'Expert Advice', 'rva-snow-removal' ); ?></span>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- What to Expect Section -->
<section class="content-section bg-white">
    <div class="container">
        <h2 class="text-3xl font-bold text-slate-900 mb-12 text-center">
            <?php esc_html_e( 'What to Expect', 'rva-snow-removal' ); ?>
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <?php foreach ( $process_steps as $index => $step ) : ?>
                <div class="text-center">
                    <div class="bg-sky-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <i class="fas <?php echo esc_attr( $step['icon'] ); ?> text-3xl text-sky-600"></i>
                    </div>
                    <div class="bg-sky-600 text-white w-8 h-8 rounded-full flex items-center justify-center mx-auto mb-4 font-bold">
                        <?php echo esc_html( $index + 1 ); ?>
                    </div>
                    <h3 class="text-xl font-bold text-slate-900 mb-3">
                        <?php echo esc_html( $step['title'] ); ?>
                    </h3>
                    <p class="text-slate-600">
                        <?php echo esc_html( $step['description'] ); ?>
                    </p>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Quote Form Section -->
<section class="content-section bg-gray">
    <div class="container">
        <!-- Emergency Notice -->
        <div class="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-12 max-w-4xl mx-auto">
            <div class="flex flex-col md:flex-row items-center justify-between gap-4">
                <div class="flex items-center gap-3">
                    <i class="fas fa-exclamation-triangle text-2xl text-red-600"></i>
                    <div>
                        <p class="font-bold text-red-600"><?php esc_html_e( 'Need Emergency Service NOW?', 'rva-snow-removal' ); ?></p>
                        <p class="text-sm text-red-600"><?php esc_html_e( "Don't wait for a quote - call John directly!", 'rva-snow-removal' ); ?></p>
                    </div>
                </div>
                <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>"
                   class="btn btn-primary emergency-pulse">
                    <i class="fas fa-phone"></i>
                    <?php echo esc_html( $contact['phone'] ); ?>
                </a>
            </div>
        </div>

        <!-- Quote Form -->
        <?php get_template_part( 'template-parts/quote-form' ); ?>
    </div>
</section>

<!-- See What We Can Do Section -->
<section class="content-section bg-white">
    <div class="container">
        <div class="max-w-4xl mx-auto text-center">
            <h2 class="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
                <?php esc_html_e( 'See What We Can Do for You', 'rva-snow-removal' ); ?>
            </h2>
            <p class="text-xl text-slate-600 mb-8">
                <?php esc_html_e( 'Browse our portfolio to see examples of completed projects', 'rva-snow-removal' ); ?>
            </p>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <!-- Project placeholders -->
                <div class="bg-slate-200 h-64 rounded-xl flex items-center justify-center">
                    <div class="text-center">
                        <i class="fas fa-snowplow text-4xl text-slate-400 mb-2"></i>
                        <p class="text-slate-500"><?php esc_html_e( 'Commercial Lot', 'rva-snow-removal' ); ?></p>
                    </div>
                </div>
                <div class="bg-slate-200 h-64 rounded-xl flex items-center justify-center">
                    <div class="text-center">
                        <i class="fas fa-home text-4xl text-slate-400 mb-2"></i>
                        <p class="text-slate-500"><?php esc_html_e( 'Residential', 'rva-snow-removal' ); ?></p>
                    </div>
                </div>
                <div class="bg-slate-200 h-64 rounded-xl flex items-center justify-center">
                    <div class="text-center">
                        <i class="fas fa-building text-4xl text-slate-400 mb-2"></i>
                        <p class="text-slate-500"><?php esc_html_e( 'HOA Community', 'rva-snow-removal' ); ?></p>
                    </div>
                </div>
            </div>

            <a href="<?php echo esc_url( home_url( '/portfolio/' ) ); ?>"
               class="btn btn-primary">
                <?php esc_html_e( 'View Full Portfolio', 'rva-snow-removal' ); ?>
            </a>
        </div>
    </div>
</section>

<!-- Testimonials Section -->
<section class="content-section bg-sky-50">
    <div class="container">
        <h2 class="text-3xl font-bold text-slate-900 mb-12 text-center">
            <?php esc_html_e( 'What Our Clients Say', 'rva-snow-removal' ); ?>
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <?php foreach ( $testimonials as $testimonial ) : ?>
                <div class="testimonial-card">
                    <div class="testimonial-stars">
                        <?php for ( $i = 0; $i < 5; $i++ ) : ?>
                            <i class="fas fa-star"></i>
                        <?php endfor; ?>
                    </div>
                    <p class="testimonial-text">"<?php echo esc_html( $testimonial['text'] ); ?>"</p>
                    <p class="testimonial-author"><?php echo esc_html( $testimonial['name'] ); ?></p>
                    <p class="testimonial-title"><?php echo esc_html( $testimonial['location'] ); ?></p>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>

<!-- Final CTA Section -->
<section class="bg-slate-800 py-16">
    <div class="container text-center">
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
            <?php esc_html_e( 'Still Have Questions?', 'rva-snow-removal' ); ?>
        </h2>
        <p class="text-slate-300 text-xl mb-8 max-w-2xl mx-auto">
            <?php esc_html_e( "We're here to help. Reach out and let's discuss your snow removal needs.", 'rva-snow-removal' ); ?>
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>"
               class="btn btn-white">
                <?php esc_html_e( 'Contact Us', 'rva-snow-removal' ); ?>
            </a>
            <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>"
               class="inline-flex items-center justify-center bg-slate-700 text-white px-10 py-4 rounded-lg font-bold text-lg hover:bg-slate-600 transition-all border-2 border-slate-600">
                <i class="fas fa-phone mr-2"></i>
                <?php printf( esc_html__( 'Call %s', 'rva-snow-removal' ), esc_html( $contact['phone'] ) ); ?>
            </a>
        </div>
    </div>
</section>

<?php
get_footer();
