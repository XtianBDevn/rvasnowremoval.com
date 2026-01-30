<?php
/**
 * Template Name: Privacy Policy Page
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
                <span><?php esc_html_e( 'LEGAL', 'rva-snow-removal' ); ?></span>
            </div>
            <h1><?php esc_html_e( 'Privacy Policy', 'rva-snow-removal' ); ?></h1>
            <p><?php esc_html_e( 'How we collect, use, and protect your information.', 'rva-snow-removal' ); ?></p>
        </div>
    </div>
</section>

<!-- Privacy Content -->
<section class="content-section">
    <div class="container">
        <div class="max-w-3xl mx-auto prose">
            <p><strong>Last updated:</strong> <?php echo esc_html( date( 'F j, Y' ) ); ?></p>

            <h2>Information We Collect</h2>
            <p>We collect information you provide directly to us when you:</p>
            <ul>
                <li>Request a quote or estimate</li>
                <li>Contact us via phone, email, or our website</li>
                <li>Subscribe to our mailing list</li>
                <li>Enter into a service agreement</li>
            </ul>

            <p>This information may include your name, email address, phone number, property address, and details about your service needs.</p>

            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
                <li>Provide, maintain, and improve our services</li>
                <li>Respond to your inquiries and fulfill your requests</li>
                <li>Send service-related communications</li>
                <li>Communicate about promotions and seasonal offers (with your consent)</li>
            </ul>

            <h2>Information Sharing</h2>
            <p>We do not sell, trade, or otherwise transfer your personal information to third parties except to provide services you've requested or as required by law.</p>

            <h2>Data Security</h2>
            <p>We implement appropriate security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure.</p>

            <h2>Contact Us</h2>
            <p>If you have questions about this Privacy Policy, please contact us at:</p>
            <ul>
                <li>Email: albusjohn23@gmail.com</li>
                <li>Phone: 804.218-3105</li>
            </ul>
        </div>
    </div>
</section>

<?php
get_footer();
