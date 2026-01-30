<?php
/**
 * Footer Template
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$contact = rva_snow_get_contact_info();
$social_links = rva_snow_get_social_links();
?>

</main><!-- #main -->

<footer class="site-footer">
    <!-- Emergency CTA Banner -->
    <div class="footer-emergency-cta">
        <div class="container">
            <div class="footer-emergency-text">
                <i class="fas fa-snowflake animate-pulse"></i>
                <span>Snow Emergency? We're Ready 24/7</span>
            </div>
            <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>" class="btn btn-white">
                Call <?php echo esc_html( $contact['phone'] ); ?>
            </a>
        </div>
    </div>

    <!-- Main Footer Content -->
    <div class="footer-main">
        <div class="container">
            <div class="footer-grid">
                <!-- Company Info -->
                <div class="footer-brand">
                    <h3>
                        <i class="fas fa-snowflake"></i>
                        <?php bloginfo( 'name' ); ?>
                    </h3>
                    <p>
                        Richmond's trusted emergency snow and ice removal service.
                        Keeping your property safe and accessible all winter long.
                    </p>
                    <div class="social-links">
                        <?php foreach ( $social_links as $social ) : ?>
                            <a href="<?php echo esc_url( $social['url'] ); ?>"
                               target="_blank"
                               rel="noopener noreferrer"
                               class="social-link"
                               aria-label="<?php echo esc_attr( $social['name'] ); ?>">
                                <i class="<?php echo esc_attr( $social['icon'] ); ?>"></i>
                            </a>
                        <?php endforeach; ?>
                    </div>
                </div>

                <!-- Services Links -->
                <div class="footer-column">
                    <h4><?php esc_html_e( 'Services', 'rva-snow-removal' ); ?></h4>
                    <?php
                    if ( has_nav_menu( 'footer-services' ) ) {
                        wp_nav_menu( array(
                            'theme_location' => 'footer-services',
                            'container'      => false,
                            'menu_class'     => '',
                            'depth'          => 1,
                        ) );
                    } else {
                        // Fallback to services CPT
                        $services = new WP_Query( array(
                            'post_type'      => 'service',
                            'posts_per_page' => 4,
                            'orderby'        => 'menu_order',
                            'order'          => 'ASC',
                        ) );

                        if ( $services->have_posts() ) :
                            echo '<ul>';
                            while ( $services->have_posts() ) :
                                $services->the_post();
                                echo '<li><a href="' . esc_url( get_permalink() ) . '">' . esc_html( get_the_title() ) . '</a></li>';
                            endwhile;
                            echo '</ul>';
                            wp_reset_postdata();
                        endif;
                    }
                    ?>
                </div>

                <!-- Company Links -->
                <div class="footer-column">
                    <h4><?php esc_html_e( 'Company', 'rva-snow-removal' ); ?></h4>
                    <?php
                    if ( has_nav_menu( 'footer-company' ) ) {
                        wp_nav_menu( array(
                            'theme_location' => 'footer-company',
                            'container'      => false,
                            'menu_class'     => '',
                            'depth'          => 1,
                        ) );
                    } else {
                        ?>
                        <ul>
                            <li><a href="<?php echo esc_url( home_url( '/about/' ) ); ?>"><?php esc_html_e( 'About Us', 'rva-snow-removal' ); ?></a></li>
                            <li><a href="<?php echo esc_url( home_url( '/portfolio/' ) ); ?>"><?php esc_html_e( 'Our Work', 'rva-snow-removal' ); ?></a></li>
                            <li><a href="<?php echo esc_url( home_url( '/service-areas/' ) ); ?>"><?php esc_html_e( 'Service Areas', 'rva-snow-removal' ); ?></a></li>
                            <li><a href="<?php echo esc_url( home_url( '/testimonials/' ) ); ?>"><?php esc_html_e( 'Testimonials', 'rva-snow-removal' ); ?></a></li>
                        </ul>
                        <?php
                    }
                    ?>
                </div>

                <!-- Contact Info -->
                <div class="footer-column">
                    <h4><?php esc_html_e( 'Contact Us', 'rva-snow-removal' ); ?></h4>
                    <ul class="footer-contact">
                        <li>
                            <i class="fas fa-map-marker-alt"></i>
                            <span>
                                <?php echo esc_html( $contact['address'] ); ?><br>
                                <?php echo esc_html( $contact['areas'] ); ?>
                            </span>
                        </li>
                        <li>
                            <i class="fas fa-phone"></i>
                            <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>">
                                <?php echo esc_html( $contact['phone'] ); ?>
                            </a>
                        </li>
                        <li>
                            <i class="fas fa-envelope"></i>
                            <a href="mailto:<?php echo esc_attr( $contact['email'] ); ?>">
                                <?php echo esc_html( $contact['email'] ); ?>
                            </a>
                        </li>
                        <li>
                            <i class="fas fa-clock"></i>
                            <span>
                                <strong><?php echo esc_html( $contact['hours_emergency'] ); ?></strong><br>
                                Office: <?php echo esc_html( $contact['hours_office'] ); ?>
                            </span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>

    <!-- Bottom Bar -->
    <div class="footer-bottom">
        <div class="container">
            <p>&copy; <?php echo esc_html( date( 'Y' ) ); ?> <?php bloginfo( 'name' ); ?>. All rights reserved.</p>
            <div class="footer-legal">
                <a href="<?php echo esc_url( home_url( '/privacy/' ) ); ?>">
                    <?php esc_html_e( 'Privacy Policy', 'rva-snow-removal' ); ?>
                </a>
                <a href="<?php echo esc_url( home_url( '/terms/' ) ); ?>">
                    <?php esc_html_e( 'Terms of Service', 'rva-snow-removal' ); ?>
                </a>
            </div>
        </div>
    </div>
</footer>

<?php wp_footer(); ?>

</body>
</html>
