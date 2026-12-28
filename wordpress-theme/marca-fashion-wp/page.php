<?php
/**
 * Page template.
 *
 * @package Marca_Fashion
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
while ( have_posts() ) :
	the_post();
	?>
	<main class="mf-main wrap sec mf-page">
		<div class="sec-head rv"><h2><?php the_title(); ?></h2></div>
		<div class="mf-rich"><?php the_content(); ?></div>
	</main>
	<?php
endwhile;
get_footer();
