<?php
/**
 * AEC7D theme functions.
 *
 * @package AEC7D
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'AEC7D_VERSION', '1.1.0' );
define( 'AEC7D_DIR', get_template_directory() );
define( 'AEC7D_URI', get_template_directory_uri() );

require AEC7D_DIR . '/inc/post-types.php';
require AEC7D_DIR . '/inc/template-functions.php';
require AEC7D_DIR . '/inc/seo.php';
require AEC7D_DIR . '/inc/forms.php';
require AEC7D_DIR . '/inc/importer.php';

/**
 * Theme setup.
 */
function aec7d_setup() {
	load_theme_textdomain( 'aec7d', AEC7D_DIR . '/languages' );
	add_theme_support( 'title-tag' );
	add_theme_support( 'post-thumbnails' );
	add_theme_support( 'html5', array( 'search-form', 'comment-form', 'comment-list', 'gallery', 'caption', 'style', 'script' ) );
	add_theme_support( 'responsive-embeds' );
	add_theme_support( 'custom-logo', array( 'height' => 88, 'width' => 256, 'flex-width' => true, 'flex-height' => true ) );
	add_post_type_support( 'page', 'excerpt' );
}
add_action( 'after_setup_theme', 'aec7d_setup' );

/**
 * Styles and scripts.
 */
function aec7d_assets() {
	wp_enqueue_style( 'aec7d-fonts', 'https://fonts.googleapis.com/css2?family=Hind:wght@300;400;500;600;700&family=Sora:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500&display=swap', array(), null );
	wp_enqueue_style( 'aec7d-site', AEC7D_URI . '/assets/css/site.css', array(), AEC7D_VERSION );
	wp_enqueue_style( 'aec7d-wp', AEC7D_URI . '/assets/css/wp.css', array( 'aec7d-site' ), AEC7D_VERSION );
	wp_enqueue_script( 'aec7d-icons', 'https://unpkg.com/@phosphor-icons/web@2.1.1', array(), null, array( 'strategy' => 'defer' ) );
	wp_enqueue_script( 'aec7d-main', AEC7D_URI . '/assets/js/main.js', array(), AEC7D_VERSION, array( 'in_footer' => true, 'strategy' => 'defer' ) );
	wp_enqueue_script( 'aec7d-wp', AEC7D_URI . '/assets/js/wp.js', array(), AEC7D_VERSION, array( 'in_footer' => true, 'strategy' => 'defer' ) );
	wp_localize_script(
		'aec7d-wp',
		'AEC7D',
		array(
			'sent'  => isset( $_GET['aec_sent'] ) ? sanitize_key( wp_unslash( $_GET['aec_sent'] ) ) : '', // phpcs:ignore WordPress.Security.NonceVerification.Recommended
			'error' => isset( $_GET['aec_error'] ) ? sanitize_key( wp_unslash( $_GET['aec_error'] ) ) : '', // phpcs:ignore WordPress.Security.NonceVerification.Recommended
		)
	);
	if ( is_singular() && comments_open() && get_option( 'thread_comments' ) ) {
		wp_enqueue_script( 'comment-reply' );
	}
}
add_action( 'wp_enqueue_scripts', 'aec7d_assets' );

/**
 * Preconnect for Google Fonts.
 */
function aec7d_resource_hints( $urls, $relation_type ) {
	if ( 'preconnect' === $relation_type ) {
		$urls[] = 'https://fonts.googleapis.com';
		$urls[] = array( 'href' => 'https://fonts.gstatic.com', 'crossorigin' );
	}
	return $urls;
}
add_filter( 'wp_resource_hints', 'aec7d_resource_hints', 10, 2 );

/**
 * Customizer: contact details and form recipient.
 */
function aec7d_customize( $wp_customize ) {
	$wp_customize->add_section( 'aec7d_contact', array( 'title' => __( 'AEC7D Contact & Forms', 'aec7d' ), 'priority' => 30 ) );
	$fields = array(
		'aec7d_form_email' => array( __( 'Send form enquiries to', 'aec7d' ), get_option( 'admin_email' ), 'sanitize_email' ),
	);
	foreach ( $fields as $id => $f ) {
		$wp_customize->add_setting( $id, array( 'default' => $f[1], 'sanitize_callback' => $f[2] ) );
		$wp_customize->add_control( $id, array( 'label' => $f[0], 'section' => 'aec7d_contact', 'type' => 'email' ) );
	}
}
add_action( 'customize_register', 'aec7d_customize' );
