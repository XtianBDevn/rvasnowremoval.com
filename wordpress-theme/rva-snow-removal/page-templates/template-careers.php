<?php
/**
 * Template Name: Careers Page
 *
 * @package RVA_Snow_Removal
 */

get_header();
$contact = rva_snow_get_contact_info();

$benefits = array(
    'Competitive hourly pay',
    'Overtime opportunities during storms',
    'Flexible scheduling',
    'Equipment provided',
    'Training included',
    'Seasonal and year-round positions',
);

$positions = array(
    array(
        'title'       => 'Plow Truck Driver',
        'type'        => 'Seasonal',
        'description' => 'Operate commercial plow trucks to clear parking lots and roads during snow events.',
    ),
    array(
        'title'       => 'Sidewalk Crew Member',
        'type'        => 'Seasonal',
        'description' => 'Clear sidewalks, walkways, and building entries using snow blowers and hand tools.',
    ),
    array(
        'title'       => 'De-Icing Specialist',
        'type'        => 'Seasonal',
        'description' => 'Apply salt, treated products, and liquid de-icers to keep surfaces safe.',
    ),
);
?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <div class="page-hero-content">
            <div class="badge">
                <i class="fas fa-snowflake"></i>
                <span><?php esc_html_e( 'CAREERS', 'rva-snow-removal' ); ?></span>
            </div>
            <h1><?php esc_html_e( 'Join Our Snow Removal Crew', 'rva-snow-removal' ); ?></h1>
            <p><?php esc_html_e( 'Looking for winter work? Join the RVA Snow Removal team and help keep Richmond safe during winter storms.', 'rva-snow-removal' ); ?></p>
        </div>
    </div>
</section>

<!-- Careers Content -->
<section class="content-section">
    <div class="container">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            <!-- Why Join Us -->
            <div>
                <h2 class="text-2xl font-bold text-slate-900 mb-6">
                    <?php esc_html_e( 'Why Join RVA Snow Removal?', 'rva-snow-removal' ); ?>
                </h2>
                <p class="text-slate-600 mb-6">
                    <?php esc_html_e( 'We\'re always looking for reliable, hardworking individuals to join our winter crew. Whether you\'re looking for seasonal income or enjoy working outdoors during storms, we have opportunities for you.', 'rva-snow-removal' ); ?>
                </p>

                <h3 class="font-bold text-slate-900 mb-4"><?php esc_html_e( 'Benefits', 'rva-snow-removal' ); ?></h3>
                <div class="feature-list">
                    <?php foreach ( $benefits as $benefit ) : ?>
                        <div class="feature-item check">
                            <i class="fas fa-check-circle"></i>
                            <span class="text-slate-700"><?php echo esc_html( $benefit ); ?></span>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>

            <!-- Requirements -->
            <div>
                <h2 class="text-2xl font-bold text-slate-900 mb-6">
                    <?php esc_html_e( 'Requirements', 'rva-snow-removal' ); ?>
                </h2>

                <div class="space-y-4">
                    <div class="flex items-start gap-3">
                        <i class="fas fa-id-card mt-1 text-sky-500"></i>
                        <div>
                            <h4 class="font-semibold text-slate-900"><?php esc_html_e( 'Valid Driver\'s License', 'rva-snow-removal' ); ?></h4>
                            <p class="text-slate-600 text-sm"><?php esc_html_e( 'Clean driving record required for driver positions', 'rva-snow-removal' ); ?></p>
                        </div>
                    </div>
                    <div class="flex items-start gap-3">
                        <i class="fas fa-clock mt-1 text-sky-500"></i>
                        <div>
                            <h4 class="font-semibold text-slate-900"><?php esc_html_e( 'Flexible Availability', 'rva-snow-removal' ); ?></h4>
                            <p class="text-slate-600 text-sm"><?php esc_html_e( 'Available to work during snow events (often overnight)', 'rva-snow-removal' ); ?></p>
                        </div>
                    </div>
                    <div class="flex items-start gap-3">
                        <i class="fas fa-dumbbell mt-1 text-sky-500"></i>
                        <div>
                            <h4 class="font-semibold text-slate-900"><?php esc_html_e( 'Physical Fitness', 'rva-snow-removal' ); ?></h4>
                            <p class="text-slate-600 text-sm"><?php esc_html_e( 'Ability to work in cold conditions and lift 50+ lbs', 'rva-snow-removal' ); ?></p>
                        </div>
                    </div>
                    <div class="flex items-start gap-3">
                        <i class="fas fa-mobile-alt mt-1 text-sky-500"></i>
                        <div>
                            <h4 class="font-semibold text-slate-900"><?php esc_html_e( 'Reliable Communication', 'rva-snow-removal' ); ?></h4>
                            <p class="text-slate-600 text-sm"><?php esc_html_e( 'Smartphone for dispatch coordination', 'rva-snow-removal' ); ?></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Open Positions -->
        <div class="mb-16">
            <h2 class="text-2xl font-bold text-slate-900 mb-8 text-center">
                <?php esc_html_e( 'Open Positions', 'rva-snow-removal' ); ?>
            </h2>

            <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
                <?php foreach ( $positions as $position ) : ?>
                    <div class="bg-white rounded-xl shadow-md p-6">
                        <span class="inline-block bg-sky-100 text-sky-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                            <?php echo esc_html( $position['type'] ); ?>
                        </span>
                        <h3 class="text-xl font-bold text-slate-900 mb-2">
                            <?php echo esc_html( $position['title'] ); ?>
                        </h3>
                        <p class="text-slate-600 text-sm">
                            <?php echo esc_html( $position['description'] ); ?>
                        </p>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>

        <!-- Apply CTA -->
        <div class="bg-sky-50 rounded-xl p-8 text-center max-w-2xl mx-auto">
            <h2 class="text-2xl font-bold text-slate-900 mb-4">
                <?php esc_html_e( 'Ready to Apply?', 'rva-snow-removal' ); ?>
            </h2>
            <p class="text-slate-600 mb-6">
                <?php esc_html_e( 'Contact us with your information and availability. We\'ll be in touch before the winter season begins.', 'rva-snow-removal' ); ?>
            </p>
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="mailto:<?php echo esc_attr( $contact['email'] ); ?>?subject=Employment Inquiry" class="btn btn-primary">
                    <i class="fas fa-envelope"></i>
                    <?php esc_html_e( 'Email Us', 'rva-snow-removal' ); ?>
                </a>
                <a href="tel:<?php echo esc_attr( $contact['phone_link'] ); ?>" class="btn btn-secondary">
                    <i class="fas fa-phone"></i>
                    <?php esc_html_e( 'Call Us', 'rva-snow-removal' ); ?>
                </a>
            </div>
        </div>
    </div>
</section>

<?php
get_footer();
