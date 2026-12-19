<?php
/**
 * Built-in SEO: meta titles, descriptions, canonical, robots, Open Graph / Twitter cards.
 * Each page, post, service, project and job has an "SEO & GEO" box (inc/metaboxes.php).
 * If Yoast, Rank Math, AIOSEO, SEOPress or The SEO Framework is active, this module steps aside
 * (structured data from inc/schema.php that those plugins don't produce is still added).
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

function bimally_seo_plugin_active() {
	return defined( 'WPSEO_VERSION' ) || class_exists( 'RankMath' ) || defined( 'AIOSEO_VERSION' ) || defined( 'SEOPRESS_VERSION' ) || defined( 'THE_SEO_FRAMEWORK_VERSION' );
}

/** Plain-text summary of a post for descriptions. */
function bimally_auto_description( $post ) {
	$post = get_post( $post );
	if ( ! $post ) {
		return '';
	}
	if ( has_excerpt( $post ) ) {
		$text = $post->post_excerpt;
	} else {
		$html = preg_replace( '#<(script|style|header|nav)[^>]*>.*?</\1>#si', ' ', $post->post_content );
		$text = wp_strip_all_tags( strip_shortcodes( $html ) );
	}
	$text = trim( preg_replace( '/\s+/', ' ', $text ) );
	return mb_strlen( $text ) > 158 ? rtrim( mb_substr( $text, 0, 155 ), ' ,.;:' ) . '…' : $text;
}

/** Final meta title for the current view. */
function bimally_meta_title() {
	$site = get_bloginfo( 'name' );
	if ( is_singular() ) {
		$t = get_post_meta( get_queried_object_id(), '_bimally_title', true );
		if ( $t ) {
			return $t;
		}
		if ( is_front_page() ) {
			return $site . ' | ' . get_bloginfo( 'description' );
		}
		$suffix = array( 'bim_service' => ' Services UAE', 'bim_job' => ' Job in the UAE', 'bim_project' => ' | BIM Project' );
		$type   = get_post_type();
		return single_post_title( '', false ) . ( 'bim_job' === $type ? ' — BIM Job, ' . ( get_post_meta( get_the_ID(), '_job_location', true ) ?: 'UAE' ) : '' ) . ' | ' . $site;
	}
	if ( is_home() ) {
		$pfp = (int) get_option( 'page_for_posts' );
		$t   = $pfp ? get_post_meta( $pfp, '_bimally_title', true ) : '';
		return $t ? $t : 'BIM Insights: Staffing, Coordination & Delivery in the UAE | ' . $site;
	}
	if ( is_category() || is_tag() || is_tax() ) {
		return single_term_title( '', false ) . ' | BIM Insights | ' . $site;
	}
	if ( is_search() ) {
		return sprintf( 'Search results for "%s" | %s', get_search_query(), $site );
	}
	if ( is_404() ) {
		return 'Page not found | ' . $site;
	}
	return wp_get_document_title();
}

function bimally_meta_description() {
	if ( is_singular() ) {
		$d = get_post_meta( get_queried_object_id(), '_bimally_desc', true );
		return $d ? $d : bimally_auto_description( get_queried_object_id() );
	}
	if ( is_home() ) {
		$pfp = (int) get_option( 'page_for_posts' );
		$d   = $pfp ? get_post_meta( $pfp, '_bimally_desc', true ) : '';
		return $d ? $d : 'Practical BIM insights from BIM Ally in Dubai: staffing models, coordination, BIM management, Scan-to-BIM and MEP delivery across the UAE and GCC.';
	}
	if ( is_category() || is_tag() || is_tax() ) {
		$d = wp_strip_all_tags( term_description() );
		return $d ? $d : sprintf( 'BIM Ally articles about %s for UAE and GCC construction teams.', single_term_title( '', false ) );
	}
	return get_bloginfo( 'description' );
}

function bimally_meta_image() {
	if ( is_singular() ) {
		$id = get_queried_object_id();
		$og = get_post_meta( $id, '_bimally_og', true );
		if ( $og ) {
			return $og;
		}
		if ( has_post_thumbnail( $id ) ) {
			return get_the_post_thumbnail_url( $id, 'bimally-wide' );
		}
		$u = get_post_meta( $id, '_bimally_image_url', true );
		if ( $u ) {
			return $u;
		}
	}
	return bimally_opt( 'default_og' );
}

if ( ! bimally_seo_plugin_active() ) {

	add_filter( 'pre_get_document_title', function () {
		return bimally_meta_title();
	}, 20 );

	add_filter( 'wp_robots', function ( $robots ) {
		$robots['max-image-preview'] = 'large';
		$robots['max-snippet']       = '-1';
		if ( is_search() || is_404() || ( is_singular() && get_post_meta( get_queried_object_id(), '_bimally_noindex', true ) ) ) {
			$robots['noindex'] = true;
			$robots['follow']  = true;
		}
		return $robots;
	} );

	add_action( 'wp_head', function () {
		$title = bimally_meta_title();
		$desc  = bimally_meta_description();
		$img   = bimally_meta_image();
		$url   = is_singular() ? wp_get_canonical_url() : ( is_home() || is_archive() ? get_pagenum_link( max( 1, get_query_var( 'paged' ) ) ) : home_url( add_query_arg( array() ) ) );
		$type  = is_singular( 'post' ) ? 'article' : 'website';

		echo "\n<!-- BIM Ally SEO -->\n";
		if ( $desc ) {
			echo '<meta name="description" content="' . esc_attr( $desc ) . '">' . "\n";
		}
		if ( ! is_singular() && ( is_home() || is_archive() ) ) {
			echo '<link rel="canonical" href="' . esc_url( $url ) . '">' . "\n";
		}
		echo '<link rel="alternate" hreflang="en-ae" href="' . esc_url( $url ) . '">' . "\n";
		echo '<link rel="alternate" hreflang="x-default" href="' . esc_url( $url ) . '">' . "\n";
		$og = array(
			'og:locale'      => str_replace( '-', '_', get_bloginfo( 'language' ) ),
			'og:type'        => $type,
			'og:site_name'   => get_bloginfo( 'name' ),
			'og:title'       => $title,
			'og:description' => $desc,
			'og:url'         => $url,
			'og:image'       => $img,
			'og:image:alt'   => $title,
		);
		foreach ( $og as $k => $v ) {
			if ( $v ) {
				echo '<meta property="' . esc_attr( $k ) . '" content="' . esc_attr( $v ) . '">' . "\n";
			}
		}
		if ( 'article' === $type ) {
			echo '<meta property="article:published_time" content="' . esc_attr( get_the_date( 'c' ) ) . '">' . "\n";
			echo '<meta property="article:modified_time" content="' . esc_attr( get_the_modified_date( 'c' ) ) . '">' . "\n";
		}
		echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
		echo '<meta name="twitter:title" content="' . esc_attr( $title ) . '">' . "\n";
		if ( $desc ) {
			echo '<meta name="twitter:description" content="' . esc_attr( $desc ) . '">' . "\n";
		}
		if ( $img ) {
			echo '<meta name="twitter:image" content="' . esc_url( $img ) . '">' . "\n";
		}
	}, 2 );
}

add_action( 'wp_head', function () {
	echo '<meta name="theme-color" content="#0f1c26">' . "\n";
}, 3 );

/**
 * Accessibility + image SEO: make sure every <img> in content has an alt attribute.
 * Media-library images use their alt text; anything still missing gets a descriptive fallback.
 */
add_filter( 'the_content', 'bimally_ensure_alts', 30 );
function bimally_ensure_alts( $html ) {
	if ( false === strpos( $html, '<img' ) ) {
		return $html;
	}
	$fallback = esc_attr( get_the_title() . ' — ' . get_bloginfo( 'name' ) );
	return preg_replace_callback( '/<img\b[^>]*>/i', function ( $m ) use ( $fallback ) {
		$tag = $m[0];
		if ( preg_match( '/\balt\s*=\s*"[^"]+"/i', $tag ) ) {
			return $tag;
		}
		$alt = $fallback;
		if ( preg_match( '/wp-image-(\d+)/', $tag, $id ) ) {
			$a = get_post_meta( (int) $id[1], '_wp_attachment_image_alt', true );
			if ( $a ) {
				$alt = esc_attr( $a );
			}
		}
		$tag = preg_replace( '/\balt\s*=\s*"\s*"/i', '', $tag );
		return preg_replace( '/<img\b/i', '<img alt="' . $alt . '"', $tag, 1 );
	}, $html );
}

/* Default alt text for newly uploaded images (from the file title) so nothing is left blank. */
add_action( 'add_attachment', function ( $id ) {
	if ( wp_attachment_is_image( $id ) && ! get_post_meta( $id, '_wp_attachment_image_alt', true ) ) {
		$t = get_the_title( $id );
		update_post_meta( $id, '_wp_attachment_image_alt', ucfirst( trim( preg_replace( '/[-_]+/', ' ', $t ) ) ) );
	}
} );
