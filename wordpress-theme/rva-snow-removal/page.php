<?php
/**
 * Generic Page Template
 *
 * @package RVA_Snow_Removal
 */

get_header();
?>

<?php while ( have_posts() ) : the_post(); ?>

<!-- Page Hero -->
<section class="page-hero">
    <div class="container">
        <div class="page-hero-content">
            <div class="badge">
                <i class="fas fa-snowflake"></i>
                <span><?php echo esc_html( strtoupper( get_the_title() ) ); ?></span>
            </div>
            <h1><?php the_title(); ?></h1>
            <?php if ( has_excerpt() ) : ?>
                <p><?php echo esc_html( get_the_excerpt() ); ?></p>
            <?php endif; ?>
        </div>
    </div>
</section>

<!-- Page Content -->
<section class="content-section">
    <div class="container">
        <?php rva_snow_breadcrumbs(); ?>

        <div class="max-w-4xl mx-auto">
            <div class="prose">
                <?php the_content(); ?>
            </div>
        </div>
    </div>
</section>

<?php endwhile; ?>

<?php
get_footer();
