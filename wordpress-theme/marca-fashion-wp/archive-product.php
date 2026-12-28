<?php
/**
 * Product archive (shop + category/collection pages).
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();

$mf_title = woocommerce_page_title( false );
$mf_desc  = '';
if ( is_product_category() || is_product_tag() ) {
	$term    = get_queried_object();
	$mf_desc = $term ? term_description( $term ) : '';
}
?>
<section class="coll">
	<div class="coll-hero" style="background:linear-gradient(120deg,var(--deep),var(--ink))">
		<div class="coll-hero-veil"></div>
		<div class="wrap coll-hero-inner">
			<nav class="crumbs" aria-label="Kruimelpad">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Home</a> <span>/</span> <?php echo esc_html( wp_strip_all_tags( $mf_title ) ); ?>
			</nav>
			<h1><?php echo esc_html( wp_strip_all_tags( $mf_title ) ); ?></h1>
			<?php if ( $mf_desc ) : ?><div class="coll-hero-sub"><?php echo wp_kses_post( $mf_desc ); ?></div><?php endif; ?>
		</div>
	</div>

	<div class="wrap coll-body">
		<div class="coll-bar">
			<div class="result-count"><?php woocommerce_result_count(); ?></div>
			<div class="coll-sort"><?php woocommerce_catalog_ordering(); ?></div>
		</div>

		<?php if ( woocommerce_product_loop() && have_posts() ) : ?>
			<div class="grid">
				<?php
				while ( have_posts() ) :
					the_post();
					$mf_p = wc_get_product( get_the_ID() );
					if ( $mf_p ) {
						echo '<div class="mf-cell">';
						mf_product_card( $mf_p );
						echo '</div>';
					}
				endwhile;
				?>
			</div>
			<div class="coll-pagination"><?php woocommerce_pagination(); ?></div>
		<?php else : ?>
			<div class="empty">Geen producten gevonden voor deze selectie.</div>
		<?php endif; ?>
	</div>
</section>
<?php
get_footer();
