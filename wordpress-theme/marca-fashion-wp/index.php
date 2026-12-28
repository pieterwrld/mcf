<?php
/**
 * Generic fallback template (blog / archives).
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>
<main class="mf-main wrap sec">
	<?php if ( have_posts() ) : ?>
		<div class="sec-head rv"><h2><?php echo esc_html( get_the_archive_title() ? wp_strip_all_tags( get_the_archive_title() ) : 'Blog' ); ?></h2></div>
		<div class="mf-posts">
			<?php
			while ( have_posts() ) :
				the_post();
				?>
				<article <?php post_class( 'mf-post' ); ?>>
					<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
					<div class="mf-post-meta"><?php echo esc_html( get_the_date() ); ?></div>
					<div class="mf-post-ex"><?php the_excerpt(); ?></div>
				</article>
				<?php
			endwhile;
			the_posts_pagination();
			?>
		</div>
	<?php else : ?>
		<div class="empty">Geen berichten gevonden.</div>
	<?php endif; ?>
</main>
<?php
get_footer();
