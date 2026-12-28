<?php
/**
 * Editorial split (Over Marca).
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$mf_shop = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' );
?>
<section class="sec" style="background:var(--cream)">
	<div class="wrap">
		<div class="editorial">
			<div class="edi-img rv"><img src="<?php echo esc_url( MF_URI . '/assets/over/over.webp' ); ?>" alt="Marca Fashion editorial" loading="lazy"></div>
			<div class="edi-text rv d2">
				<p class="eyebrow">Over Marca</p>
				<h2>De meest exclusieve kleding.</h2>
				<p>Van statement sneakers tot tijdloze outerwear, je vindt het in onze collectie.</p>
				<a class="link-arrow" href="<?php echo esc_url( $mf_shop ); ?>">Ontdek de collectie <?php echo mf_icon( 'arrow', 16 ); ?></a>
			</div>
		</div>
	</div>
</section>
