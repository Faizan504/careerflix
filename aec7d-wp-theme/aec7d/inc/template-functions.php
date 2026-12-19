<?php
/**
 * Template helpers: link placeholders, hero, breadcrumbs, content filters.
 *
 * Imported content stores internal links as {{url:slug}}, {{home}} and {{theme}}
 * placeholders. They are resolved on output, so links keep working if the site
 * URL or permalink structure changes.
 *
 * @package AEC7D
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * URL for an AEC7D slug (page, service, project or post), with a safe fallback.
 */
function aec7d_url( $slug ) {
	static $cache = array();
	$slug = sanitize_title( $slug );
	if ( isset( $cache[ $slug ] ) ) {
		return $cache[ $slug ];
	}
	$url = '';
	if ( 'insights' === $slug && get_option( 'page_for_posts' ) ) {
		$url = get_permalink( (int) get_option( 'page_for_posts' ) );
	}
	if ( ! $url ) {
		$found = get_posts(
			array(
				'name'             => $slug,
				'post_type'        => array( 'page', 'aec_service', 'aec_project', 'post' ),
				'post_status'      => 'publish',
				'posts_per_page'   => 1,
				'fields'           => 'ids',
				'no_found_rows'    => true,
				'suppress_filters' => false,
			)
		);
		if ( $found ) {
			$url = get_permalink( $found[0] );
		}
	}
	if ( ! $url ) {
		$url = home_url( '/' . $slug . '/' );
	}
	$cache[ $slug ] = $url;
	return $url;
}

/**
 * Replace placeholders in stored HTML.
 */
function aec7d_resolve( $html ) {
	if ( false === strpos( $html, '{{' ) ) {
		return $html;
	}
	$html = str_replace( array( '{{home}}', '{{theme}}' ), array( esc_url( home_url( '/' ) ), esc_url( AEC7D_URI ) ), $html );
	return preg_replace_callback(
		'/\{\{url:([a-z0-9-]+)\}\}/',
		function ( $m ) {
			return esc_url( aec7d_url( $m[1] ) );
		},
		$html
	);
}

/**
 * Print a stored theme part (header, footer, home) with placeholders resolved.
 */
function aec7d_part( $name ) {
	$file = AEC7D_DIR . '/parts/' . $name . '.html';
	if ( ! file_exists( $file ) ) {
		return;
	}
	$html = aec7d_resolve( file_get_contents( $file ) ); // phpcs:ignore WordPress.WP.AlternativeFunctions.file_get_contents_file_get_contents
	if ( 'header' === $name && has_custom_logo() ) {
		$logo = wp_get_attachment_image( get_theme_mod( 'custom_logo' ), 'full', false, array( 'alt' => get_bloginfo( 'name' ) . ' logo' ) );
		$html = preg_replace( '#<img src="[^"]*aec7d-logo-white\.png"[^>]*>#', $logo, $html, 1 );
	}
	$html = aec7d_prepare_forms( $html );
	echo $html; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- theme-owned markup.
}

/**
 * Post ID whose AEC7D fields describe the current view.
 */
function aec7d_context_id() {
	if ( is_front_page() ) {
		return (int) get_option( 'page_on_front' );
	}
	if ( is_home() ) {
		return (int) get_option( 'page_for_posts' );
	}
	if ( is_singular() ) {
		return (int) get_queried_object_id();
	}
	return 0;
}

function aec7d_meta( $id, $key ) {
	return $id ? (string) get_post_meta( $id, '_aec7d_' . $key, true ) : '';
}

/**
 * Allowed inline HTML for headings.
 */
function aec7d_inline_kses( $html ) {
	return wp_kses( $html, array( 'em' => array(), 'br' => array(), 'b' => array(), 'strong' => array() ) );
}

/**
 * Breadcrumb trail as array of [name, url].
 */
function aec7d_crumbs( $id ) {
	$trail  = array();
	$stored = $id ? get_post_meta( $id, '_aec7d_crumbs', true ) : '';
	$stored = $stored ? json_decode( $stored, true ) : null;
	if ( is_array( $stored ) && $stored ) {
		foreach ( $stored as $c ) {
			$trail[] = array( $c[0], aec7d_url( $c[1] ) );
		}
		$trail[ count( $trail ) - 1 ][1] = $id ? get_permalink( $id ) : '';
		return $trail;
	}
	if ( is_search() ) {
		return array( array( __( 'Search', 'aec7d' ), '' ) );
	}
	if ( is_404() ) {
		return array( array( __( 'Page not found', 'aec7d' ), '' ) );
	}
	if ( is_archive() ) {
		return array( array( wp_strip_all_tags( get_the_archive_title() ), '' ) );
	}
	if ( ! $id ) {
		return $trail;
	}
	$type = get_post_type( $id );
	if ( 'post' === $type ) {
		$trail[] = array( __( 'Insights', 'aec7d' ), aec7d_url( 'insights' ) );
	} elseif ( 'aec_service' === $type ) {
		$trail[] = array( __( 'BIM Services', 'aec7d' ), aec7d_url( 'bim-services-dubai' ) );
	} elseif ( 'aec_project' === $type ) {
		$trail[] = array( __( 'Projects', 'aec7d' ), aec7d_url( 'projects' ) );
	} else {
		foreach ( array_reverse( get_post_ancestors( $id ) ) as $a ) {
			$trail[] = array( get_the_title( $a ), get_permalink( $a ) );
		}
	}
	$trail[] = array( get_the_title( $id ), get_permalink( $id ) );
	return $trail;
}

/**
 * Hero banner for inner pages.
 */
function aec7d_hero( $id = 0, $args = array() ) {
	$title   = $id ? get_the_title( $id ) : '';
	$h1      = $args['h1'] ?? ( aec7d_meta( $id, 'h1' ) ? aec7d_meta( $id, 'h1' ) : esc_html( $title ) );
	$kicker  = $args['kicker'] ?? ( aec7d_meta( $id, 'kicker' ) ? aec7d_meta( $id, 'kicker' ) : '' );
	$lead    = $args['lead'] ?? ( aec7d_meta( $id, 'lead' ) ? aec7d_meta( $id, 'lead' ) : ( $id && has_excerpt( $id ) ? get_the_excerpt( $id ) : '' ) );
	$summary = $args['summary'] ?? aec7d_meta( $id, 'summary' );
	$img     = aec7d_meta( $id, 'hero_img' );
	if ( ! $img && $id && has_post_thumbnail( $id ) ) {
		$img = get_the_post_thumbnail_url( $id, 'full' );
	}
	if ( ! $img ) {
		$img = 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1600&q=80';
	}
	$cta = $args['cta'] ?? aec7d_meta( $id, 'hero_cta' );
	if ( '' === $cta ) {
		$cta = '<a href="' . esc_url( aec7d_url( 'contact' ) ) . '" class="btn btn-or">' . esc_html__( 'Request BIM Proposal', 'aec7d' ) . ' <i class="ph ph-arrow-right"></i></a><a href="' . esc_url( aec7d_url( 'hire-bim-engineers-uae' ) ) . '" class="btn btn-ol">' . esc_html__( 'Hire BIM Engineers', 'aec7d' ) . '</a>';
	}
	$crumbs  = aec7d_crumbs( $id );
	$alt     = wp_strip_all_tags( $h1 );
	?>
	<section class="ph-hero">
		<div class="bg"><img src="<?php echo esc_url( $img ); ?>" alt="<?php echo esc_attr( $alt ); ?>" fetchpriority="high" width="1600" height="900"></div>
		<div class="w">
			<nav aria-label="<?php esc_attr_e( 'Breadcrumb', 'aec7d' ); ?>"><ol class="bc">
				<li><a href="<?php echo esc_url( home_url( '/' ) ); ?>"><?php esc_html_e( 'Home', 'aec7d' ); ?></a></li>
				<?php
				$n = count( $crumbs );
				foreach ( $crumbs as $i => $c ) {
					if ( $i === $n - 1 ) {
						echo '<li aria-current="page">' . esc_html( $c[0] ) . '</li>';
					} else {
						echo '<li><a href="' . esc_url( $c[1] ) . '">' . esc_html( $c[0] ) . '</a></li>';
					}
				}
				?>
			</ol></nav>
			<?php if ( $kicker ) : ?><span class="kicker mono"><b></b> <?php echo esc_html( $kicker ); ?></span><?php endif; ?>
			<h1><?php echo aec7d_inline_kses( $h1 ); // phpcs:ignore ?></h1>
			<?php if ( $lead ) : ?><p class="lead"><?php echo esc_html( wp_strip_all_tags( $lead ) ); ?></p><?php endif; ?>
			<div class="ctas"><?php echo wp_kses_post( aec7d_resolve( $cta ) ); ?></div>
			<?php if ( $summary ) : ?><div class="tldr" data-r><b><?php esc_html_e( 'In short:', 'aec7d' ); ?></b> <?php echo esc_html( $summary ); ?></div><?php endif; ?>
		</div>
	</section>
	<?php
}

/**
 * Standard call-to-action band.
 */
function aec7d_cta_band( $heading = '', $text = '' ) {
	$heading = $heading ? $heading : __( 'Ready to discuss your project?', 'aec7d' );
	$text    = $text ? $text : __( 'Send your drawings, BEP or resource requirement. Our Dubai team usually replies within one working day.', 'aec7d' );
	?>
	<section class="cta-band"><div class="w"><div data-r><h2><?php echo esc_html( $heading ); ?></h2><p><?php echo esc_html( $text ); ?></p></div>
	<div class="ctas" data-r><a href="<?php echo esc_url( aec7d_url( 'contact' ) ); ?>" class="btn btn-or"><?php esc_html_e( 'Request BIM Proposal', 'aec7d' ); ?> <i class="ph ph-arrow-right"></i></a><a href="<?php echo esc_url( aec7d_url( 'hire-bim-engineers-uae' ) ); ?>" class="btn btn-ol"><?php esc_html_e( 'Hire BIM Engineers', 'aec7d' ); ?></a></div></div></section>
	<?php
}

/**
 * Content filters: resolve placeholders, wire forms, guarantee image alt text.
 */
function aec7d_filter_content( $content ) {
	$content = aec7d_resolve( $content );
	$content = aec7d_prepare_forms( $content );
	return aec7d_ensure_alt( $content, get_the_title() );
}
add_filter( 'the_content', 'aec7d_filter_content', 20 );

/**
 * Add alt text to any <img> that has none (uses the post title as context).
 */
function aec7d_ensure_alt( $html, $fallback ) {
	return preg_replace_callback(
		'/<img\b(?![^>]*\balt=)([^>]*)>/i',
		function ( $m ) use ( $fallback ) {
			return '<img alt="' . esc_attr( wp_strip_all_tags( $fallback ) ) . '"' . $m[1] . '>';
		},
		$html
	);
}

/**
 * Media library images: fall back to attachment title, then parent title, for alt text.
 */
function aec7d_attachment_alt( $attr, $attachment ) {
	if ( empty( $attr['alt'] ) ) {
		$alt = get_the_title( $attachment );
		if ( ! $alt && $attachment->post_parent ) {
			$alt = get_the_title( $attachment->post_parent );
		}
		$attr['alt'] = wp_strip_all_tags( $alt );
	}
	return $attr;
}
add_filter( 'wp_get_attachment_image_attributes', 'aec7d_attachment_alt', 10, 2 );

/**
 * Card image for listings (featured image, else hero image).
 */
function aec7d_card_image( $id, $alt = '' ) {
	$alt = $alt ? $alt : ( get_post_meta( $id, '_aec7d_thumb_alt', true ) ? get_post_meta( $id, '_aec7d_thumb_alt', true ) : get_the_title( $id ) );
	if ( has_post_thumbnail( $id ) ) {
		return get_the_post_thumbnail( $id, 'large', array( 'alt' => $alt, 'loading' => 'lazy' ) );
	}
	$src = aec7d_meta( $id, 'hero_img' );
	if ( ! $src ) {
		return '';
	}
	$src = preg_replace( '/w=\d+/', 'w=900', $src );
	return '<img src="' . esc_url( $src ) . '" alt="' . esc_attr( wp_strip_all_tags( $alt ) ) . '" loading="lazy" width="900" height="600">';
}

/**
 * Body classes.
 */
function aec7d_body_class( $classes ) {
	$classes[] = 'aec7d';
	return $classes;
}
add_filter( 'body_class', 'aec7d_body_class' );

/**
 * New uploads get alt text straight away (from the file title), so no image is ever published without one.
 */
function aec7d_upload_alt( $post_id ) {
	if ( wp_attachment_is_image( $post_id ) && ! get_post_meta( $post_id, '_wp_attachment_image_alt', true ) ) {
		$alt = ucwords( trim( preg_replace( '/[-_]+|\s+/', ' ', preg_replace( '/\.[a-z0-9]+$/i', '', get_the_title( $post_id ) ) ) ) );
		update_post_meta( $post_id, '_wp_attachment_image_alt', sanitize_text_field( $alt ) );
	}
}
add_action( 'add_attachment', 'aec7d_upload_alt' );
