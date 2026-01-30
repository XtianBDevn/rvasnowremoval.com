<?php
/**
 * Front Page Template (Homepage)
 *
 * @package RVA_Snow_Removal
 */

get_header();

// Hero Section
get_template_part( 'template-parts/hero' );

// Services Overview
get_template_part( 'template-parts/services-grid' );

get_footer();
