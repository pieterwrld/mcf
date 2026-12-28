<?php
/**
 * MF Manager, a custom admin dashboard for the Marca Fashion store.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Register the top-level menu + subpages.
 */
add_action( 'admin_menu', 'mf_manager_menu' );
function mf_manager_menu() {
	$cap = current_user_can( 'manage_woocommerce' ) ? 'manage_woocommerce' : 'manage_options';

	add_menu_page(
		'MF Manager',
		'MF Manager',
		$cap,
		'mf-manager',
		'mf_manager_dashboard',
		'dashicons-store',
		2
	);
	add_submenu_page( 'mf-manager', 'Dashboard', 'Dashboard', $cap, 'mf-manager', 'mf_manager_dashboard' );
	add_submenu_page( 'mf-manager', 'Instellingen', 'Instellingen', $cap, 'mf-manager-settings', 'mf_manager_settings_page' );
}

/**
 * Admin styles for the MF Manager pages only.
 */
add_action( 'admin_enqueue_scripts', 'mf_manager_admin_css' );
function mf_manager_admin_css( $hook ) {
	if ( false === strpos( (string) $hook, 'mf-manager' ) ) {
		return;
	}
	$css = '
	.mfm-wrap{max-width:1080px}
	.mfm-head{display:flex;align-items:center;gap:14px;margin:18px 0 6px}
	.mfm-head .mfm-logo{font-family:Georgia,serif;font-size:22px;letter-spacing:.04em}
	.mfm-head .mfm-logo b{font-weight:800}
	.mfm-sub{color:#6b6b6b;margin:0 0 20px}
	.mfm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:22px}
	.mfm-card{background:#fff;border:1px solid #e3e3e3;border-radius:12px;padding:18px 18px 16px}
	.mfm-card .k{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:#8a8a8a;margin:0 0 8px}
	.mfm-card .v{font-size:26px;font-weight:700;color:#111;font-family:Georgia,serif}
	.mfm-card .s{font-size:12px;color:#8a8a8a;margin-top:4px}
	.mfm-cols{display:grid;grid-template-columns:1.4fr 1fr;gap:16px}
	.mfm-panel{background:#fff;border:1px solid #e3e3e3;border-radius:12px;padding:18px 20px}
	.mfm-panel h2{font-size:15px;margin:0 0 12px}
	.mfm-brand-row{display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid #f0f0f0;font-size:13px}
	.mfm-brand-row:last-child{border-bottom:0}
	.mfm-links a{display:inline-block;margin:0 10px 10px 0}
	.mfm-accent{color:#a3813f}
	@media(max-width:1100px){.mfm-grid{grid-template-columns:repeat(2,1fr)}.mfm-cols{grid-template-columns:1fr}}
	';
	wp_add_inline_style( 'common', $css );
}

/**
 * Collect lightweight store stats (guarded for environments without WooCommerce).
 */
function mf_manager_stats() {
	$stats = array(
		'orders30'  => 0,
		'revenue30' => 0.0,
		'products'  => 0,
		'on_sale'   => 0,
		'brands'    => array(),
	);

	if ( ! function_exists( 'wc_get_orders' ) ) {
		return $stats;
	}

	$since  = gmdate( 'Y-m-d H:i:s', strtotime( '-30 days' ) );
	$orders = wc_get_orders(
		array(
			'limit'        => -1,
			'status'       => array( 'wc-processing', 'wc-completed', 'wc-on-hold' ),
			'date_created' => '>' . $since,
			'return'       => 'objects',
		)
	);
	foreach ( $orders as $o ) {
		$stats['orders30']++;
		$stats['revenue30'] += (float) $o->get_total();
	}

	$products             = mf_get_products( array( 'limit' => -1 ) );
	$stats['products']    = count( $products );
	foreach ( $products as $p ) {
		if ( $p->is_on_sale() ) {
			$stats['on_sale']++;
		}
	}
	$stats['brands'] = mf_brand_counts( $products );

	return $stats;
}

/**
 * Dashboard page.
 */
function mf_manager_dashboard() {
	$s = mf_manager_stats();
	?>
	<div class="wrap mfm-wrap">
		<div class="mfm-head">
			<span class="mfm-logo">MARCA<b>FASHION</b></span>
			<span class="mfm-accent">MF Manager</span>
		</div>
		<p class="mfm-sub">Overzicht van je winkel, merken en snelkoppelingen.</p>

		<div class="mfm-grid">
			<div class="mfm-card"><p class="k">Bestellingen (30d)</p><div class="v"><?php echo (int) $s['orders30']; ?></div><p class="s">verwerkt, in behandeling &amp; on-hold</p></div>
			<div class="mfm-card"><p class="k">Omzet (30d)</p><div class="v"><?php echo esc_html( mf_eur( $s['revenue30'] ) ); ?></div><p class="s">laatste 30 dagen</p></div>
			<div class="mfm-card"><p class="k">Producten</p><div class="v"><?php echo (int) $s['products']; ?></div><p class="s">gepubliceerd</p></div>
			<div class="mfm-card"><p class="k">In de sale</p><div class="v"><?php echo (int) $s['on_sale']; ?></div><p class="s">met korting</p></div>
		</div>

		<div class="mfm-cols">
			<div class="mfm-panel">
				<h2>Top merken</h2>
				<?php
				if ( empty( $s['brands'] ) ) {
					echo '<p>Nog geen merkdata. Activeer WooCommerce en voeg producten toe.</p>';
				} else {
					$i = 0;
					foreach ( $s['brands'] as $brand => $count ) {
						if ( $i++ >= 10 ) {
							break;
						}
						echo '<div class="mfm-brand-row"><span>' . esc_html( $brand ) . '</span><span>' . (int) $count . ' items</span></div>';
					}
				}
				?>
			</div>
			<div class="mfm-panel">
				<h2>Snel naar</h2>
				<div class="mfm-links">
					<a class="button button-primary" href="<?php echo esc_url( admin_url( 'post-new.php?post_type=product' ) ); ?>">+ Nieuw product</a><br>
					<a class="button" href="<?php echo esc_url( admin_url( 'edit.php?post_type=product' ) ); ?>">Producten</a>
					<a class="button" href="<?php echo esc_url( admin_url( 'edit.php?post_type=shop_order' ) ); ?>">Bestellingen</a>
					<a class="button" href="<?php echo esc_url( admin_url( 'admin.php?page=mf-manager-settings' ) ); ?>">Instellingen</a>
					<a class="button" href="<?php echo esc_url( home_url( '/' ) ); ?>" target="_blank">Bekijk winkel</a>
				</div>
				<p class="s" style="margin-top:14px;color:#8a8a8a">Thema: Marca Fashion v<?php echo esc_html( MF_VERSION ); ?></p>
			</div>
		</div>
	</div>
	<?php
}

/**
 * Settings: register the option bag.
 */
add_action( 'admin_init', 'mf_manager_settings_init' );
function mf_manager_settings_init() {
	register_setting(
		'mf_settings_group',
		'mf_settings',
		array(
			'type'              => 'array',
			'sanitize_callback' => 'mf_manager_sanitize',
			'default'           => array(),
		)
	);
}

function mf_manager_sanitize( $input ) {
	$out = array();
	$out['free_ship']  = isset( $input['free_ship'] ) ? (float) $input['free_ship'] : 100;
	$out['whatsapp']   = isset( $input['whatsapp'] ) ? preg_replace( '/[^0-9]/', '', (string) $input['whatsapp'] ) : '';
	$out['trustpilot'] = isset( $input['trustpilot'] ) ? sanitize_text_field( $input['trustpilot'] ) : '4,8';
	$out['customers']  = isset( $input['customers'] ) ? sanitize_text_field( $input['customers'] ) : '1.000+';
	$out['hero_eyebrow'] = isset( $input['hero_eyebrow'] ) ? sanitize_text_field( $input['hero_eyebrow'] ) : '';
	$out['hero_sub']   = isset( $input['hero_sub'] ) ? sanitize_text_field( $input['hero_sub'] ) : '';
	$out['instagram']  = isset( $input['instagram'] ) ? esc_url_raw( $input['instagram'] ) : '';
	$out['tiktok']     = isset( $input['tiktok'] ) ? esc_url_raw( $input['tiktok'] ) : '';
	return $out;
}

/**
 * Settings page.
 */
function mf_manager_settings_page() {
	?>
	<div class="wrap mfm-wrap">
		<div class="mfm-head">
			<span class="mfm-logo">MARCA<b>FASHION</b></span>
			<span class="mfm-accent">Instellingen</span>
		</div>
		<p class="mfm-sub">Teksten en winkelinstellingen die het thema gebruikt.</p>

		<form method="post" action="options.php">
			<?php settings_fields( 'mf_settings_group' ); ?>
			<div class="mfm-panel">
				<table class="form-table" role="presentation">
					<tr>
						<th scope="row"><label for="mf_free_ship">Gratis verzending vanaf (€)</label></th>
						<td><input name="mf_settings[free_ship]" id="mf_free_ship" type="number" step="1" value="<?php echo esc_attr( mf_opt( 'free_ship', 100 ) ); ?>" class="small-text"></td>
					</tr>
					<tr>
						<th scope="row"><label for="mf_whatsapp">WhatsApp nummer</label></th>
						<td><input name="mf_settings[whatsapp]" id="mf_whatsapp" type="text" value="<?php echo esc_attr( mf_opt( 'whatsapp', '31634433484' ) ); ?>" class="regular-text" placeholder="316..."><p class="description">Internationaal formaat zonder +, bijv. 31634433484.</p></td>
					</tr>
					<tr>
						<th scope="row"><label for="mf_trustpilot">Trustpilot score</label></th>
						<td><input name="mf_settings[trustpilot]" id="mf_trustpilot" type="text" value="<?php echo esc_attr( mf_opt( 'trustpilot', '4,8' ) ); ?>" class="small-text"></td>
					</tr>
					<tr>
						<th scope="row"><label for="mf_customers">Aantal tevreden klanten (label)</label></th>
						<td><input name="mf_settings[customers]" id="mf_customers" type="text" value="<?php echo esc_attr( mf_opt( 'customers', '1.000+' ) ); ?>" class="small-text"></td>
					</tr>
					<tr>
						<th scope="row"><label for="mf_hero_eyebrow">Hero eyebrow</label></th>
						<td><input name="mf_settings[hero_eyebrow]" id="mf_hero_eyebrow" type="text" value="<?php echo esc_attr( mf_opt( 'hero_eyebrow', 'Nieuwe collectie · Winter 2026' ) ); ?>" class="regular-text"></td>
					</tr>
					<tr>
						<th scope="row"><label for="mf_hero_sub">Hero subtekst</label></th>
						<td><input name="mf_settings[hero_sub]" id="mf_hero_sub" type="text" value="<?php echo esc_attr( mf_opt( 'hero_sub', 'Ontdek de nieuwste premium collectie, met gratis verzending vanaf € 100.' ) ); ?>" class="large-text"></td>
					</tr>
					<tr>
						<th scope="row"><label for="mf_instagram">Instagram URL</label></th>
						<td><input name="mf_settings[instagram]" id="mf_instagram" type="url" value="<?php echo esc_attr( mf_opt( 'instagram', '' ) ); ?>" class="regular-text" placeholder="https://instagram.com/..."></td>
					</tr>
					<tr>
						<th scope="row"><label for="mf_tiktok">TikTok URL</label></th>
						<td><input name="mf_settings[tiktok]" id="mf_tiktok" type="url" value="<?php echo esc_attr( mf_opt( 'tiktok', '' ) ); ?>" class="regular-text" placeholder="https://tiktok.com/@..."></td>
					</tr>
				</table>
			</div>
			<?php submit_button( 'Opslaan' ); ?>
		</form>
	</div>
	<?php
}
