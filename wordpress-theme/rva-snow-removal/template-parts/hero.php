<?php
/**
 * Hero Section Template
 *
 * @package RVA_Snow_Removal
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

$contact = rva_snow_get_contact_info();
$trust_indicators = rva_snow_get_trust_indicators();
?>

<section class="hero">
    <!-- Background -->
    <div class="hero-bg"></div>

    <!-- Winter texture overlay -->
    <div class="hero-overlay"></div>

    <!-- Animated Snowflakes -->
    <div class="snowflakes-container"></div>

    <!-- Content -->
    <div class="container py-20 relative z-10">
        <div class="hero-content">
            <!-- Emergency badge -->
            <div class="hero-badge emergency-pulse animate-fade-in">
                <i class="fas fa-clock"></i>
                <span>24/7 Emergency Response Available</span>
            </div>

            <!-- Main heading -->
            <h1 class="animate-fade-in-delay-1">
                Richmond's Premier
                <span>Snow & Ice Removal</span>
            </h1>

            <!-- Subheading -->
            <p class="hero-description animate-fade-in-delay-2">
                Fast, reliable emergency snow plowing, de-icing, and winter storm response
                for residential and commercial properties across the Greater Richmond area.
            </p>

            <!-- CTA buttons -->
            <div class="hero-ctas animate-fade-in-delay-3">
                <a href="<?php echo esc_url( home_url( '/quote/' ) ); ?>" class="btn btn-primary btn-icon-right emergency-pulse">
                    Get Emergency Quote
                    <i class="fas fa-arrow-right"></i>
                </a>
                <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>" class="btn btn-secondary">
                    <i class="fas fa-phone"></i>
                    <?php echo esc_html( $contact['phone'] ); ?>
                </a>
            </div>

            <!-- Trust indicators -->
            <div class="trust-indicators">
                <?php foreach ( $trust_indicators as $indicator ) : ?>
                    <div class="trust-item">
                        <div class="trust-value">
                            <?php if ( ! empty( $indicator['is_icon'] ) ) : ?>
                                <?php echo $indicator['value']; ?>
                            <?php else : ?>
                                <?php echo esc_html( $indicator['value'] ); ?>
                            <?php endif; ?>
                        </div>
                        <div class="trust-label"><?php echo esc_html( $indicator['label'] ); ?></div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div>

    <!-- Decorative wave -->
    <div class="hero-wave">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 0L60 10C120 20 240 40 360 46.7C480 53 600 47 720 43.3C840 40 960 40 1080 46.7C1200 53 1320 67 1380 73.3L1440 80V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0V0Z" fill="white"/>
        </svg>
    </div>
</section>
