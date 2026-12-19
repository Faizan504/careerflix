<?php
/**
 * 404.
 *
 * @package BIM_Ally
 */

get_header();
?>
<header class="phero short" style="min-height:80vh;display:flex;align-items:center"><div class="phero-grid"></div><div class="wrap phero-inner"><div>
	<p class="mono hero-in" style="color:var(--clay)">ERROR 404 · ELEMENT NOT FOUND IN MODEL</p>
	<h1 class="hero-in"><?php echo wp_kses_post( __( 'This page has <em>clashed</em> with nothing.', 'bim-ally' ) ); ?></h1>
	<p class="lead hero-in"><?php esc_html_e( 'The link may be old, or the page has moved. Try one of these instead.', 'bim-ally' ); ?></p>
	<div class="ctas hero-in">
		<a class="btn btn-primary" href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Back to home', 'bim-ally' ); ?> <?php echo bimally_i( 'home' ); // phpcs:ignore ?></a>
		<a class="btn btn-ghost" href="<?php echo esc_url( home_url( '/bim-services/' ) ); ?>"><?php esc_html_e( 'BIM services', 'bim-ally' ); ?></a>
		<a class="btn btn-ghost" href="<?php echo esc_url( home_url( '/contact/' ) ); ?>"><?php esc_html_e( 'Contact', 'bim-ally' ); ?></a>
	</div>
	<div class="hero-in" style="margin-top:2rem;max-width:30rem"><?php get_search_form(); ?></div>
	<p class="hand hero-in" style="font-size:1.6rem;margin-top:2rem">we'd have caught this in coordination.</p>
</div></div></header>
<?php
get_footer();
