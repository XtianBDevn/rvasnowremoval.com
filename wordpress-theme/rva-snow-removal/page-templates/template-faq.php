<?php
/**
 * Template Name: FAQ Page
 *
 * @package RVA_Snow_Removal
 */

get_header();
$contact = rva_snow_get_contact_info();

// Default FAQ items
$default_faqs = array(
    array(
        'question' => 'What areas do you serve?',
        'answer'   => 'We serve the Greater Richmond area including Henrico, Chesterfield, Hanover, Glen Allen, Midlothian, Short Pump, and surrounding communities.',
    ),
    array(
        'question' => 'How quickly can you respond to an emergency?',
        'answer'   => 'Our typical response time is 30-60 minutes within our primary service area. During major storms, contract customers receive priority, but we work to serve all customers as quickly as possible.',
    ),
    array(
        'question' => 'Do you offer seasonal contracts?',
        'answer'   => 'Yes! Seasonal contracts provide worry-free coverage for the entire winter. You pay one price and we handle every storm, no matter how many. Contract customers also receive priority response during major events.',
    ),
    array(
        'question' => 'What types of properties do you service?',
        'answer'   => 'We service residential driveways, commercial parking lots, HOA communities, industrial facilities, retail centers, office parks, and more. No property is too small or too large.',
    ),
    array(
        'question' => 'Do you provide de-icing and salting?',
        'answer'   => 'Yes! We offer rock salt, treated salt blends, and liquid de-icers. We can apply preventatively before storms or reactively after, keeping your property safe from slip-and-fall hazards.',
    ),
    array(
        'question' => 'What if I need service outside normal business hours?',
        'answer'   => 'We operate 24/7 during snow events. Our crews work around the clock to ensure your property is cleared, regardless of when the storm hits.',
    ),
    array(
        'question' => 'How do I request service?',
        'answer'   => 'You can call our 24/7 hotline, fill out our online quote form, or email us. For emergencies, calling is always the fastest option.',
    ),
    array(
        'question' => 'Are you insured?',
        'answer'   => 'Yes, we are fully insured with comprehensive general liability coverage. We can provide certificates of insurance upon request.',
    ),
);
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <div class="page-hero-content">
            <div class="badge">
                <i class="fas fa-snowflake"></i>
                <span><?php esc_html_e( 'FAQ', 'rva-snow-removal' ); ?></span>
            </div>
            <h1><?php esc_html_e( 'Frequently Asked Questions', 'rva-snow-removal' ); ?></h1>
            <p><?php esc_html_e( 'Get answers to common questions about our snow removal services.', 'rva-snow-removal' ); ?></p>
        </div>
    </div>
</section>

<!-- FAQ Content -->
<section class="content-section">
    <div class="container">
        <div class="max-w-3xl mx-auto">
            <div class="faq-list">
                <?php foreach ( $default_faqs as $item ) : ?>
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

            <!-- Still have questions -->
            <div class="mt-12 text-center bg-sky-50 rounded-xl p-8">
                <h2 class="text-2xl font-bold text-slate-900 mb-4">
                    <?php esc_html_e( 'Still Have Questions?', 'rva-snow-removal' ); ?>
                </h2>
                <p class="text-slate-600 mb-6">
                    <?php esc_html_e( "We're here to help. Contact us anytime.", 'rva-snow-removal' ); ?>
                </p>
                <div class="flex flex-col sm:flex-row gap-4 justify-center">
                    <a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>" class="btn btn-primary">
                        <?php esc_html_e( 'Contact Us', 'rva-snow-removal' ); ?>
                    </a>
                    <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>" class="btn btn-secondary">
                        <i class="fas fa-phone"></i>
                        <?php echo esc_html( $contact['phone'] ); ?>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>

<?php
get_footer();
