<?php
/**
 * Template Name: Terms of Service Page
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
            <h1><?php esc_html_e( 'Terms of Service', 'rva-snow-removal' ); ?></h1>
            <p><?php esc_html_e( 'Terms and conditions for our snow removal services.', 'rva-snow-removal' ); ?></p>
        </div>
    </div>
</section>

<!-- Terms Content -->
<section class="content-section">
    <div class="container">
        <div class="max-w-3xl mx-auto prose">
            <p><strong>Last updated:</strong> <?php echo esc_html( date( 'F j, Y' ) ); ?></p>

            <h2>Service Agreement</h2>
            <p>By requesting services from RVA Snow Removal, you agree to these terms and conditions. Our services are provided on an "as available" basis during winter weather events.</p>

            <h2>Service Conditions</h2>
            <ul>
                <li>Services are weather-dependent and subject to conditions on the ground</li>
                <li>Response times may vary during major storm events</li>
                <li>Contract customers receive priority service</li>
                <li>We are not responsible for existing ice damage or surface conditions prior to service</li>
            </ul>

            <h2>Payment Terms</h2>
            <ul>
                <li>On-demand services: Payment due upon completion</li>
                <li>Seasonal contracts: Payment terms as specified in contract</li>
                <li>Late payments may result in service suspension</li>
            </ul>

            <h2>Cancellation Policy</h2>
            <p>Services may be cancelled with at least 2 hours notice before scheduled service. Emergency services cannot be cancelled once crews have been dispatched.</p>

            <h2>Liability</h2>
            <p>While we take every precaution to provide quality service, RVA Snow Removal is not liable for:</p>
            <ul>
                <li>Pre-existing property damage</li>
                <li>Damage to items left in service areas</li>
                <li>Natural refreezing of cleared surfaces</li>
                <li>Delays caused by severe weather conditions</li>
            </ul>

            <h2>Insurance</h2>
            <p>RVA Snow Removal maintains comprehensive general liability insurance. Certificates of insurance are available upon request for commercial clients.</p>

            <h2>Contact</h2>
            <p>For questions about these terms, contact us:</p>
            <ul>
                <li>Email: albusjohn23@gmail.com</li>
                <li>Phone: 804.218-3105</li>
            </ul>
        </div>
    </div>
</section>

<?php
get_footer();
