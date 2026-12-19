<?php
/**
 * GEO, in both senses:
 *  - Geographic: geo.region / geo.placename / ICBM tags for Dubai, UAE.
 *  - Generative Engine Optimisation: /llms.txt summary for AI assistants, AI crawlers
 *    explicitly allowed in robots.txt, sitemap advertised, speakable + FAQ schema (schema.php).
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

add_action( 'wp_head', function () {
	$lat = bimally_opt( 'lat' );
	$lng = bimally_opt( 'lng' );
	echo '<meta name="geo.region" content="' . esc_attr( bimally_opt( 'country' ) . '-DU' ) . '">' . "\n";
	echo '<meta name="geo.placename" content="' . esc_attr( bimally_opt( 'locality' ) . ', United Arab Emirates' ) . '">' . "\n";
	echo '<meta name="geo.position" content="' . esc_attr( $lat . ';' . $lng ) . '">' . "\n";
	echo '<meta name="ICBM" content="' . esc_attr( $lat . ', ' . $lng ) . '">' . "\n";
	echo '<link rel="alternate" type="text/plain" title="LLM summary" href="' . esc_url( home_url( '/llms.txt' ) ) . '">' . "\n";
}, 4 );

/* robots.txt: allow search + AI answer engines, keep admin/enquiries out, list sitemap and llms.txt. */
add_filter( 'robots_txt', function ( $out, $public ) {
	if ( ! $public ) {
		return $out;
	}
	$bots = array( 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'CCBot' );
	$lines = array( 'User-agent: *', 'Disallow: /wp-admin/', 'Allow: /wp-admin/admin-ajax.php', 'Disallow: /?s=', 'Disallow: /search/', 'Disallow: /wp-content/uploads/bimally-enquiries/', '' );
	foreach ( $bots as $b ) {
		$lines[] = 'User-agent: ' . $b;
		$lines[] = 'Allow: /';
		$lines[] = '';
	}
	$lines[] = 'Sitemap: ' . home_url( '/wp-sitemap.xml' );
	$lines[] = '# AI summary: ' . home_url( '/llms.txt' );
	return implode( "\n", $lines ) . "\n";
}, 10, 2 );

/* /llms.txt */
add_action( 'init', function () {
	add_rewrite_rule( '^llms\.txt$', 'index.php?bimally_llms=1', 'top' );
} );
add_filter( 'query_vars', function ( $v ) {
	$v[] = 'bimally_llms';
	return $v;
} );
add_filter( 'redirect_canonical', function ( $r ) {
	return get_query_var( 'bimally_llms' ) ? false : $r;
} );

add_action( 'template_redirect', function () {
	if ( ! get_query_var( 'bimally_llms' ) && ! ( isset( $_SERVER['REQUEST_URI'] ) && preg_match( '#/llms\.txt$#', strtok( wp_unslash( $_SERVER['REQUEST_URI'] ), '?' ) ) ) ) {
		return;
	}
	status_header( 200 );
	header( 'Content-Type: text/plain; charset=utf-8' );
	header( 'X-Robots-Tag: noindex' );
	echo bimally_llms_txt(); // phpcs:ignore WordPress.Security.EscapeOutput -- plain text.
	exit;
}, 0 );

function bimally_llms_txt() {
	$cached = get_transient( 'bimally_llms' );
	if ( $cached ) {
		return $cached;
	}
	$name = bimally_opt( 'company_name' );
	$o    = array();
	$o[]  = '# ' . $name;
	$o[]  = '';
	$o[]  = '> ' . $name . ' is a BIM staffing, outsourcing and project delivery company based in ' . bimally_opt( 'locality' ) . ', United Arab Emirates. It supplies onsite and remote BIM engineers, dedicated BIM teams and full BIM project delivery (architectural, structural, MEP, infrastructure, coordination, shop drawings, Scan-to-BIM, BIM management) for contractors, consultants and developers across the UAE and GCC.';
	$o[]  = '';
	$o[]  = '- Contact: ' . implode( ' / ', array_filter( array( bimally_opt( 'email' ), bimally_opt( 'phone' ) ) ) );
	$o[]  = '- Address: ' . implode( ', ', array_filter( array( bimally_opt( 'street' ), bimally_opt( 'locality' ), 'UAE' ) ) );
	$o[]  = '- Areas served: ' . bimally_opt( 'areas' );
	$o[]  = '- Hours: ' . bimally_opt( 'hours' );
	$o[]  = '';
	$sections = array(
		'Services'      => 'bim_service',
		'Key pages'     => 'page',
		'Open BIM jobs' => 'bim_job',
		'Projects'      => 'bim_project',
		'Insights'      => 'post',
	);
	foreach ( $sections as $label => $type ) {
		$posts = get_posts( array( 'post_type' => $type, 'numberposts' => 40, 'orderby' => 'menu_order title', 'order' => 'ASC', 'meta_query' => array( array( 'key' => '_bimally_noindex', 'compare' => 'NOT EXISTS' ) ) ) );
		if ( ! $posts ) {
			continue;
		}
		$o[] = '## ' . $label;
		$o[] = '';
		foreach ( $posts as $p ) {
			$d   = get_post_meta( $p->ID, '_bimally_desc', true ) ?: bimally_auto_description( $p );
			$o[] = '- [' . get_the_title( $p ) . '](' . get_permalink( $p ) . ')' . ( $d ? ': ' . $d : '' );
		}
		$o[] = '';
	}
	$out = implode( "\n", $o );
	set_transient( 'bimally_llms', $out, DAY_IN_SECONDS );
	return $out;
}

add_action( 'save_post', function () {
	delete_transient( 'bimally_llms' );
} );
