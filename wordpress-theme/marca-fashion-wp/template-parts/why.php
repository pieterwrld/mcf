<?php
/**
 * Waarom Marca Fashion (editorial USP band).
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$mf_usps = array(
	array( 'ic' => 'truck', 't' => 'Gratis verzending', 's' => 'Vanaf € ' . (int) mf_opt( 'free_ship', 100 ) . ' in NL & BE' ),
	array( 'ic' => 'clock', 't' => 'Snelle levering', 's' => 'Besteld voor 17:00, morgen in huis' ),
	array( 'ic' => 'shield', 't' => 'Veilig betalen', 's' => 'iDEAL, Bancontact & meer' ),
	array( 'ic' => 'return', 't' => '14 dagen retour', 's' => 'Niet tevreden? Geld terug' ),
);
?>
<section class="why">
	<img class="why-bg" src="<?php echo esc_url( MF_URI . '/assets/why/why.webp' ); ?>" alt="" loading="lazy">
	<div class="why-veil"></div>
	<div class="wrap why-inner">
		<div class="sec-head rv">
			<p class="eyebrow light">Waarom Marca</p>
			<h2>Waarom <span class="ital gold">Marca Fashion</span></h2>
		</div>
		<div class="why-grid">
			<?php foreach ( $mf_usps as $i => $u ) : ?>
				<div class="why-item rv d<?php echo (int) ( $i + 1 ); ?>">
					<span class="why-ic"><?php echo mf_icon( $u['ic'], 26 ); ?></span>
					<div><b><?php echo esc_html( $u['t'] ); ?></b><span><?php echo esc_html( $u['s'] ); ?></span></div>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>
