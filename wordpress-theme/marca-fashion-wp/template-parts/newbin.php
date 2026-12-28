<?php
/**
 * Nieuw binnen carousel.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$mf_products = isset( $GLOBALS['mf_new'] ) ? $GLOBALS['mf_new'] : mf_get_products( array( 'limit' => 12, 'orderby' => 'date', 'order' => 'DESC' ) );
$mf_shop     = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' );

if ( empty( $mf_products ) ) {
	return;
}
?>
<section class="sec-tight">
	<div class="wrap">
		<div class="sec-head left rv">
			<div>
				<p class="eyebrow">Vers</p>
				<h2>Nieuw <span class="ital gold">binnen</span></h2>
			</div>
			<a class="link-arrow" href="<?php echo esc_url( $mf_shop ); ?>">Bekijk alles <?php echo mf_icon( 'arrow', 15 ); ?></a>
		</div>
	</div>
	<div class="wrap-wide rv">
		<div class="carousel" data-mf-carousel>
			<button class="car-arrow left" type="button" aria-label="Vorige" data-mf-car-prev><?php echo mf_icon( 'arrow', 18 ); ?></button>
			<div class="car-track" data-mf-car-track>
				<?php
				foreach ( $mf_products as $p ) {
					echo '<div class="car-item">';
					mf_product_card( $p, false );
					echo '</div>';
				}
				?>
			</div>
			<button class="car-arrow right" type="button" aria-label="Volgende" data-mf-car-next><?php echo mf_icon( 'arrow', 18 ); ?></button>
		</div>
	</div>
</section>
