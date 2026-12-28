<?php
/**
 * Footer: columns, payment badges, WhatsApp float, newsletter popup.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$mf_logo_light = MF_URI . '/assets/brand/logo-light.png';
$mf_shop       = function_exists( 'wc_get_page_permalink' ) ? wc_get_page_permalink( 'shop' ) : home_url( '/' );
$mf_wa         = mf_opt( 'whatsapp', '31634433484' );
$mf_ig         = mf_opt( 'instagram', '#' );
$mf_tt         = mf_opt( 'tiktok', '#' );

$mf_cols = array(
	array(
		'title' => 'Shop',
		'links' => array(
			array( 'Sneakers', mf_cat_link( 'sneakers' ) ),
			array( 'Kleding', mf_cat_link( 'kleding' ) ),
			array( 'Jassen', mf_cat_link( 'jassen' ) ),
			array( 'Accessoires', mf_cat_link( 'accessoires' ) ),
			array( 'Sale', add_query_arg( 'on_sale', '1', $mf_shop ) ),
			array( 'Nieuwe collectie', $mf_shop ),
		),
	),
	array(
		'title' => 'Klantenservice',
		'links' => array(
			array( 'Verzending & levering', '#' ),
			array( 'Retourneren', '#' ),
			array( 'Maattabel', '#' ),
			array( 'Contact', '#' ),
			array( 'FAQ', '#' ),
		),
	),
	array(
		'title' => 'Over Marca',
		'links' => array(
			array( 'Over ons', '#' ),
			array( 'Trustpilot reviews', '#' ),
			array( 'Instagram', $mf_ig ),
			array( 'TikTok', $mf_tt ),
		),
	),
);
?>
</div><!-- /.site -->

<footer class="footer">
	<div class="wrap">
		<div class="footer-top">
			<div class="footer-brand">
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brandmark footer-logo" aria-label="Marca Fashion">
					<img src="<?php echo esc_url( $mf_logo_light ); ?>" alt="Marca Fashion" width="190" height="30">
				</a>
				<p>Premium fashion en de meest exclusieve merken, zorgvuldig geselecteerd en met gratis verzending bezorgd in heel Nederland en Belgi&euml;.</p>
				<div class="pay-block">
					<span class="pay-label">Veilig betalen met</span>
					<?php mf_pay_badges(); ?>
				</div>
			</div>

			<?php foreach ( $mf_cols as $col ) : ?>
				<div class="fcol" data-mf-acc>
					<h4 data-mf-acc-head><?php echo esc_html( $col['title'] ); ?><span class="fcol-toggle">+</span></h4>
					<ul>
						<?php foreach ( $col['links'] as $l ) : ?>
							<li><a href="<?php echo esc_url( $l[1] ); ?>"><?php echo esc_html( $l[0] ); ?></a></li>
						<?php endforeach; ?>
					</ul>
				</div>
			<?php endforeach; ?>
		</div>

		<div class="footer-bottom">
			<span>&copy; <?php echo esc_html( gmdate( 'Y' ) ); ?> Marca Fashion. Alle rechten voorbehouden.</span>
			<div class="footer-social">
				<a href="<?php echo esc_url( $mf_ig ); ?>" aria-label="Instagram"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg></a>
				<a href="<?php echo esc_url( $mf_tt ); ?>" aria-label="TikTok"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16.5 3c.3 2.1 1.5 3.6 3.5 3.9v2.5c-1.2 0-2.4-.4-3.4-1v5.9c0 3.1-2.3 5.3-5.2 5.3a5 5 0 0 1 0-10c.3 0 .6 0 .9.1v2.7a2.3 2.3 0 1 0 1.6 2.2V3z"/></svg></a>
				<a href="#" aria-label="Snapchat"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2c2.3 0 4 1.8 4.1 4.1 0 .7 0 1.4-.1 2 .3.2.7.2 1.1 0 .7-.3 1.4.6 1 1.2-.4.6-1.3.9-1.9 1.2-.3.6.9 2.5 2.9 3.1.5.2.5.8 0 1-.5.3-1.2.3-1.6.7-.2.3 0 .8-.5.9-.6.1-1.2-.3-1.9-.1-.6.2-1.1 1-2.6 1s-2-.8-2.6-1c-.7-.2-1.3.2-1.9.1-.5-.1-.3-.6-.5-.9-.4-.4-1.1-.4-1.6-.7-.5-.2-.5-.8 0-1 2-.6 3.2-2.5 2.9-3.1-.6-.3-1.5-.6-1.9-1.2-.4-.6.3-1.5 1-1.2.4.2.8.2 1.1 0-.1-.6-.1-1.3-.1-2C8 3.8 9.7 2 12 2z"/></svg></a>
			</div>
		</div>
	</div>
</footer>

<!-- WHATSAPP FLOAT -->
<a class="wa-float" href="https://wa.me/<?php echo esc_attr( $mf_wa ); ?>" target="_blank" rel="noopener noreferrer" aria-label="Chat met ons op WhatsApp">
	<span class="wa-tip">Hulp nodig? Chat met ons</span>
	<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.15-1.7-.84-1.96-.94-.26-.1-.45-.14-.64.15-.19.28-.73.93-.9 1.12-.16.19-.33.21-.61.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.64-2.04-.17-.29-.02-.44.13-.59.13-.13.29-.33.44-.5.15-.17.19-.29.29-.48.1-.19.05-.36-.02-.5-.08-.15-.64-1.55-.88-2.12-.23-.56-.47-.48-.64-.49l-.55-.01c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.38s1.02 2.76 1.17 2.95c.14.19 2.01 3.07 4.88 4.3.68.3 1.21.47 1.63.6.68.22 1.3.19 1.79.12.55-.08 1.7-.69 1.94-1.37.24-.67.24-1.25.17-1.37-.07-.12-.26-.19-.55-.33zM12 2a10 10 0 00-8.6 15.05L2 22l5.05-1.32A10 10 0 1012 2z"/></svg>
</a>

<!-- NEWSLETTER POPUP -->
<div class="np-overlay" data-mf-news style="display:none">
	<div class="np" role="dialog" aria-label="Nieuwsbrief">
		<button class="np-close" type="button" aria-label="Sluiten" data-mf-news-close>&times;</button>
		<div data-mf-news-form>
			<p class="np-eyebrow">Welkom bij Marca</p>
			<h3>10% korting op je <span class="ital gold">eerste bestelling</span></h3>
			<p class="np-sub">Schrijf je in en ontvang direct je persoonlijke kortingscode.</p>
			<form class="np-form" data-mf-news-submit>
				<input type="email" required placeholder="Jouw e-mailadres" aria-label="E-mailadres">
				<button type="submit" class="btn btn-gold">Verstuur code</button>
			</form>
			<button class="np-decline" type="button" data-mf-news-close>Nee, bedankt</button>
		</div>
		<div class="np-done" data-mf-news-done style="display:none">
			<h3>Gelukt!</h3>
			<p>Check je inbox voor je kortingscode.</p>
		</div>
	</div>
</div>

<?php wp_footer(); ?>
</body>
</html>
