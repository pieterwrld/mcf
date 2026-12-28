<?php
/**
 * Trust strip (4 USPs).
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$mf_free = (int) mf_opt( 'free_ship', 100 );
$mf_items = array(
	array( 'ic' => 'truck', 't' => 'Gratis verzending', 's' => 'Vanaf € ' . $mf_free . ' in NL & BE' ),
	array( 'ic' => 'clock', 't' => 'Snelle levering', 's' => 'In 2 tot 5 werkdagen' ),
	array( 'ic' => 'shield', 't' => 'Veilig betalen', 's' => 'iDEAL, Bancontact & meer' ),
	array( 'ic' => 'return', 't' => '14 dagen retour', 's' => 'Niet goed, geld terug' ),
);
?>
<section class="trust" id="usp">
	<div class="wrap">
		<div class="trust-grid">
			<?php foreach ( $mf_items as $i => $x ) : ?>
				<div class="trust-item rv d<?php echo (int) ( $i + 1 ); ?>">
					<span class="ti-ic"><?php echo mf_icon( $x['ic'], 26 ); ?></span>
					<div><b><?php echo esc_html( $x['t'] ); ?></b><span><?php echo esc_html( $x['s'] ); ?></span></div>
				</div>
			<?php endforeach; ?>
		</div>
	</div>
</section>
