<?php
/**
 * Default WooCommerce wrapper (cart, checkout, account, etc.).
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();
?>
<div class="mf-wc wrap">
	<?php woocommerce_content(); ?>
</div>
<?php
get_footer();
