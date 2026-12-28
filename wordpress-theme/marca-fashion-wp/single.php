<?php
/**
 * Single blog post.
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
		<div class="mf-post-meta"><?php echo esc_html( get_the_date() ); ?></div>
		<?php if ( has_post_thumbnail() ) : ?><div class="edi-img" style="margin:18px 0"><?php the_post_thumbnail( 'large' ); ?></div><?php endif; ?>
		<div class="mf-rich"><?php the_content(); ?></div>
	</main>
	<?php
endwhile;
get_footer();
