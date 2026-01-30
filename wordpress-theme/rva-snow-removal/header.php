<?php
/**
 * Header Template
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$contact = rva_snow_get_contact_info();
?>
<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="profile" href="https://gmpg.org/xfn/11">
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="site-header">
    <!-- Emergency Banner -->
    <div class="emergency-banner">
        <div class="container">
            <i class="fas fa-snowflake animate-pulse"></i>
            <span>24/7 EMERGENCY SNOW REMOVAL - CALL JOHN NOW!</span>
            <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>" class="btn-call">
                <?php echo esc_html( $contact['phone'] ); ?>
            </a>
        </div>
    </div>

    <!-- Top Bar -->
    <div class="top-bar">
        <div class="container">
            <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>">
                <i class="fas fa-phone"></i>
                <span><?php echo esc_html( $contact['phone'] ); ?></span>
            </a>
            <a href="mailto:<?php echo esc_attr( $contact['email'] ); ?>">
                <i class="fas fa-envelope"></i>
                <span><?php echo esc_html( $contact['email'] ); ?></span>
            </a>
        </div>
    </div>

    <!-- Main Navigation -->
    <nav class="container">
        <div class="main-nav">
            <!-- Logo -->
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="site-logo">
                <?php if ( has_custom_logo() ) : ?>
                    <?php the_custom_logo(); ?>
                <?php else : ?>
                    <i class="fas fa-snowflake"></i>
                    <div class="site-logo-text">
                        <?php bloginfo( 'name' ); ?>
                        <span class="site-logo-tagline">24/7 Emergency Services</span>
                    </div>
                <?php endif; ?>
            </a>

            <!-- Desktop Navigation -->
            <div class="nav-menu">
                <?php
                if ( has_nav_menu( 'primary' ) ) {
                    wp_nav_menu( array(
                        'theme_location' => 'primary',
                        'container'      => false,
                        'menu_class'     => '',
                        'items_wrap'     => '%3$s',
                        'walker'         => new RVA_Snow_Nav_Walker(),
                    ) );
                } else {
                    rva_snow_fallback_menu();
                }
                ?>
                <a href="<?php echo esc_url( home_url( '/quote/' ) ); ?>" class="nav-cta emergency-pulse">
                    Get Emergency Quote
                </a>
            </div>

            <!-- Mobile Menu Toggle -->
            <button class="mobile-menu-toggle" aria-label="<?php esc_attr_e( 'Toggle menu', 'rva-snow-removal' ); ?>" aria-expanded="false">
                <i class="fas fa-bars fa-lg"></i>
            </button>
        </div>

        <!-- Mobile Navigation -->
        <div class="mobile-nav">
            <?php
            if ( has_nav_menu( 'primary' ) ) {
                wp_nav_menu( array(
                    'theme_location' => 'primary',
                    'container'      => false,
                    'menu_class'     => '',
                    'items_wrap'     => '%3$s',
                    'walker'         => new RVA_Snow_Nav_Walker(),
                ) );
            } else {
                rva_snow_fallback_menu();
            }
            ?>
            <a href="<?php echo esc_url( home_url( '/quote/' ) ); ?>" class="nav-cta">
                Get Emergency Quote
            </a>
        </div>
    </nav>
</header>

<main id="main" class="site-main">
