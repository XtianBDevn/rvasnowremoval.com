<?php
/**
 * The main template file (fallback)
 *
 * @package RVA_Snow_Removal
 */

get_header();
?>

<div class="container py-20">
    <?php if ( have_posts() ) : ?>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <?php while ( have_posts() ) : the_post(); ?>

                <article id="post-<?php the_ID(); ?>" <?php post_class( 'bg-white rounded-xl shadow-md overflow-hidden' ); ?>>
                    <?php if ( has_post_thumbnail() ) : ?>
                        <a href="<?php the_permalink(); ?>" class="block">
                            <?php the_post_thumbnail( 'service-card', array( 'class' => 'w-full h-auto' ) ); ?>
                        </a>
                    <?php endif; ?>

                    <div class="p-6">
                        <h2 class="text-xl font-bold text-slate-900 mb-2">
                            <a href="<?php the_permalink(); ?>" class="hover:text-sky-600 transition-colors">
                                <?php the_title(); ?>
                            </a>
                        </h2>

                        <div class="text-slate-600 mb-4">
                            <?php the_excerpt(); ?>
                        </div>

                        <a href="<?php the_permalink(); ?>" class="inline-flex items-center text-sky-600 font-semibold hover:translate-x-1 transition-transform">
                            <?php esc_html_e( 'Read More', 'rva-snow-removal' ); ?>
                            <i class="fas fa-arrow-right ml-2"></i>
                        </a>
                    </div>
                </article>

            <?php endwhile; ?>
        </div>

        <?php
        // Pagination
        the_posts_pagination( array(
            'mid_size'  => 2,
            'prev_text' => '<i class="fas fa-chevron-left"></i> ' . __( 'Previous', 'rva-snow-removal' ),
            'next_text' => __( 'Next', 'rva-snow-removal' ) . ' <i class="fas fa-chevron-right"></i>',
        ) );
        ?>

    <?php else : ?>

        <div class="text-center py-12">
            <h2 class="text-2xl font-bold text-slate-900 mb-4">
                <?php esc_html_e( 'No posts found', 'rva-snow-removal' ); ?>
            </h2>
            <p class="text-slate-600">
                <?php esc_html_e( 'It looks like nothing was found at this location.', 'rva-snow-removal' ); ?>
            </p>
        </div>

    <?php endif; ?>
</div>

<?php
get_footer();
