<?php
/**
 * Shop per categorie (6 tiles).
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$mf_tiles = mf_category_tiles();
?>
<section class="sec-tight" style="background:var(--cream)">
	<div class="wrap">
		<div class="sec-head rv">
			<p class="eyebrow">Categorie&euml;n</p>
			<h2>Shop per <span class="ital gold">categorie</span></h2>
		</div>
		<div class="cat6">
			<?php foreach ( $mf_tiles as $i => $c ) : ?>
				<a class="cat-card rv d<?php echo (int) ( ( $i % 3 ) + 1 ); ?>" href="<?php echo esc_url( mf_cat_link( $c['slug'] ) ); ?>" aria-label="Shop <?php echo esc_attr( $c['label'] ); ?>">
					<img src="<?php echo esc_url( $c['img'] ); ?>" alt="<?php echo esc_attr( $c['label'] ); ?>" loading="lazy">
					<div class="cat-body">
						<h3><?php echo esc_html( $c['label'] ); ?></h3>
						<span><?php echo esc_html( $c['tag'] ); ?></span>
						<span class="link-arrow">Shop nu <?php echo mf_icon( 'arrow', 15 ); ?></span>
					</div>
				</a>
			<?php endforeach; ?>
		</div>
	</div>
</section>
