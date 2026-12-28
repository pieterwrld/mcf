<?php
/**
 * Single product (PDP), styled to match the Marca Fashion design.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

get_header();

while ( have_posts() ) :
	the_post();
	global $product;
	if ( ! $product instanceof WC_Product ) {
		$product = wc_get_product( get_the_ID() );
	}
	if ( ! $product ) {
		continue;
	}

	$pid      = $product->get_id();
	$name     = $product->get_name();
	$brand    = mf_brand_from_name( $name );
	$cat      = mf_display_cat( $product );
	$is_shoe  = ( 'Sneakers' === $cat );
	$on_sale  = $product->is_on_sale();
	$price    = (float) wc_get_price_to_display( $product );
	$regular  = (float) wc_get_price_to_display( $product, array( 'price' => $product->get_regular_price() ) );
	$discount = $on_sale ? mf_pct( $regular, $price ) : 0;
	$in_stock = $product->is_in_stock();
	$sizes    = mf_sizes_for( $cat );
	$img_id   = $product->get_image_id();
	$main_img = $img_id ? wp_get_attachment_image_url( $img_id, 'large' ) : wc_placeholder_img_src( 'large' );
	$gallery  = $product->get_gallery_image_ids();
	$cat_link = get_term_link( get_term_by( 'slug', sanitize_title( $cat ), 'product_cat' ) );
	if ( is_wp_error( $cat_link ) || ! $cat_link ) {
		$cat_link = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' );
	}
	?>
	<div class="pdp">
		<div class="wrap pdp-wrap">
			<nav class="breadcrumb" aria-label="Kruimelpad">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>">Home</a><span>/</span>
				<a href="<?php echo esc_url( $cat_link ); ?>"><?php echo esc_html( $cat ); ?></a><span>/</span>
				<?php echo esc_html( $name ); ?>
			</nav>

			<div class="pdp-grid">
				<div class="gallery">
					<div class="gallery-thumbs">
						<div class="thumb active"><img src="<?php echo esc_url( $main_img ); ?>" alt="<?php echo esc_attr( $name ); ?>"></div>
						<?php foreach ( array_slice( $gallery, 0, 4 ) as $gid ) : ?>
							<div class="thumb"><img src="<?php echo esc_url( wp_get_attachment_image_url( $gid, 'large' ) ); ?>" alt="<?php echo esc_attr( $name ); ?>"></div>
						<?php endforeach; ?>
					</div>
					<div class="gallery-main" data-mf-gallery-main>
						<?php if ( $on_sale && $discount > 0 ) : ?><span class="sale-badge">-<?php echo esc_html( $discount ); ?>%</span><?php endif; ?>
						<img src="<?php echo esc_url( $main_img ); ?>" alt="<?php echo esc_attr( $name ); ?>" fetchpriority="high">
					</div>
				</div>

				<div class="pdp-info">
					<span class="eyebrow"><?php echo esc_html( $brand ); ?></span>
					<h1><?php echo esc_html( $name ); ?></h1>

					<div class="pdp-price<?php echo $on_sale ? '' : ' plain'; ?>">
						<span class="now"><?php echo esc_html( mf_eur( $price ) ); ?></span>
						<?php if ( $on_sale ) : ?><span class="was"><?php echo esc_html( mf_eur( $regular ) ); ?></span><?php endif; ?>
					</div>

					<?php if ( $on_sale && $discount > 0 ) : ?>
						<div class="pdp-deal"><b>-<?php echo esc_html( $discount ); ?>% korting</b> &mdash; tijdelijke aanbieding, zolang de voorraad strekt.</div>
					<?php endif; ?>

					<?php if ( $product->is_type( 'variable' ) ) : ?>
						<?php woocommerce_template_single_add_to_cart(); ?>
						<p class="size-advice">Kies je maat hierboven. Twijfel je tussen twee maten? Kies de grotere maat.</p>
					<?php else : ?>
						<div class="field-label mt">Maat<?php echo $is_shoe ? ' (EU)' : ''; ?></div>
						<div class="pdp-sizes" data-mf-sizes>
							<?php foreach ( $sizes as $k => $s ) : ?>
								<button type="button" class="pdp-size<?php echo 1 === $k || ( 1 === count( $sizes ) && 0 === $k ) ? ' active' : ''; ?>" data-size="<?php echo esc_attr( $s ); ?>"><?php echo esc_html( $s ); ?></button>
							<?php endforeach; ?>
						</div>
						<p class="size-advice">Valt normaal. Twijfel je tussen twee maten? Kies de grotere maat.</p>
					<?php endif; ?>

					<div class="stock-line"><span class="stock-dot"></span> <?php echo $in_stock ? 'Op voorraad, klaar om te verzenden' : 'Tijdelijk uitverkocht'; ?></div>

					<div class="postnl-strip">
						<span class="postnl-ic"><?php echo mf_icon( 'truck', 17 ); ?></span>
						<span>Voor 17:00 besteld, <b>morgen in huis</b></span>
					</div>

					<?php if ( ! $product->is_type( 'variable' ) ) : ?>
						<form class="cart mf-cart-form" method="post" enctype="multipart/form-data" data-mf-buy>
							<input type="hidden" name="mf_size" value="<?php echo esc_attr( $sizes[ min( 1, count( $sizes ) - 1 ) ] ); ?>" data-mf-size-input>
							<div class="buy-row" data-mf-buyrow>
								<div class="qty">
									<button type="button" data-mf-qty="-1" aria-label="Minder">&minus;</button>
									<input type="number" name="quantity" value="1" min="1" class="mf-qty-input" data-mf-qty-input aria-label="Aantal">
									<button type="button" data-mf-qty="1" aria-label="Meer">+</button>
								</div>
								<button type="submit" name="add-to-cart" value="<?php echo esc_attr( $pid ); ?>" class="btn btn-gold buy-btn single_add_to_cart_button"<?php disabled( ! $in_stock ); ?>>In winkelmand &middot; <?php echo esc_html( mf_eur( $price ) ); ?></button>
							</div>
						</form>
					<?php endif; ?>

					<div class="checkout-trust">
						<?php mf_pay_badges(); ?>
						<span><?php echo mf_icon( 'shield', 14 ); ?> Veilig afrekenen</span>
					</div>

					<div class="usp-grid">
						<div class="usp"><?php echo mf_icon( 'truck', 20 ); ?><div><b>Gratis verzending</b><span>Vanaf &euro; <?php echo (int) mf_opt( 'free_ship', 100 ); ?>, in 2 tot 5 dagen</span></div></div>
						<div class="usp"><?php echo mf_icon( 'shield', 20 ); ?><div><b>Veilig betalen</b><span>iDEAL, Bancontact &amp; meer</span></div></div>
						<div class="usp"><?php echo mf_icon( 'return', 20 ); ?><div><b>14 dagen retour</b><span>Niet goed, geld terug</span></div></div>
						<div class="usp"><?php echo mf_icon( 'clock', 20 ); ?><div><b>Snelle levering</b><span>Besteld voor 17:00, morgen in huis</span></div></div>
					</div>

					<div class="acc open" data-mf-acc>
						<button class="acc-head" type="button" data-mf-acc-head aria-expanded="true">Beschrijving<span class="pm">+</span></button>
						<div class="acc-body"><div class="acc-body-inner">
							<?php
							$desc = $product->get_description();
							if ( $desc ) {
								echo wp_kses_post( wpautop( $desc ) );
							} else {
								echo '<p>De ' . esc_html( $name ) . ' van ' . esc_html( $brand ) . ' combineert tijdloos design met premium materialen. Een statement stuk dat moeiteloos opvalt en bij elke garderobe past.</p>';
							}
							?>
						</div></div>
					</div>
					<div class="acc" data-mf-acc>
						<button class="acc-head" type="button" data-mf-acc-head aria-expanded="false">Verzending &amp; retour<span class="pm">+</span></button>
						<div class="acc-body"><div class="acc-body-inner"><p>Gratis verzending vanaf &euro; <?php echo (int) mf_opt( 'free_ship', 100 ); ?> binnen Nederland en Belgi&euml;. Besteld op werkdagen voor 17:00, dezelfde dag verzonden. Niet tevreden? 14 dagen bedenktijd en gratis retour.</p></div></div>
					</div>
					<div class="acc" data-mf-acc>
						<button class="acc-head" type="button" data-mf-acc-head aria-expanded="false">Maattabel<span class="pm">+</span></button>
						<div class="acc-body"><div class="acc-body-inner">
							<?php if ( $is_shoe ) : ?>
								<table><thead><tr><th>Maat (EU)</th><th>Voetlengte</th></tr></thead><tbody>
									<tr><td>40</td><td>25,0 cm</td></tr><tr><td>41</td><td>25,7 cm</td></tr><tr><td>42</td><td>26,3 cm</td></tr><tr><td>43</td><td>27,0 cm</td></tr><tr><td>44</td><td>27,7 cm</td></tr>
								</tbody></table>
							<?php else : ?>
								<table><thead><tr><th>Maat</th><th>Borstomvang</th></tr></thead><tbody>
									<tr><td>S</td><td>88 &ndash; 94 cm</td></tr><tr><td>M</td><td>95 &ndash; 101 cm</td></tr><tr><td>L</td><td>102 &ndash; 108 cm</td></tr><tr><td>XL</td><td>109 &ndash; 115 cm</td></tr><tr><td>XXL</td><td>116 &ndash; 122 cm</td></tr>
								</tbody></table>
							<?php endif; ?>
						</div></div>
					</div>
				</div>
			</div>

			<?php
			// Cross-sell carousels.
			$related = wc_get_related_products( $pid, 10 );
			$related = array_map( 'wc_get_product', $related );
			$related = array_filter( $related );
			if ( ! empty( $related ) ) :
				?>
				<div class="pdp-rel">
					<div class="sec-head left"><div><p class="eyebrow">Combineer met</p><h2>Past hier goed <span class="ital gold">bij</span></h2></div></div>
					<div class="carousel" data-mf-carousel>
						<button class="car-arrow left" type="button" aria-label="Vorige" data-mf-car-prev><?php echo mf_icon( 'arrow', 18 ); ?></button>
						<div class="car-track" data-mf-car-track>
							<?php foreach ( $related as $rp ) { echo '<div class="car-item">'; mf_product_card( $rp ); echo '</div>'; } ?>
						</div>
						<button class="car-arrow right" type="button" aria-label="Volgende" data-mf-car-next><?php echo mf_icon( 'arrow', 18 ); ?></button>
					</div>
				</div>
			<?php endif; ?>
		</div>

		<?php get_template_part( 'template-parts/why' ); ?>

		<div class="pdp-sticky" data-mf-sticky aria-hidden="true">
			<div class="pss-info">
				<span class="pss-name"><?php echo esc_html( $name ); ?></span>
				<span class="pss-price"><?php echo esc_html( mf_eur( $price ) ); ?></span>
			</div>
			<a class="btn btn-gold" href="#" data-mf-sticky-buy>In winkelmand</a>
		</div>
	</div>
	<?php
endwhile;

get_footer();
