<?php
/**
 * Hero: 3-slide carousel, slide 1 is a looping fashion film.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$mf_free  = (int) mf_opt( 'free_ship', 100 );
$mf_tp    = mf_opt( 'trustpilot', '4,8' );
$mf_cust  = mf_opt( 'customers', '1.000+' );
$mf_shop  = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' );

$mf_slides = array(
	array(
		'video'   => MF_URI . '/assets/hero/hero.mp4',
		'poster'  => MF_URI . '/assets/hero/poster.webp',
		'eyebrow' => mf_opt( 'hero_eyebrow', 'Nieuwe collectie · Winter 2026' ),
		'words'   => array( 'Luxury', 'never', 'goes' ),
		'under'   => 'out of fashion',
		'sub'     => mf_opt( 'hero_sub', 'Ontdek de nieuwste premium collectie, met gratis verzending vanaf € 100.' ),
		'btns'    => array(
			array( 'Shop truien', mf_cat_link( 'truien-hoodies' ) ),
			array( 'Shop jassen', mf_cat_link( 'jassen' ) ),
		),
	),
	array(
		'img'     => MF_URI . '/assets/hero/slide2.webp',
		'eyebrow' => 'Sneakers & iconen',
		'words'   => array( 'Ontdek', 'de beste' ),
		'under'   => 'sneakers',
		'sub'     => 'De nieuwste drops uit de topcollecties, direct uit voorraad leverbaar.',
		'btns'    => array(
			array( 'Shop sneakers', mf_cat_link( 'sneakers' ) ),
			array( 'Bekijk alles', $mf_shop ),
		),
	),
	array(
		'img'     => MF_URI . '/assets/hero/slide3.webp',
		'eyebrow' => 'Topmerken',
		'words'   => array( 'Bekijk de' ),
		'under'   => 'bestsellers',
		'sub'     => 'Waar iedereen mee wegloopt, van Dior tot Louis Vuitton.',
		'btns'    => array(
			array( 'Shop bestsellers', $mf_shop ),
			array( 'Bekijk alles', $mf_shop ),
		),
	),
);
$mf_total = count( $mf_slides );
?>
<section class="hero mf-hero" data-mf-hero aria-roledescription="carousel">
	<div class="hero-slides">
		<?php foreach ( $mf_slides as $k => $s ) : ?>
			<div class="hslide<?php echo 0 === $k ? ' is-active' : ''; ?>" data-i="<?php echo (int) $k; ?>">
				<?php if ( ! empty( $s['video'] ) ) : ?>
					<video class="hero-video" src="<?php echo esc_url( $s['video'] ); ?>" poster="<?php echo esc_url( $s['poster'] ); ?>" autoplay muted loop playsinline preload="auto"></video>
				<?php else : ?>
					<img src="<?php echo esc_url( $s['img'] ); ?>" alt="" loading="<?php echo 0 === $k ? 'eager' : 'lazy'; ?>">
				<?php endif; ?>
			</div>
		<?php endforeach; ?>
		<div class="hero-veil"></div>
		<div class="hero-grain"></div>
	</div>

	<div class="wrap hero-inner">
		<?php foreach ( $mf_slides as $k => $s ) : ?>
			<div class="hero-text<?php echo 0 === $k ? ' is-active' : ''; ?>" data-i="<?php echo (int) $k; ?>">
				<div class="hero-rev">
					<?php echo mf_stars( 5, 17 ); ?> <span><b><?php echo esc_html( $mf_cust ); ?></b> tevreden klanten</span>
				</div>
				<p class="eyebrow"><?php echo esc_html( $s['eyebrow'] ); ?></p>
				<h1>
					<span class="hero-h1-lines">
						<?php foreach ( $s['words'] as $w ) : ?>
							<span class="hl-mask"><span class="hl-word"><?php echo esc_html( $w ); ?> </span></span>
						<?php endforeach; ?>
						<span class="hl-mask"><span class="hl-word hl-gold"><?php echo esc_html( $s['under'] ); ?></span></span>
					</span>
				</h1>
				<p class="hero-sub"><?php echo esc_html( $s['sub'] ); ?></p>
				<div class="hero-cta">
					<a class="btn btn-gold" href="<?php echo esc_url( $s['btns'][0][1] ); ?>"><?php echo esc_html( $s['btns'][0][0] ); ?></a>
					<a class="btn btn-outlight" href="<?php echo esc_url( $s['btns'][1][1] ); ?>"><?php echo esc_html( $s['btns'][1][0] ); ?></a>
				</div>
				<div class="hero-usps">
					<span class="husp"><?php echo mf_icon( 'truck', 17 ); ?> Gratis verzending vanaf &euro; <?php echo esc_html( $mf_free ); ?></span>
					<span class="husp"><svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.9 6.3 6.8.7-5 4.6 1.4 6.7L12 17.8 5.9 20.9l1.4-6.7-5-4.6 6.8-.7z"/></svg> Trustpilot <b><?php echo esc_html( $mf_tp ); ?></b>/5</span>
				</div>
			</div>
		<?php endforeach; ?>
	</div>

	<div class="wrap hero-bar">
		<div class="hero-count">
			<span class="hc-num" data-mf-hero-num>01</span>
			<span class="hc-track"><span class="hc-fill" data-mf-hero-fill></span></span>
			<span class="hc-tot">0<?php echo (int) $mf_total; ?></span>
		</div>
		<div class="hero-arrows">
			<button class="hero-arrow" type="button" aria-label="Vorige" data-mf-hero-prev><?php echo mf_icon( 'arrow', 18 ); ?></button>
			<button class="hero-arrow" type="button" aria-label="Volgende" data-mf-hero-next><?php echo mf_icon( 'arrow', 18 ); ?></button>
		</div>
	</div>
</section>
