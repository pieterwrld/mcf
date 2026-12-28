<?php
/**
 * Homepage.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();

// Shared product pools for the homepage sections.
$GLOBALS['mf_pop'] = mf_get_products( array( 'limit' => 24, 'orderby' => 'popularity' ) );
$GLOBALS['mf_new'] = mf_get_products( array( 'limit' => 12, 'orderby' => 'date', 'order' => 'DESC' ) );

get_template_part( 'template-parts/hero' );
get_template_part( 'template-parts/trust' );
get_template_part( 'template-parts/bestsellers' );
get_template_part( 'template-parts/shop' );
get_template_part( 'template-parts/categories' );
get_template_part( 'template-parts/why' );
get_template_part( 'template-parts/reviews' );
get_template_part( 'template-parts/brands' );
get_template_part( 'template-parts/newbin' );
get_template_part( 'template-parts/editorial' );
get_template_part( 'template-parts/newsletter' );

get_footer();
