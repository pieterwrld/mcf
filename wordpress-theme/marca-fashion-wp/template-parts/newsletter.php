<?php
/**
 * Newsletter section.
 *
 * @package Marca_Fashion
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}
?>
<section class="sec-tight news">
	<div class="wrap">
		<div class="news-inner rv" data-mf-news-inline>
			<h2>Als eerste bij de drops</h2>
			<p>Schrijf je in en ontvang 10% korting op je eerste bestelling.</p>
			<form class="news-form" data-mf-news-inline-form>
				<input type="email" required placeholder="Jouw e-mailadres" aria-label="E-mailadres">
				<button type="submit" class="btn btn-dark">Inschrijven</button>
			</form>
			<div class="news-done" data-mf-news-inline-done style="display:none">Bedankt! Check je inbox voor je kortingscode.</div>
			<p class="news-privacy">Door je in te schrijven ga je akkoord met ons privacybeleid. Afmelden kan altijd.</p>
		</div>
	</div>
</section>
