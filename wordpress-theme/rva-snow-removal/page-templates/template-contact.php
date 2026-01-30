<?php
/**
 * Template Name: Contact Page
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
                <span><?php esc_html_e( 'CONTACT US', 'rva-snow-removal' ); ?></span>
            </div>
            <h1><?php esc_html_e( 'Get In Touch', 'rva-snow-removal' ); ?></h1>
            <p><?php esc_html_e( "Have questions about our snow removal services? We're here to help 24/7.", 'rva-snow-removal' ); ?></p>
        </div>
    </div>
</section>

<!-- Contact Content -->
<section class="content-section">
    <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <!-- Contact Info -->
            <div class="lg:col-span-1">
                <h2 class="text-2xl font-bold text-slate-900 mb-6">
                    <?php esc_html_e( 'Contact Information', 'rva-snow-removal' ); ?>
                </h2>

                <div class="space-y-6">
                    <!-- Emergency -->
                    <div class="bg-red-50 border border-red-200 rounded-xl p-4">
                        <div class="flex items-center gap-3 mb-2">
                            <i class="fas fa-exclamation-triangle text-red-600"></i>
                            <span class="font-bold text-red-600"><?php esc_html_e( 'Emergency Service', 'rva-snow-removal' ); ?></span>
                        </div>
                        <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>"
                           class="text-2xl font-bold text-red-600 hover:text-red-700">
                            <?php echo esc_html( $contact['phone'] ); ?>
                        </a>
                        <p class="text-sm text-red-600 mt-1"><?php esc_html_e( 'Available 24/7', 'rva-snow-removal' ); ?></p>
                    </div>

                    <!-- Phone -->
                    <div class="flex items-start gap-4">
                        <div class="bg-sky-100 p-3 rounded-lg">
                            <i class="fas fa-phone text-sky-600"></i>
                        </div>
                        <div>
                            <h3 class="font-semibold text-slate-900"><?php esc_html_e( 'Phone', 'rva-snow-removal' ); ?></h3>
                            <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>"
                               class="text-sky-600 hover:text-sky-700">
                                <?php echo esc_html( $contact['phone'] ); ?>
                            </a>
                        </div>
                    </div>

                    <!-- Email -->
                    <div class="flex items-start gap-4">
                        <div class="bg-sky-100 p-3 rounded-lg">
                            <i class="fas fa-envelope text-sky-600"></i>
                        </div>
                        <div>
                            <h3 class="font-semibold text-slate-900"><?php esc_html_e( 'Email', 'rva-snow-removal' ); ?></h3>
                            <a href="mailto:<?php echo esc_attr( $contact['email'] ); ?>"
                               class="text-sky-600 hover:text-sky-700">
                                <?php echo esc_html( $contact['email'] ); ?>
                            </a>
                        </div>
                    </div>

                    <!-- Service Area -->
                    <div class="flex items-start gap-4">
                        <div class="bg-sky-100 p-3 rounded-lg">
                            <i class="fas fa-map-marker-alt text-sky-600"></i>
                        </div>
                        <div>
                            <h3 class="font-semibold text-slate-900"><?php esc_html_e( 'Service Area', 'rva-snow-removal' ); ?></h3>
                            <p class="text-slate-600">
                                <?php echo esc_html( $contact['address'] ); ?><br>
                                <?php echo esc_html( $contact['areas'] ); ?>
                            </p>
                        </div>
                    </div>

                    <!-- Hours -->
                    <div class="flex items-start gap-4">
                        <div class="bg-sky-100 p-3 rounded-lg">
                            <i class="fas fa-clock text-sky-600"></i>
                        </div>
                        <div>
                            <h3 class="font-semibold text-slate-900"><?php esc_html_e( 'Hours', 'rva-snow-removal' ); ?></h3>
                            <p class="text-slate-600">
                                <strong class="text-red-600"><?php echo esc_html( $contact['hours_emergency'] ); ?></strong><br>
                                <?php printf( esc_html__( 'Office: %s', 'rva-snow-removal' ), esc_html( $contact['hours_office'] ) ); ?>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Contact Form -->
            <div class="lg:col-span-2">
                <?php get_template_part( 'template-parts/contact-form' ); ?>
            </div>
        </div>
    </div>
</section>

<?php
get_footer();
