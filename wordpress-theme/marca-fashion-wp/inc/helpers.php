<?php
/**
 * Helpers: settings, formatting, brand detection, product rendering.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Read an MF Manager setting with a fallback.
 */
function mf_opt( $key, $default = '' ) {
	$opts = get_option( 'mf_settings', array() );
	if ( is_array( $opts ) && isset( $opts[ $key ] ) && '' !== $opts[ $key ] ) {
		return $opts[ $key ];
	}
	return $default;
}

/**
 * Dutch euro format: "€ 199,95", or "€ 100,-" for whole amounts.
 */
function mf_eur( $n ) {
	$s = number_format( (float) $n, 2, ',', '.' );
	$s = preg_replace( '/,00$/', ',-', $s );
	return '€ ' . $s;
}

/**
 * Discount percentage (rounded) from regular + sale price.
 */
function mf_pct( $regular, $price ) {
	$regular = (float) $regular;
	$price   = (float) $price;
	if ( $regular <= 0 || $price >= $regular ) {
		return 0;
	}
	return (int) round( ( 1 - $price / $regular ) * 100 );
}

/**
 * Size options per display category (mirrors the original build).
 */
function mf_sizes_for( $cat ) {
	if ( 'Sneakers' === $cat ) {
		return array( '39', '40', '41', '42', '43', '44', '45' );
	}
	if ( 'Accessoires' === $cat ) {
		return array( 'One Size' );
	}
	return array( 'S', 'M', 'L', 'XL', 'XXL' );
}

/**
 * Detect a brand from a product name. Order matters (longest / most specific first).
 */
function mf_brand_from_name( $name ) {
	$n = ' ' . strtolower( $name ) . ' ';
	$map = array(
		'Amiri'             => array( 'amiri' ),
		'AMI'               => array( ' ami ', 'ami paris' ),
		'Louis Vuitton'     => array( 'louis vuitton', ' lv ' ),
		'Dolce & Gabbana'   => array( 'dolce', 'gabbana', 'd&g', ' dg ' ),
		'Heron Preston'     => array( 'heron' ),
		'Stone Island'      => array( 'stone island' ),
		'New Balance'       => array( 'new balance' ),
		'Loro Piana'        => array( 'loro piana' ),
		'Dior'              => array( 'dior' ),
		'Prada'             => array( 'prada' ),
		'Hermès'            => array( 'hermes', 'hermès' ),
		'Moncler'           => array( 'moncler' ),
		'Casablanca'        => array( 'casablanca' ),
		'Cartier'           => array( 'cartier' ),
		'Burberry'          => array( 'burberry' ),
		'Balenciaga'        => array( 'balenciaga' ),
		'Chanel'            => array( 'chanel' ),
		'Celine'            => array( 'celine', 'céline' ),
		'Loewe'             => array( 'loewe' ),
		'Nike'              => array( 'nike', 'jordan' ),
		'Apple'             => array( 'airpods', 'apple' ),
	);
	foreach ( $map as $brand => $needles ) {
		foreach ( $needles as $needle ) {
			if ( false !== strpos( $n, $needle ) ) {
				return $brand;
			}
		}
	}
	return 'Overig';
}

/**
 * Map a WooCommerce product to one of the 4 display categories.
 */
function mf_display_cat( $product ) {
	$names = array();
	$terms = get_the_terms( $product->get_id(), 'product_cat' );
	if ( $terms && ! is_wp_error( $terms ) ) {
		foreach ( $terms as $t ) {
			$names[] = strtolower( $t->name );
		}
	}
	$hay = ' ' . implode( ' ', $names ) . ' ' . strtolower( $product->get_name() ) . ' ';

	if ( preg_match( '/sneaker|schoen|trainer|jordan|slipper/', $hay ) ) {
		return 'Sneakers';
	}
	if ( preg_match( '/jas|jack|coat|puffer|parka|bodywarmer/', $hay ) ) {
		return 'Jassen';
	}
	if ( preg_match( '/accessoire|horloge|watch|bril|zonnebril|tas|bag|cap|pet|muts|sjaal|riem|belt|armband|ketting|airpods|portemonnee/', $hay ) ) {
		return 'Accessoires';
	}
	return 'Kleding';
}

/**
 * A finer sub-label for the shop chips.
 */
function mf_sub_for( $product, $cat ) {
	$hay = ' ' . strtolower( $product->get_name() ) . ' ';
	if ( 'Kleding' === $cat ) {
		if ( preg_match( '/hoodie|sweater|trui|crewneck/', $hay ) ) {
			return 'Truien & Hoodies';
		}
		if ( preg_match( '/short|swimshort|zwembroek/', $hay ) ) {
			return 'Shorts';
		}
		if ( preg_match( '/t-shirt|tee|shirt|polo/', $hay ) ) {
			return 'T-Shirts';
		}
		if ( preg_match( '/broek|pants|jogger|trackpants|set/', $hay ) ) {
			return 'Broeken';
		}
	}
	return $cat;
}

/**
 * Query WooCommerce products with sane defaults. Returns WC_Product[].
 */
function mf_get_products( $args = array() ) {
	if ( ! function_exists( 'wc_get_products' ) ) {
		return array();
	}
	$defaults = array(
		'status'  => 'publish',
		'limit'   => 24,
		'orderby' => 'popularity',
		'order'   => 'DESC',
	);
	return wc_get_products( wp_parse_args( $args, $defaults ) );
}

/**
 * Compute brand => count across a set of WC products, sorted by frequency.
 */
function mf_brand_counts( $products ) {
	$counts = array();
	foreach ( $products as $p ) {
		$b = mf_brand_from_name( $p->get_name() );
		if ( 'Overig' === $b ) {
			continue;
		}
		$counts[ $b ] = isset( $counts[ $b ] ) ? $counts[ $b ] + 1 : 1;
	}
	arsort( $counts );
	return $counts;
}

/**
 * Render one product card (markup + classes mirror the original build).
 *
 * @param WC_Product $product Product.
 * @param bool       $eager   Eager-load the image.
 */
function mf_product_card( $product, $eager = false ) {
	if ( ! $product instanceof WC_Product ) {
		return;
	}
	$id       = $product->get_id();
	$name     = $product->get_name();
	$brand    = mf_brand_from_name( $name );
	$cat      = mf_display_cat( $product );
	$sub      = mf_sub_for( $product, $cat );
	$on_sale  = $product->is_on_sale();
	$price    = (float) wc_get_price_to_display( $product );
	$regular  = (float) wc_get_price_to_display( $product, array( 'price' => $product->get_regular_price() ) );
	$discount = $on_sale ? mf_pct( $regular, $price ) : 0;
	$href     = get_permalink( $id );
	$img      = get_the_post_thumbnail_url( $id, 'mf_card' );
	if ( ! $img ) {
		$img = wc_placeholder_img_src( 'mf_card' );
	}
	$sizes = mf_sizes_for( $cat );
	$shown = array_slice( $sizes, 0, 6 );
	$ts    = get_post_time( 'U', true, $id );
	?>
	<article class="card"
		data-cat="<?php echo esc_attr( $cat ); ?>"
		data-sub="<?php echo esc_attr( $sub ); ?>"
		data-brand="<?php echo esc_attr( $brand ); ?>"
		data-price="<?php echo esc_attr( $price ); ?>"
		data-sale="<?php echo $on_sale ? '1' : '0'; ?>"
		data-ts="<?php echo esc_attr( $ts ); ?>">
		<a href="<?php echo esc_url( $href ); ?>" class="card-img" aria-label="<?php echo esc_attr( $name ); ?>">
			<?php if ( $on_sale && $discount > 0 ) : ?>
				<span class="sale-badge">-<?php echo esc_html( $discount ); ?>%</span>
			<?php endif; ?>
			<img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $name ); ?>" loading="<?php echo $eager ? 'eager' : 'lazy'; ?>" decoding="async" />
			<span class="card-quick">Bekijk product</span>
		</a>
		<div class="card-body">
			<div class="card-brand"><?php echo esc_html( $brand ); ?></div>
			<a href="<?php echo esc_url( $href ); ?>" class="card-name"><?php echo esc_html( $name ); ?></a>
			<div class="card-sizes" aria-label="Beschikbare maten">
				<?php foreach ( $shown as $s ) : ?>
					<span class="sz"><?php echo esc_html( $s ); ?></span>
				<?php endforeach; ?>
				<?php if ( count( $sizes ) > count( $shown ) ) : ?>
					<span class="sz sz-more">+<?php echo (int) ( count( $sizes ) - count( $shown ) ); ?></span>
				<?php endif; ?>
			</div>
			<div class="card-price">
				<?php if ( $on_sale ) : ?>
					<span class="now"><?php echo esc_html( mf_eur( $price ) ); ?></span>
					<span class="was"><?php echo esc_html( mf_eur( $regular ) ); ?></span>
				<?php else : ?>
					<span><?php echo esc_html( mf_eur( $price ) ); ?></span>
				<?php endif; ?>
			</div>
			<?php if ( $on_sale ) : ?>
				<span class="card-urgency">Tijdelijke aanbieding</span>
			<?php endif; ?>
		</div>
	</article>
	<?php
}

/**
 * Category tiles for the homepage. Uses a bundled image, overridable by a
 * matching WooCommerce product category thumbnail when present.
 */
function mf_category_tiles() {
	return array(
		array(
			'label'   => 'Sneakers',
			'tag'     => 'Streetwear meets luxury',
			'img'     => MF_URI . '/assets/cats/sneakers.webp',
			'slug'    => 'sneakers',
		),
		array(
			'label'   => 'Jassen',
			'tag'     => 'Iconic outerwear',
			'img'     => MF_URI . '/assets/cats/jassen.webp',
			'slug'    => 'jassen',
		),
		array(
			'label'   => 'Truien & Hoodies',
			'tag'     => 'Premium knitwear',
			'img'     => MF_URI . '/assets/cats/truien.webp',
			'slug'    => 'truien-hoodies',
		),
		array(
			'label'   => 'T-Shirts',
			'tag'     => 'Premium essentials',
			'img'     => MF_URI . '/assets/cats/tshirts.webp',
			'slug'    => 't-shirts',
		),
		array(
			'label'   => 'Accessoires',
			'tag'     => 'De finishing touch',
			'img'     => MF_URI . '/assets/cats/accessoires.webp',
			'slug'    => 'accessoires',
		),
		array(
			'label'   => 'Shorts',
			'tag'     => 'Zomer essentials',
			'img'     => MF_URI . '/assets/cats/shorts.webp',
			'slug'    => 'shorts',
		),
	);
}

/**
 * Resolve a shop link for a category label / slug. Falls back to the shop page.
 */
function mf_cat_link( $slug ) {
	$term = get_term_by( 'slug', $slug, 'product_cat' );
	if ( $term && ! is_wp_error( $term ) ) {
		return get_term_link( $term );
	}
	$shop = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' );
	return add_query_arg( 'mf_cat', $slug, $shop );
}

/**
 * Placeholder review data (editable later in MF Manager).
 */
function mf_reviews() {
	$stored = mf_opt( 'reviews', '' );
	if ( $stored && is_array( $stored ) ) {
		return $stored;
	}
	return array(
		array( 't' => 'Snelle levering en de kwaliteit is echt top. Mijn Dior sneakers zitten perfect.', 'n' => 'Sanne V.', 'c' => 'Amsterdam' ),
		array( 't' => 'Eindelijk een webshop die premium merken betaalbaar maakt. Zeker een aanrader.', 'n' => 'Youssef E.', 'c' => 'Rotterdam' ),
		array( 't' => 'Keurig verpakt en precies zoals op de foto. Ik kom hier zeker terug.', 'n' => 'Lisa D.', 'c' => 'Utrecht' ),
		array( 't' => 'Top klantenservice, ze dachten echt met me mee over de maat. Dik tevreden.', 'n' => 'Mitchell K.', 'c' => 'Eindhoven' ),
		array( 't' => 'Binnen twee dagen in huis en de pasvorm klopt helemaal. Echt premium gevoel.', 'n' => 'Noa B.', 'c' => 'Den Haag' ),
		array( 't' => 'Mooie collectie en eerlijke prijzen. Mijn tweede bestelling alweer.', 'n' => 'Deniz A.', 'c' => 'Tilburg' ),
	);
}
