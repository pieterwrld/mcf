<?php
/**
 * Shop per merk (wordmark tile carousel).
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$mf_all    = isset( $GLOBALS['mf_pop'] ) ? $GLOBALS['mf_pop'] : mf_get_products( array( 'limit' => -1 ) );
$mf_brands = mf_brand_counts( $mf_all );
$mf_shop   = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' );

if ( empty( $mf_brands ) ) {
	return;
}
?>
<section class="sec-tight" id="brands" style="background:var(--cream);scroll-margin-top:var(--topH)">
	<div class="wrap">
		<div class="sec-head left rv">
			<div>
				<p class="eyebrow">Topmerken</p>
				<h2>Shop per <span class="ital gold">merk</span></h2>
			</div>
			<a class="link-arrow" href="<?php echo esc_url( $mf_shop ); ?>">Bekijk alles <?php echo mf_icon( 'arrow', 15 ); ?></a>
		</div>
	</div>
	<div class="wrap-wide rv">
		<div class="carousel" data-mf-carousel>
			<button class="car-arrow left" type="button" aria-label="Vorige" data-mf-car-prev><?php echo mf_icon( 'arrow', 18 ); ?></button>
			<div class="car-track" data-mf-car-track>
				<?php
				$i = 0;
				foreach ( $mf_brands as $brand => $count ) :
					if ( $i++ >= 16 ) {
						break;
					}
					$url = add_query_arg( 'mf_brand', rawurlencode( $brand ), $mf_shop );
					?>
					<a class="brand-logo-tile car-brand" href="<?php echo esc_url( $url ); ?>" aria-label="Shop <?php echo esc_attr( $brand ); ?>">
						<span class="blt-mark"><?php echo esc_html( $brand ); ?></span>
						<span class="blt-ct"><?php echo (int) $count; ?> <?php echo 1 === (int) $count ? 'item' : 'items'; ?></span>
					</a>
				<?php endforeach; ?>
			</div>
			<button class="car-arrow right" type="button" aria-label="Volgende" data-mf-car-next><?php echo mf_icon( 'arrow', 18 ); ?></button>
		</div>
	</div>
</section>
