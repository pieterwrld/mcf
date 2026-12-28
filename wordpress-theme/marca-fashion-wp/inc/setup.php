<?php
/**
 * Theme setup: supports, menus, assets.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

add_action( 'after_setup_theme', 'mf_setup' );
function mf_setup() {
	load_theme_textdomain( 'marca-fashion', MF_DIR . '/languages' );

	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'html5', array( 'search-form', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'customize-selective-refresh-widgets' );
	add_theme_support( 'responsive-embeds' );

	// WooCommerce.
	add_theme_support( 'woocommerce' );
	add_theme_support( 'wc-product-gallery-zoom' );
	add_theme_support( 'wc-product-gallery-lightbox' );
	add_theme_support( 'wc-product-gallery-slider' );

	register_nav_menus(
		array(
			'primary' => __( 'Hoofdmenu', 'marca-fashion' ),
			'footer'  => __( 'Footer menu', 'marca-fashion' ),
		)
	);

	// A crisp product image for the cards.
	add_image_size( 'mf_card', 900, 1200, true );
}

/**
 * Front-end assets.
 */
add_action( 'wp_enqueue_scripts', 'mf_assets' );
function mf_assets() {
	// Fonts: EB Garamond + Jost (loaded via <link>, matching the original build).
	wp_enqueue_style(
		'mf-fonts',
		'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=Jost:wght@300;400;500;600&display=swap',
		array(),
		null
	);

	wp_enqueue_style( 'mf-main', MF_URI . '/assets/css/marca.css', array( 'mf-fonts' ), MF_VERSION );

	wp_enqueue_script( 'mf-main', MF_URI . '/assets/js/marca.js', array(), MF_VERSION, true );

	// Expose settings + ajax to JS.
	wp_localize_script(
		'mf-main',
		'MF',
		array(
			'ajaxUrl'    => admin_url( 'admin-ajax.php' ),
			'themeUri'   => MF_URI,
			'hasWoo'     => class_exists( 'WooCommerce' ),
			'cartUrl'    => function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : '#',
			'checkout'   => function_exists( 'wc_get_checkout_url' ) ? wc_get_checkout_url() : '#',
			'freeShip'   => (float) mf_opt( 'free_ship', 100 ),
			'whatsapp'   => mf_opt( 'whatsapp', '31634433484' ),
		)
	);

	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
}

/**
 * Preconnect to Google Fonts for faster first paint.
 */
add_action( 'wp_head', 'mf_preconnect', 1 );
function mf_preconnect() {
	echo '<link rel="preconnect" href="https://fonts.googleapis.com">' . "\n";
	echo '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' . "\n";
	echo '<meta name="theme-color" content="#0e0c0a">' . "\n";
}

/**
 * Body classes so the CSS can target WooCommerce pages cleanly.
 */
add_filter( 'body_class', 'mf_body_class' );
function mf_body_class( $classes ) {
	$classes[] = 'mf';
	if ( function_exists( 'is_product' ) && is_product() ) {
		$classes[] = 'mf-pdp';
	}
	return $classes;
}
