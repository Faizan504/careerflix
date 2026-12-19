<?php
/**
 * Theme supports, post types, taxonomies, menus and assets.
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

add_action( 'after_setup_theme', function () {
	load_theme_textdomain( 'bim-ally', BIMALLY_DIR . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'automatic-feed-links' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script', 'navigation-widgets' ) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'custom-logo', array( 'height' => 72, 'width' => 72, 'flex-width' => true ) );
	add_image_size( 'bimally-card', 800, 520, true );
	add_image_size( 'bimally-wide', 1600, 900, true );
	register_nav_menus( array(
		'primary'          => __( 'Primary menu', 'bim-ally' ),
		'footer_services'  => __( 'Footer: Services', 'bim-ally' ),
		'footer_staffing'  => __( 'Footer: Staffing & delivery', 'bim-ally' ),
		'footer_company'   => __( 'Footer: Company', 'bim-ally' ),
	) );
} );

/* ---------- Post types ---------- */
add_action( 'init', function () {
	$common = array( 'public' => true, 'show_in_rest' => true, 'menu_position' => 21 );

	register_post_type( 'bim_service', $common + array(
		'labels'       => bimally_labels( 'BIM Service', 'BIM Services' ),
		'menu_icon'    => 'dashicons-building',
		'has_archive'  => false,
		'rewrite'      => array( 'slug' => 'bim-services', 'with_front' => false ),
		'supports'     => array( 'title', 'editor', 'excerpt', 'thumbnail', 'custom-fields', 'revisions', 'page-attributes' ),
	) );

	register_post_type( 'bim_project', $common + array(
		'labels'       => bimally_labels( 'Project', 'Projects' ),
		'menu_icon'    => 'dashicons-portfolio',
		'has_archive'  => false,
		'rewrite'      => array( 'slug' => 'projects', 'with_front' => false ),
		'supports'     => array( 'title', 'editor', 'excerpt', 'thumbnail', 'custom-fields', 'revisions' ),
	) );
	register_taxonomy( 'project_sector', 'bim_project', array(
		'labels'       => bimally_labels( 'Sector', 'Sectors' ),
		'hierarchical' => true, 'show_in_rest' => true, 'show_admin_column' => true,
		'rewrite'      => array( 'slug' => 'project-sector', 'with_front' => false ),
	) );

	register_post_type( 'bim_job', $common + array(
		'labels'       => bimally_labels( 'Job', 'Jobs' ),
		'menu_icon'    => 'dashicons-id',
		'has_archive'  => false,
		'rewrite'      => array( 'slug' => 'careers', 'with_front' => false ),
		'supports'     => array( 'title', 'editor', 'excerpt', 'custom-fields', 'revisions' ),
	) );
	register_taxonomy( 'job_discipline', 'bim_job', array(
		'labels'       => bimally_labels( 'Discipline', 'Disciplines' ),
		'hierarchical' => true, 'show_in_rest' => true, 'show_admin_column' => true,
		'rewrite'      => array( 'slug' => 'job-discipline', 'with_front' => false ),
	) );

	register_post_type( 'bim_enquiry', array(
		'labels'          => bimally_labels( 'Enquiry', 'Enquiries' ),
		'public'          => false,
		'show_ui'         => true,
		'menu_icon'       => 'dashicons-email-alt',
		'menu_position'   => 22,
		'capability_type' => 'post',
		'capabilities'    => array( 'create_posts' => 'do_not_allow' ),
		'map_meta_cap'    => true,
		'supports'        => array( 'title', 'editor', 'custom-fields' ),
	) );
} );

/**
 * Build a labels array.
 */
function bimally_labels( $one, $many ) {
	return array(
		'name' => $many, 'singular_name' => $one, 'add_new_item' => "Add New $one", 'edit_item' => "Edit $one",
		'new_item' => "New $one", 'view_item' => "View $one", 'search_items' => "Search $many", 'not_found' => "No $many found",
		'all_items' => "All $many", 'menu_name' => $many,
	);
}

/* Keep enquiries out of the public sitemap. */
add_filter( 'wp_sitemaps_post_types', function ( $types ) {
	unset( $types['bim_enquiry'] );
	return $types;
} );

/* ---------- Assets ---------- */
function bimally_has_3d() {
	if ( is_front_page() ) {
		return 'home';
	}
	if ( is_singular() ) {
		$post = get_post();
		if ( $post && false !== strpos( $post->post_content, 'data-variant=' ) ) {
			return 'hero';
		}
	}
	return false;
}

add_action( 'wp_enqueue_scripts', function () {
	$v = BIMALLY_VERSION;
	wp_enqueue_style( 'bimally-fonts', 'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,800&family=Inter+Tight:wght@400;500;600&family=Caveat:wght@500;700&family=JetBrains+Mono:wght@400;600&display=swap', array(), null );
	wp_enqueue_style( 'bimally-site', BIMALLY_URI . '/assets/site.css', array(), $v );
	wp_enqueue_style( 'bimally-wp', BIMALLY_URI . '/assets/wp.css', array( 'bimally-site' ), $v );
	if ( is_front_page() ) {
		wp_enqueue_style( 'bimally-home', BIMALLY_URI . '/assets/home.css', array( 'bimally-site' ), $v );
	}

	wp_enqueue_script( 'lucide', 'https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js', array(), null, true );
	wp_enqueue_script( 'gsap', 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/gsap.min.js', array(), null, true );
	wp_enqueue_script( 'gsap-st', 'https://cdn.jsdelivr.net/npm/gsap@3.12.5/dist/ScrollTrigger.min.js', array( 'gsap' ), null, true );
	wp_enqueue_script( 'bimally-site', BIMALLY_URI . '/assets/site.js', array( 'lucide', 'gsap-st' ), $v, true );
	wp_localize_script( 'bimally-site', 'bimAlly', array(
		'ajaxUrl' => admin_url( 'admin-ajax.php' ),
		'nonce'   => wp_create_nonce( 'bimally_form' ),
		'page'    => esc_url_raw( home_url( add_query_arg( array() ) ) ),
	) );
	if ( is_front_page() ) {
		wp_enqueue_script( 'bimally-home', BIMALLY_URI . '/assets/home.js', array( 'bimally-site' ), $v, true );
	}
} );

/* three.js via import map, loaded only where a 3D hero exists. */
add_action( 'wp_head', function () {
	if ( ! bimally_has_3d() ) {
		return;
	}
	echo '<script type="importmap">{"imports":{"three":"https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js","three/addons/":"https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/"}}</script>' . "\n";
}, 1 );

add_action( 'wp_footer', function () {
	$kind = bimally_has_3d();
	if ( ! $kind ) {
		return;
	}
	$file = 'home' === $kind ? 'home3d.js' : 'hero3d.js';
	printf( '<script type="module" src="%s"></script>' . "\n", esc_url( BIMALLY_URI . '/assets/' . $file . '?ver=' . BIMALLY_VERSION ) );
}, 50 );

/* Resource hints for the CDNs used above. */
add_filter( 'wp_resource_hints', function ( $urls, $type ) {
	if ( 'preconnect' === $type ) {
		$urls[] = array( 'href' => 'https://fonts.gstatic.com', 'crossorigin' );
		$urls[] = 'https://images.unsplash.com';
		$urls[] = 'https://cdn.jsdelivr.net';
	}
	return $urls;
}, 10, 2 );

/* Deferred rewrite flush (after theme switch or import) once post types are registered. */
add_action( 'after_switch_theme', function () {
	update_option( 'bimally_flush', 1 );
} );
add_action( 'init', function () {
	if ( get_option( 'bimally_flush' ) ) {
		delete_option( 'bimally_flush' );
		flush_rewrite_rules( false );
	}
}, 99 );

/* Content placeholders kept portable across domains: {{home}}, {{theme}}. */
add_filter( 'the_content', 'bimally_expand_tokens', 1 );
function bimally_expand_tokens( $html ) {
	return str_replace(
		array( '{{home}}', '{{theme}}' ),
		array( untrailingslashit( home_url() ), BIMALLY_URI ),
		$html
	);
}

/* Theme ships full-width designs: don't wrap pages in an excerpt length or add emoji scripts. */
remove_action( 'wp_head', 'print_emoji_detection_script', 7 );
remove_action( 'wp_print_styles', 'print_emoji_styles' );
add_filter( 'excerpt_length', function () { return 28; } );
add_filter( 'excerpt_more', function () { return '…'; } );
