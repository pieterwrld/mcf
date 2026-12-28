<?php
/**
 * 404.
 *
 * @package Marca_Fashion
 */
if ( ! defined( 'ABSPATH' ) ) { exit; }
get_header();
$shop = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' );
?>
<main class="mf-main wrap sec" style="text-align:center">
	<div class="sec-head rv"><p class="eyebrow">404</p><h2>Pagina niet <span class="ital gold">gevonden</span></h2><p>De pagina die je zoekt bestaat niet meer.</p></div>
	<p style="margin-top:20px"><a class="btn btn-gold" href="<?php echo esc_url( $shop ); ?>">Terug naar de shop</a></p>
</main>
<?php
get_footer();
