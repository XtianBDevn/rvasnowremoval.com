<?php
/**
 * Template Name: Portfolio Page
 *
 * @package RVA_Snow_Removal
 */

get_header();
$contact = rva_snow_get_contact_info();

// Default portfolio items
$portfolio_items = array(
    array(
        'title'    => 'Commercial Parking Lot',
        'location' => 'Short Pump, VA',
        'type'     => 'Commercial',
    ),
    array(
        'title'    => 'Residential Driveway',
        'location' => 'Henrico, VA',
        'type'     => 'Residential',
    ),
    array(
        'title'    => 'Shopping Center',
        'location' => 'Midlothian, VA',
        'type'     => 'Commercial',
    ),
    array(
        'title'    => 'HOA Community',
        'location' => 'Glen Allen, VA',
        'type'     => 'HOA',
    ),
    array(
        'title'    => 'Office Park',
        'location' => 'Chesterfield, VA',
        'type'     => 'Commercial',
    ),
    array(
        'title'    => 'Medical Center',
        'location' => 'Richmond, VA',
        'type'     => 'Commercial',
    ),
);
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <div class="page-hero-content">
            <div class="badge">
                <i class="fas fa-snowflake"></i>
                <span><?php esc_html_e( 'OUR WORK', 'rva-snow-removal' ); ?></span>
            </div>
            <h1><?php esc_html_e( 'Snow Removal Portfolio', 'rva-snow-removal' ); ?></h1>
            <p><?php esc_html_e( 'See examples of our work across Greater Richmond properties.', 'rva-snow-removal' ); ?></p>
        </div>
    </div>
</section>

<!-- Portfolio Grid -->
<section class="content-section bg-gray">
    <div class="container">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <?php foreach ( $portfolio_items as $index => $item ) : ?>
                <div class="bg-white rounded-xl shadow-md overflow-hidden group">
                    <!-- Image Placeholder -->
                    <div class="bg-slate-200 h-64 flex items-center justify-center">
                        <div class="text-center">
                            <i class="fas fa-snowplow text-4xl text-slate-400 mb-2"></i>
                            <p class="text-slate-500 text-sm"><?php esc_html_e( 'Before / After', 'rva-snow-removal' ); ?></p>
                        </div>
                    </div>

                    <div class="p-6">
                        <span class="inline-block bg-sky-100 text-sky-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                            <?php echo esc_html( $item['type'] ); ?>
                        </span>
                        <h3 class="text-xl font-bold text-slate-900 mb-1">
                            <?php echo esc_html( $item['title'] ); ?>
                        </h3>
                        <p class="text-slate-500 text-sm">
                            <i class="fas fa-map-marker-alt mr-1"></i>
                            <?php echo esc_html( $item['location'] ); ?>
                        </p>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>

        <!-- CTA -->
        <div class="emergency-cta mt-16">
            <h3><?php esc_html_e( 'Ready to See Results Like These?', 'rva-snow-removal' ); ?></h3>
            <p><?php esc_html_e( 'Get a free quote for your property today.', 'rva-snow-removal' ); ?></p>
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
