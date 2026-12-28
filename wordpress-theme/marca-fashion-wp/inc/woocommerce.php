<?php
/**
 * WooCommerce integration.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Declare High Performance Order Storage compatibility.
 */
add_action( 'before_woocommerce_init', function () {
	if ( class_exists( \Automattic\WooCommerce\Utilities\FeaturesUtil::class ) ) {
		\Automattic\WooCommerce\Utilities\FeaturesUtil::declare_compatibility( 'custom_order_tables', __FILE__, true );
	}
} );

/**
 * Replace the default WooCommerce content wrappers with our own.
 */
remove_action( 'woocommerce_before_main_content', 'woocommerce_output_content_wrapper', 10 );
remove_action( 'woocommerce_after_main_content', 'woocommerce_output_content_wrapper_end', 10 );
remove_action( 'woocommerce_sidebar', 'woocommerce_get_sidebar', 10 );

add_action( 'woocommerce_before_main_content', 'mf_wc_wrapper_open', 10 );
function mf_wc_wrapper_open() {
	echo '<main class="mf-main wrap-wide">';
}
add_action( 'woocommerce_after_main_content', 'mf_wc_wrapper_close', 10 );
function mf_wc_wrapper_close() {
	echo '</main>';
}

/**
 * Loop presentation.
 */
add_filter( 'loop_shop_columns', fn() => 4 );
add_filter( 'loop_shop_per_page', fn() => 24 );

/**
 * Keep the header cart badge in sync through AJAX add-to-cart.
 */
add_filter( 'woocommerce_add_to_cart_fragments', 'mf_cart_fragments' );
function mf_cart_fragments( $fragments ) {
	$fragments['span.mf-cart-badge'] = mf_cart_badge_html();
	return $fragments;
}

function mf_cart_badge_html() {
	$count = ( function_exists( 'WC' ) && WC()->cart ) ? WC()->cart->get_cart_contents_count() : 0;
	$hide  = $count > 0 ? '' : ' style="display:none"';
	return '<span class="mf-cart-badge cart-badge"' . $hide . '>' . esc_html( $count ) . '</span>';
}

/**
 * Inline, on-brand payment badges. Shared by footer + product page.
 */
function mf_pay_badges() {
	$card = function ( $label, $inner ) {
		return '<span class="pay" role="img" aria-label="' . esc_attr( $label ) . '">'
			. '<svg width="44" height="28" viewBox="0 0 44 28" xmlns="http://www.w3.org/2000/svg">'
			. '<rect x="0.5" y="0.5" width="43" height="27" rx="4" fill="#fff" stroke="#e4e4e4"/>'
			. $inner . '</svg></span>';
	};
	echo '<div class="pay-icons">';
	echo $card( 'iDEAL', '<text x="22" y="18" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700"><tspan fill="#0a0a0a">i</tspan><tspan fill="#cc0066">DEAL</tspan></text>' );
	echo $card( 'Bancontact', '<rect x="9" y="11" width="12" height="7" rx="1.2" fill="#005498"/><rect x="23" y="11" width="12" height="7" rx="1.2" fill="#ffd800"/>' );
	echo $card( 'Visa', '<text x="22" y="18" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" font-weight="700" font-style="italic" fill="#1a1f71">VISA</text>' );
	echo $card( 'Mastercard', '<circle cx="19" cy="14" r="6.5" fill="#eb001b"/><circle cx="27" cy="14" r="6.5" fill="#f79e1b" fill-opacity="0.9"/>' );
	echo $card( 'Apple Pay', '<path d="M14.1 10.3c.37-.46.62-1.08.55-1.72-.53.03-1.18.36-1.56.82-.34.4-.64 1.04-.56 1.65.6.05 1.2-.3 1.57-.75zm.54.86c-.86-.05-1.6.49-2 .49-.42 0-1.05-.46-1.73-.45-.9.01-1.72.52-2.18 1.32-.93 1.62-.24 4.02.67 5.34.44.64.97 1.36 1.67 1.34.66-.03.92-.43 1.72-.43.8 0 1.03.43 1.73.42.72-.01 1.17-.65 1.61-1.3.5-.74.71-1.46.72-1.5-.02-.01-1.38-.53-1.4-2.1-.01-1.31 1.07-1.94 1.12-1.97-.61-.9-1.57-1-1.9-1.02z" fill="#0a0a0a"/><text x="30" y="18" text-anchor="middle" font-family="Arial, sans-serif" font-size="9.5" font-weight="600" fill="#0a0a0a">Pay</text>' );
	echo '</div>';
}

/**
 * Apply the shop query filters coming from theme links (?on_sale / ?mf_brand).
 */
add_action( 'woocommerce_product_query', 'mf_apply_on_sale' );
function mf_apply_on_sale( $q ) {
	if ( isset( $_GET['on_sale'] ) && '1' === $_GET['on_sale'] ) { // phpcs:ignore WordPress.Security.NonceVerification
		$ids   = wc_get_product_ids_on_sale();
		$ids[] = 0;
		$q->set( 'post__in', $ids );
	}
}

add_action( 'pre_get_posts', 'mf_brand_search' );
function mf_brand_search( $q ) {
	if ( is_admin() || ! $q->is_main_query() ) {
		return;
	}
	if ( empty( $_GET['mf_brand'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		return;
	}
	if ( ( function_exists( 'is_shop' ) && is_shop() ) || is_post_type_archive( 'product' ) || is_tax( get_object_taxonomies( 'product' ) ) ) {
		$q->set( 's', sanitize_text_field( wp_unslash( $_GET['mf_brand'] ) ) ); // phpcs:ignore WordPress.Security.NonceVerification
	}
}

/**
 * Capture the chosen size (simple products) as cart item data.
 */
add_filter( 'woocommerce_add_cart_item_data', 'mf_add_size_data', 10, 2 );
function mf_add_size_data( $data, $product_id ) {
	if ( ! empty( $_POST['mf_size'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification
		$data['mf_size'] = sanitize_text_field( wp_unslash( $_POST['mf_size'] ) ); // phpcs:ignore WordPress.Security.NonceVerification
	}
	return $data;
}
add_filter( 'woocommerce_get_item_data', 'mf_show_size_data', 10, 2 );
function mf_show_size_data( $items, $cart_item ) {
	if ( ! empty( $cart_item['mf_size'] ) ) {
		$items[] = array(
			'key'   => 'Maat',
			'value' => esc_html( $cart_item['mf_size'] ),
		);
	}
	return $items;
}
add_action( 'woocommerce_checkout_create_order_line_item', 'mf_save_size_order', 10, 4 );
function mf_save_size_order( $item, $cart_item_key, $values, $order ) {
	if ( ! empty( $values['mf_size'] ) ) {
		$item->add_meta_data( 'Maat', $values['mf_size'], true );
	}
}

/**
 * Line-icon set (stroke) used across USP blocks. Mirrors the original icons.
 */
function mf_icon( $name, $size = 24 ) {
	$a = 'width="' . (int) $size . '" height="' . (int) $size . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"';
	$paths = array(
		'truck'  => '<path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="18" r="1.6"/><circle cx="17.5" cy="18" r="1.6"/>',
		'clock'  => '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
		'shield' => '<path d="M12 3l7 3v5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6z"/><path d="M9.2 12l2 2 3.6-3.8"/>',
		'return' => '<path d="M4 9a8 8 0 0 1 14-3l2 2"/><path d="M20 4v4h-4"/><path d="M20 15a8 8 0 0 1-14 3l-2-2"/><path d="M4 20v-4h4"/>',
		'search' => '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.2-3.2"/>',
		'cart'   => '<path d="M5 7h14l-1.2 11.2a1.5 1.5 0 0 1-1.5 1.3H7.7a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M8.5 7a3.5 3.5 0 0 1 7 0"/>',
		'menu'   => '<path d="M3 6h18M3 12h18M3 18h18"/>',
		'close'  => '<path d="M6 6l12 12M18 6L6 18"/>',
		'chev'   => '<path d="M6 9l6 6 6-6"/>',
		'arrow'  => '<path d="M4 12h15M13 6l6 6-6 6"/>',
	);
	$inner = isset( $paths[ $name ] ) ? $paths[ $name ] : '';
	return '<svg ' . $a . ' aria-hidden="true">' . $inner . '</svg>';
}

/**
 * Gold star row (filled). $n stars, pixel $size.
 */
function mf_stars( $n = 5, $size = 17, $cls = 'gold' ) {
	$out = '<span class="stars ' . esc_attr( $cls ) . '" aria-hidden="true">';
	for ( $i = 0; $i < $n; $i++ ) {
		$out .= '<svg width="' . (int) $size . '" height="' . (int) $size . '" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.3 6.8.7-5 4.6 1.4 6.7L12 17.8 5.9 20.9l1.4-6.7-5-4.6 6.8-.7z"/></svg>';
	}
	return $out . '</span>';
}
