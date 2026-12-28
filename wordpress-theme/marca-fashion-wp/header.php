<?php
/**
 * Header: announcement bar, main header, mobile drawer.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$mf_logo       = MF_URI . '/assets/brand/logo.png';
$mf_logo_light = MF_URI . '/assets/brand/logo-light.png';

$mf_free = (int) mf_opt( 'free_ship', 100 );
$mf_announce = array(
	'Gratis verzending vanaf € ' . $mf_free,
	'Levering in 2 tot 5 werkdagen',
	'14 dagen bedenktijd',
);

// Primary nav items (link to product category archives, shop otherwise).
$mf_topnav = array(
	array( 'label' => 'Nieuw', 'url' => function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' ) ),
	array( 'label' => 'Sneakers', 'url' => mf_cat_link( 'sneakers' ) ),
	array( 'label' => 'Kleding', 'url' => mf_cat_link( 'kleding' ) ),
	array( 'label' => 'Jassen', 'url' => mf_cat_link( 'jassen' ) ),
	array( 'label' => 'Accessoires', 'url' => mf_cat_link( 'accessoires' ) ),
	array( 'label' => 'Sale', 'url' => add_query_arg( 'on_sale', '1', function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' ) ) ),
);

$mf_shop = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' );
?>
<!doctype html>
<html <?php language_attributes(); ?>>
<head>
	<meta charset="<?php bloginfo( 'charset' ); ?>">
	<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
	<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php if ( function_exists( 'wp_body_open' ) ) { wp_body_open(); } ?>

<div class="topbar solid">
	<div class="announce">
		<div class="marquee" aria-hidden="true">
			<?php for ( $k = 0; $k < 2; $k++ ) : ?>
				<div style="display:flex">
					<?php foreach ( $mf_announce as $m ) : ?>
						<span><span><?php echo esc_html( $m ); ?></span><span class="dot">✦</span></span>
					<?php endforeach; ?>
				</div>
			<?php endfor; ?>
		</div>
	</div>

	<header class="header">
		<div class="wrap">
			<div class="header-left">
				<button class="ic burger" type="button" aria-label="Menu openen" data-mf-drawer-open><?php echo mf_icon( 'menu', 22 ); ?></button>
				<nav class="nav desktop" aria-label="Hoofdmenu">
					<?php foreach ( $mf_topnav as $n ) : ?>
						<a class="nav-link" href="<?php echo esc_url( $n['url'] ); ?>"><?php echo esc_html( $n['label'] ); ?></a>
					<?php endforeach; ?>
				</nav>
			</div>

			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brandmark" aria-label="Marca Fashion home">
				<img class="logo logo-dark" src="<?php echo esc_url( $mf_logo ); ?>" alt="Marca Fashion" width="226" height="36">
			</a>

			<div class="head-actions">
				<button class="ic search-ic" type="button" aria-label="Zoeken" data-mf-search-open><?php echo mf_icon( 'search', 20 ); ?></button>
				<a class="ic" href="<?php echo esc_url( function_exists( 'wc_get_cart_url' ) ? wc_get_cart_url() : '#' ); ?>" aria-label="Winkelmand" data-mf-cart-open>
					<?php echo mf_icon( 'cart', 20 ); ?>
					<?php echo mf_cart_badge_html(); ?>
				</a>
			</div>
		</div>
	</header>
</div>

<!-- SEARCH OVERLAY -->
<div class="mf-search" data-mf-search>
	<div class="mf-search-inner">
		<form role="search" method="get" action="<?php echo esc_url( home_url( '/' ) ); ?>">
			<input type="search" name="s" placeholder="Zoek naar merk of product..." aria-label="Zoeken">
			<input type="hidden" name="post_type" value="product">
			<button type="submit" aria-label="Zoeken"><?php echo mf_icon( 'search', 20 ); ?></button>
		</form>
		<button class="mf-search-close" type="button" aria-label="Sluiten" data-mf-search-close><?php echo mf_icon( 'close', 22 ); ?></button>
	</div>
</div>

<!-- MENU DRAWER -->
<div class="drawer-overlay" data-mf-drawer-close></div>
<aside class="drawer" aria-hidden="true" data-mf-drawer>
	<div class="drawer-top">
		<img class="drawer-logo" src="<?php echo esc_url( $mf_logo ); ?>" alt="Marca Fashion" width="176" height="28">
		<button class="ic" type="button" aria-label="Menu sluiten" data-mf-drawer-close><?php echo mf_icon( 'close', 22 ); ?></button>
	</div>

	<div class="gender-switch" data-mf-gender>
		<button class="on" type="button" data-g="heren">Heren</button>
		<button type="button" data-g="dames">Dames</button>
	</div>

	<nav class="drawer-nav" aria-label="Menu">
		<a class="dn-flat" href="<?php echo esc_url( $mf_shop ); ?>">Nieuw binnen</a>

		<?php
		$mf_drawer_cats = array(
			'Sneakers'     => 'sneakers',
			'Kleding'      => 'kleding',
			'Jassen'       => 'jassen',
			'Accessoires'  => 'accessoires',
		);
		foreach ( $mf_drawer_cats as $label => $slug ) :
			?>
			<a class="dn-flat" href="<?php echo esc_url( mf_cat_link( $slug ) ); ?>"><?php echo esc_html( $label ); ?></a>
		<?php endforeach; ?>

		<?php
		$mf_all     = mf_get_products( array( 'limit' => -1 ) );
		$mf_brands  = mf_brand_counts( $mf_all );
		if ( ! empty( $mf_brands ) ) :
			?>
			<div class="dn-group" data-mf-acc>
				<button class="dn-head" type="button" data-mf-acc-head>Merken <?php echo mf_icon( 'chev', 18 ); ?></button>
				<div class="dn-body">
					<div class="dn-subs">
						<?php
						$mf_i = 0;
						foreach ( $mf_brands as $brand => $count ) :
							if ( $mf_i++ >= 14 ) {
								break;
							}
							$mf_url = add_query_arg( 'mf_brand', rawurlencode( $brand ), $mf_shop );
							?>
							<a class="dn-sub" href="<?php echo esc_url( $mf_url ); ?>">
								<span class="dn-sub-label"><?php echo esc_html( $brand ); ?><span class="dn-ct"><?php echo (int) $count; ?></span></span>
							</a>
						<?php endforeach; ?>
					</div>
				</div>
			</div>
		<?php endif; ?>

		<a class="dn-flat sale" href="<?php echo esc_url( add_query_arg( 'on_sale', '1', $mf_shop ) ); ?>">Sale</a>
	</nav>

	<div class="drawer-usps">
		<div class="du"><?php echo mf_icon( 'truck', 20 ); ?><span>Gratis verzending vanaf € <?php echo esc_html( $mf_free ); ?></span></div>
		<div class="du"><?php echo mf_icon( 'return', 20 ); ?><span>14 dagen bedenktijd, gratis retour</span></div>
	</div>
</aside>

<div class="site">
