<?php
/**
 * Shop de collectie: client-side filterable grid over WooCommerce products.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$mf_products = isset( $GLOBALS['mf_pop'] ) ? $GLOBALS['mf_pop'] : mf_get_products( array( 'limit' => 24 ) );
$mf_tabs     = array( 'Alle', 'Sneakers', 'Kleding', 'Jassen', 'Accessoires' );

// Brand counts for the chip row (full set).
$mf_chip_counts = mf_brand_counts( $mf_products );
?>
<section class="sec" id="shop" data-mf-shop style="scroll-margin-top:var(--topH)">
	<div class="wrap">
		<div class="sec-head rv">
			<h2>Shop de <span class="ital gold">collectie</span></h2>
			<p>Filter op categorie en merk, en vind precies wat je zoekt.</p>
		</div>

		<?php if ( empty( $mf_products ) ) : ?>
			<div class="empty">
				<?php if ( class_exists( 'WooCommerce' ) ) : ?>
					Nog geen producten gevonden. Voeg producten toe via <b>Producten</b> in het dashboard.
				<?php else : ?>
					Activeer WooCommerce en voeg producten toe om de collectie te tonen.
				<?php endif; ?>
			</div>
		<?php else : ?>
			<div class="shop-tabs rv" data-mf-tabs>
				<?php foreach ( $mf_tabs as $t ) : ?>
					<button class="tab<?php echo 'Alle' === $t ? ' active' : ''; ?>" type="button" data-cat="<?php echo esc_attr( $t ); ?>"><?php echo esc_html( $t ); ?></button>
				<?php endforeach; ?>
				<button class="tab sale" type="button" data-sale="1">Sale</button>
			</div>

			<div class="chips rv" data-mf-chips>
				<?php foreach ( $mf_chip_counts as $brand => $n ) : ?>
					<button class="chip" type="button" data-brand="<?php echo esc_attr( $brand ); ?>">
						<?php echo esc_html( $brand ); ?> <span class="ct"><?php echo (int) $n; ?></span>
					</button>
				<?php endforeach; ?>
			</div>

			<div class="shop-bar">
				<div class="result-count" data-mf-count>Toont de volledige collectie</div>
				<label class="sort">
					Sorteren:
					<select data-mf-sort>
						<option value="rec">Aanbevolen</option>
						<option value="asc">Prijs laag-hoog</option>
						<option value="desc">Prijs hoog-laag</option>
						<option value="new">Nieuwste</option>
					</select>
				</label>
			</div>

			<div class="grid" data-mf-grid>
				<?php
				$i = 0;
				foreach ( $mf_products as $p ) {
					echo '<div class="mf-cell"' . ( $i >= 8 ? ' data-extra="1"' : '' ) . '>';
					mf_product_card( $p, $i < 4 );
					echo '</div>';
					$i++;
				}
				?>
			</div>

			<div class="show-more" data-mf-more<?php echo count( $mf_products ) > 8 ? '' : ' style="display:none"'; ?>>
				<button class="btn btn-out" type="button" data-mf-more-btn>Toon meer</button>
			</div>
		<?php endif; ?>
	</div>
</section>
