# Marca Fashion, WordPress theme

A premium WooCommerce theme for Marca Fashion. It carries the same brand design as the
reference build (gold/paper palette, EB Garamond + Jost), a custom **MF Manager** admin
dashboard, an editorial homepage, a filterable shop, and a conversion focused product page.

> This repository **is** the theme: `style.css`, `functions.php` and the templates live at
> the root, so you can drop the folder straight into `wp-content/themes/` or let the
> included GitHub Action deploy it to Hostinger on every push.

## Requirements

- WordPress 6.3+
- WooCommerce 8.0+
- PHP 8.0+

## Install (quick)

1. Zip this folder (or use the provided zip) and upload it under
   **WP Admin > Appearance > Themes > Add New > Upload Theme**, then **Activate**.
2. Install and activate **WooCommerce**, run its setup wizard, and import/add your products.
3. **Settings > Reading**: set *Your homepage displays* to a static page (any page) so
   `front-page.php` renders the Marca homepage. Set the WooCommerce **Shop** page under
   *WooCommerce > Settings > Products*.
4. Open **MF Manager** in the admin sidebar to see store stats and edit the theme settings
   (free shipping threshold, WhatsApp number, Trustpilot score, hero texts, socials).

## What is included

| Area | File(s) |
| --- | --- |
| Homepage sections | `front-page.php`, `template-parts/*` (hero video, trust, shop, categories, why, reviews, brands, carousels, editorial, newsletter) |
| Product page | `single-product.php` (PostNL strip, USP grid, accordions, cross-sell, sticky mobile cart) |
| Collection / shop | `archive-product.php` |
| Cart / checkout / account | `woocommerce.php` |
| Header + drawer + search | `header.php` |
| Footer + WhatsApp + popup | `footer.php` |
| Admin dashboard | `inc/mf-manager.php` |
| Brand logic, product cards, helpers | `inc/helpers.php` |
| WooCommerce hooks, pay badges, icons | `inc/woocommerce.php` |
| Styles | `assets/css/marca.css` |
| Interactions | `assets/js/marca.js` |
| Media | `assets/hero` (hero video + stills), `assets/over`, `assets/why`, `assets/cats`, `assets/brand` |

## MF Manager

A top-level admin menu (**MF Manager**) with:

- **Dashboard**: orders and revenue over the last 30 days, product and sale counts, a top
  brands breakdown, and quick links.
- **Instellingen**: free shipping threshold, WhatsApp number, Trustpilot score, customer
  count label, hero eyebrow + subtext, and Instagram / TikTok URLs. The theme reads these
  live, so editing them updates the storefront.

## Notes on data

Products, prices, images, categories and the cart all come from **WooCommerce** at runtime.
Brands are detected from the product name (see `mf_brand_from_name()` in `inc/helpers.php`);
adjust that map if you add new houses. Display categories (Sneakers / Kleding / Jassen /
Accessoires) are inferred from each product's WooCommerce categories and name.

The "Shop per merk" wall uses clean typographic wordmarks. Drop real logo images into
`assets/brands/` and swap the markup in `template-parts/brands.php` if you want image logos.

## Local development

There is no build step. Edit PHP/CSS/JS directly and refresh. To lint PHP:

```bash
find . -name '*.php' -not -path './node_modules/*' -print0 | xargs -0 -n1 php -l
```

## Deploy

See **DEPLOY.md** for the Hostinger SSH auto-deploy (GitHub Action) and the manual
`deploy.sh` script.
