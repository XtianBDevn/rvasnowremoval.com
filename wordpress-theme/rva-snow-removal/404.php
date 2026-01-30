<?php
/**
 * 404 Page Template
 *
 * @package RVA_Snow_Removal
 */

get_header();
$contact = rva_snow_get_contact_info();
?>

<div class="page-404">
    <div class="container">
        <h1>404</h1>
        <h2><?php esc_html_e( 'Page Not Found', 'rva-snow-removal' ); ?></h2>
        <p><?php esc_html_e( "Sorry, the page you're looking for doesn't exist or has been moved.", 'rva-snow-removal' ); ?></p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="btn btn-primary">
                <i class="fas fa-home"></i>
                <?php esc_html_e( 'Go Home', 'rva-snow-removal' ); ?>
            </a>
            <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>" class="btn btn-secondary">
                <i class="fas fa-phone"></i>
                <?php esc_html_e( 'Call Us', 'rva-snow-removal' ); ?>
            </a>
        </div>
    </div>
</div>

<?php
get_footer();
