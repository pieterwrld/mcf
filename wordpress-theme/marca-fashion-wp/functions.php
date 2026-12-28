<?php
/**
 * Marca Fashion theme bootstrap.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'MF_VERSION', '1.0.0' );
define( 'MF_DIR', get_template_directory() );
define( 'MF_URI', get_template_directory_uri() );

require_once MF_DIR . '/inc/setup.php';
require_once MF_DIR . '/inc/helpers.php';
require_once MF_DIR . '/inc/woocommerce.php';
require_once MF_DIR . '/inc/mf-manager.php';
