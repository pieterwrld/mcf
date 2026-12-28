<?php
/**
 * Reviews carousel.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$mf_reviews = mf_reviews();
$mf_tp      = mf_opt( 'trustpilot', '4,8' );
$mf_cust    = mf_opt( 'customers', '1.000+' );
?>
<section class="sec">
	<div class="wrap">
		<div class="sec-head rv">
			<p class="eyebrow">Reviews</p>
			<h2>Wat onze <span class="ital gold">klanten</span> zeggen</h2>
			<p><?php echo mf_stars( 5, 16, 'green' ); ?> <b style="color:var(--ink)"><?php echo esc_html( $mf_tp ); ?></b> gemiddeld &middot; <?php echo esc_html( $mf_cust ); ?> tevreden klanten</p>
		</div>
		<div class="rv">
			<div class="carousel arrows-mobile" data-mf-carousel data-mf-dots>
				<button class="car-arrow left" type="button" aria-label="Vorige" data-mf-car-prev><?php echo mf_icon( 'arrow', 18 ); ?></button>
				<div class="car-track" data-mf-car-track>
					<?php foreach ( $mf_reviews as $r ) : ?>
						<div class="review">
							<?php echo mf_stars( 5, 16, 'green' ); ?>
							<p>&ldquo;<?php echo esc_html( $r['t'] ); ?>&rdquo;</p>
							<div class="review-by">
								<div><b><?php echo esc_html( $r['n'] ); ?></b> <span>&middot; <?php echo esc_html( $r['c'] ); ?></span></div>
								<span class="verified"><?php echo mf_icon( 'shield', 13 ); ?> Geverifieerd</span>
							</div>
						</div>
					<?php endforeach; ?>
				</div>
				<button class="car-arrow right" type="button" aria-label="Volgende" data-mf-car-next><?php echo mf_icon( 'arrow', 18 ); ?></button>
			</div>
		</div>
	</div>
</section>
