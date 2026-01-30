<?php
/**
 * Template Name: Service Areas Page
 *
 * @package RVA_Snow_Removal
 */

get_header();
$contact = rva_snow_get_contact_info();

// Service areas with detailed info
$service_areas = array(
    array(
        'name'         => 'City of Richmond',
        'slug'         => 'richmond',
        'color'        => '#0ea5e9',
        'icon'         => 'fa-city',
        'areas'        => array( 'Downtown', 'Fan District', 'Museum District', 'Church Hill', 'Northside', 'Southside', 'Scott\'s Addition' ),
        'response'     => '20-30 min',
        'description'  => 'Full coverage of Richmond City including all downtown commercial properties and residential neighborhoods.',
    ),
    array(
        'name'         => 'Henrico County',
        'slug'         => 'henrico',
        'color'        => '#22c55e',
        'icon'         => 'fa-tree',
        'areas'        => array( 'Short Pump', 'West End', 'Glen Allen', 'Lakeside', 'East End', 'Sandston', 'Innsbrook' ),
        'response'     => '30-45 min',
        'description'  => 'Complete Henrico coverage including major retail corridors and business parks.',
    ),
    array(
        'name'         => 'Chesterfield County',
        'slug'         => 'chesterfield',
        'color'        => '#f59e0b',
        'icon'         => 'fa-home',
        'areas'        => array( 'Midlothian', 'Bon Air', 'Chester', 'Brandermill', 'Woodlake', 'Moseley', 'Colonial Heights' ),
        'response'     => '30-45 min',
        'description'  => 'Serving all of Chesterfield from Midlothian to Chester and everywhere in between.',
    ),
    array(
        'name'         => 'Hanover County',
        'slug'         => 'hanover',
        'color'        => '#8b5cf6',
        'icon'         => 'fa-warehouse',
        'areas'        => array( 'Mechanicsville', 'Ashland', 'Atlee', 'Beaverdam', 'Montpelier', 'Cold Harbor' ),
        'response'     => '35-50 min',
        'description'  => 'Full Hanover County service including industrial parks and residential communities.',
    ),
);
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <div class="page-hero-content">
            <div class="badge">
                <i class="fas fa-map-marked-alt"></i>
                <span><?php esc_html_e( 'SERVICE AREAS', 'rva-snow-removal' ); ?></span>
            </div>
            <h1><?php esc_html_e( 'Where We Plow & De-Ice', 'rva-snow-removal' ); ?></h1>
            <p><?php esc_html_e( 'RVA Snow Removal provides 24/7 emergency snow plowing, de-icing, and sidewalk clearing across Greater Richmond, Virginia. Hover over the map to explore our service areas.', 'rva-snow-removal' ); ?></p>
        </div>
    </div>
</section>

<!-- Interactive Map Section -->
<section class="content-section bg-white">
    <div class="container">
        <div class="text-center mb-12">
            <h2 class="text-3xl font-bold text-slate-900 mb-4">
                <?php esc_html_e( 'Interactive Service Area Map', 'rva-snow-removal' ); ?>
            </h2>
            <p class="text-slate-600 max-w-2xl mx-auto">
                <?php esc_html_e( 'Click on any area to see details, or hover to highlight coverage zones. We provide fast response times across all highlighted regions.', 'rva-snow-removal' ); ?>
            </p>
        </div>

        <!-- Map Container -->
        <div class="map-wrapper">
            <div id="service-areas-map" class="service-areas-map"></div>
        </div>
    </div>
</section>

<!-- Service Area Cards -->
<section class="content-section bg-gray">
    <div class="container">
        <h2 class="text-3xl font-bold text-slate-900 mb-8 text-center">
            <?php esc_html_e( 'Coverage Details', 'rva-snow-removal' ); ?>
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <?php foreach ( $service_areas as $area ) : ?>
                <div class="service-area-card" data-area="<?php echo esc_attr( $area['name'] ); ?>">
                    <div class="area-card-header" style="border-left-color: <?php echo esc_attr( $area['color'] ); ?>;">
                        <div class="area-icon" style="background-color: <?php echo esc_attr( $area['color'] ); ?>20; color: <?php echo esc_attr( $area['color'] ); ?>;">
                            <i class="fas <?php echo esc_attr( $area['icon'] ); ?>"></i>
                        </div>
                        <div>
                            <h3 class="area-name"><?php echo esc_html( $area['name'] ); ?></h3>
                            <span class="area-response">
                                <i class="fas fa-clock"></i>
                                <?php echo esc_html( $area['response'] ); ?> <?php esc_html_e( 'response', 'rva-snow-removal' ); ?>
                            </span>
                        </div>
                    </div>
                    <p class="area-description"><?php echo esc_html( $area['description'] ); ?></p>
                    <div class="area-locations">
                        <?php foreach ( $area['areas'] as $location ) : ?>
                            <span class="location-tag">
                                <i class="fas fa-check"></i>
                                <?php echo esc_html( $location ); ?>
                            </span>
                        <?php endforeach; ?>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>

        <!-- Additional Areas Note -->
        <div class="mt-12 p-6 bg-sky-50 rounded-xl max-w-3xl mx-auto text-center">
            <i class="fas fa-question-circle text-3xl text-sky-600 mb-3"></i>
            <h3 class="font-bold text-slate-900 mb-2">
                <?php esc_html_e( 'Don\'t see your area listed?', 'rva-snow-removal' ); ?>
            </h3>
            <p class="text-slate-600 mb-4">
                <?php esc_html_e( 'We may still be able to service your location. Properties slightly outside our core service areas are considered on a case-by-case basis.', 'rva-snow-removal' ); ?>
            </p>
            <a href="<?php echo esc_url( home_url( '/contact/' ) ); ?>" class="btn btn-primary">
                <i class="fas fa-phone mr-2"></i>
                <?php esc_html_e( 'Contact Us to Check', 'rva-snow-removal' ); ?>
            </a>
        </div>
    </div>
</section>

<!-- Response Times -->
<section class="content-section bg-white">
    <div class="container">
        <h2 class="text-3xl font-bold text-slate-900 mb-8 text-center">
            <?php esc_html_e( 'Our Response Commitment', 'rva-snow-removal' ); ?>
        </h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div class="text-center p-6 bg-slate-50 rounded-xl">
                <div class="text-5xl font-bold text-red-600 mb-2">24/7</div>
                <div class="text-sm text-slate-500 uppercase tracking-wide mb-1"><?php esc_html_e( 'Availability', 'rva-snow-removal' ); ?></div>
                <div class="text-slate-700"><?php esc_html_e( 'During all snow events', 'rva-snow-removal' ); ?></div>
            </div>
            <div class="text-center p-6 bg-slate-50 rounded-xl">
                <div class="text-5xl font-bold text-sky-600 mb-2">30</div>
                <div class="text-sm text-slate-500 uppercase tracking-wide mb-1"><?php esc_html_e( 'Minutes', 'rva-snow-removal' ); ?></div>
                <div class="text-slate-700"><?php esc_html_e( 'Average core area response', 'rva-snow-removal' ); ?></div>
            </div>
            <div class="text-center p-6 bg-slate-50 rounded-xl">
                <div class="text-5xl font-bold text-green-600 mb-2">50+</div>
                <div class="text-sm text-slate-500 uppercase tracking-wide mb-1"><?php esc_html_e( 'Mile', 'rva-snow-removal' ); ?></div>
                <div class="text-slate-700"><?php esc_html_e( 'Service radius from RVA', 'rva-snow-removal' ); ?></div>
            </div>
        </div>
    </div>
</section>

<!-- Emergency CTA -->
<section class="emergency-cta-section">
    <div class="container">
        <div class="emergency-cta">
            <h3><?php esc_html_e( 'Need Snow Removal in Your Area?', 'rva-snow-removal' ); ?></h3>
            <p><?php esc_html_e( 'Contact us today for a free quote or call for immediate emergency service during snow events.', 'rva-snow-removal' ); ?></p>
            <div class="cta-buttons">
                <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>" class="btn btn-white emergency-pulse">
                    <i class="fas fa-phone"></i>
                    <?php printf( esc_html__( 'Call %s', 'rva-snow-removal' ), esc_html( $contact['phone'] ) ); ?>
                </a>
                <a href="<?php echo esc_url( home_url( '/quote/' ) ); ?>" class="btn btn-outline">
                    <i class="fas fa-file-alt"></i>
                    <?php esc_html_e( 'Get a Free Quote', 'rva-snow-removal' ); ?>
                </a>
            </div>
        </div>
    </div>
</section>

<?php
get_footer();
