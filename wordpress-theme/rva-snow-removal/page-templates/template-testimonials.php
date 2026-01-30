<?php
/**
 * Template Name: Testimonials Page
 *
 * @package RVA_Snow_Removal
 */

get_header();
$contact = rva_snow_get_contact_info();

// Default testimonials
$testimonials = array(
    array(
        'text'   => 'John and his team saved us during the big storm last winter. They had our parking lot cleared before our employees arrived. Excellent service!',
        'name'   => 'Sarah M.',
        'title'  => 'Property Manager, Henrico',
        'stars'  => 5,
    ),
    array(
        'text'   => 'As a senior citizen, I can\'t shovel my own driveway anymore. RVA Snow Removal gives me peace of mind every winter. Reliable and affordable.',
        'name'   => 'Robert T.',
        'title'  => 'Homeowner, Chesterfield',
        'stars'  => 5,
    ),
    array(
        'text'   => 'We switched to RVA Snow Removal after our previous company left us stranded. Night and day difference. They actually show up when they say they will.',
        'name'   => 'Jennifer K.',
        'title'  => 'HOA Board Member, Short Pump',
        'stars'  => 5,
    ),
    array(
        'text'   => 'The seasonal contract was the best decision we made. No more worrying about calling every time it snows. They just handle it.',
        'name'   => 'Michael D.',
        'title'  => 'Business Owner, Glen Allen',
        'stars'  => 5,
    ),
    array(
        'text'   => 'Professional, responsive, and reasonably priced. John is great to work with and his crews do quality work.',
        'name'   => 'Amanda L.',
        'title'  => 'Homeowner, Midlothian',
        'stars'  => 5,
    ),
    array(
        'text'   => 'Had an emergency at 3am and they were there within 45 minutes. You can\'t ask for better service than that.',
        'name'   => 'David H.',
        'title'  => 'Restaurant Owner, Richmond',
        'stars'  => 5,
    ),
);
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <div class="page-hero-content">
            <div class="badge">
                <i class="fas fa-snowflake"></i>
                <span><?php esc_html_e( 'TESTIMONIALS', 'rva-snow-removal' ); ?></span>
            </div>
            <h1><?php esc_html_e( 'What Our Customers Say', 'rva-snow-removal' ); ?></h1>
            <p><?php esc_html_e( 'Read reviews from property owners across Greater Richmond.', 'rva-snow-removal' ); ?></p>
        </div>
    </div>
</section>

<!-- Testimonials Grid -->
<section class="content-section bg-gray">
    <div class="container">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <?php foreach ( $testimonials as $testimonial ) : ?>
                <div class="testimonial-card">
                    <div class="testimonial-stars">
                        <?php for ( $i = 0; $i < $testimonial['stars']; $i++ ) : ?>
                            <i class="fas fa-star"></i>
                        <?php endfor; ?>
                    </div>
                    <p class="testimonial-text">"<?php echo esc_html( $testimonial['text'] ); ?>"</p>
                    <div class="testimonial-author"><?php echo esc_html( $testimonial['name'] ); ?></div>
                    <div class="testimonial-title"><?php echo esc_html( $testimonial['title'] ); ?></div>
                </div>
            <?php endforeach; ?>
        </div>

        <!-- CTA -->
        <div class="emergency-cta mt-16">
            <h3><?php esc_html_e( 'Ready to Experience the Difference?', 'rva-snow-removal' ); ?></h3>
            <p><?php esc_html_e( 'Join hundreds of satisfied customers across Greater Richmond.', 'rva-snow-removal' ); ?></p>
            <div class="cta-buttons">
                <a href="<?php echo esc_url( home_url( '/quote/' ) ); ?>" class="btn btn-white">
                    <?php esc_html_e( 'Get a Free Quote', 'rva-snow-removal' ); ?>
                </a>
                <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>" class="btn btn-outline">
                    <?php printf( esc_html__( 'Call %s', 'rva-snow-removal' ), esc_html( $contact['phone'] ) ); ?>
                </a>
            </div>
        </div>
    </div>
</section>

<?php
get_footer();
