<?php
/**
 * Custom post types: Services, Projects and Enquiries.
 *
 * @package AEC7D
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function aec7d_register_post_types() {
	register_post_type(
		'aec_service',
		array(
			'labels'        => array(
				'name'          => __( 'Services', 'aec7d' ),
				'singular_name' => __( 'Service', 'aec7d' ),
				'add_new_item'  => __( 'Add New Service', 'aec7d' ),
				'edit_item'     => __( 'Edit Service', 'aec7d' ),
				'all_items'     => __( 'All Services', 'aec7d' ),
			),
			'public'        => true,
			'show_in_rest'  => true,
			'menu_icon'     => 'dashicons-building',
			'menu_position' => 20,
			'supports'      => array( 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes', 'revisions' ),
			'rewrite'       => array( 'slug' => 'services', 'with_front' => false ),
			'has_archive'   => false,
		)
	);

	register_post_type(
		'aec_project',
		array(
			'labels'        => array(
				'name'          => __( 'Projects', 'aec7d' ),
				'singular_name' => __( 'Project', 'aec7d' ),
				'add_new_item'  => __( 'Add New Project', 'aec7d' ),
				'edit_item'     => __( 'Edit Project', 'aec7d' ),
				'all_items'     => __( 'All Projects', 'aec7d' ),
			),
			'public'        => true,
			'show_in_rest'  => true,
			'menu_icon'     => 'dashicons-portfolio',
			'menu_position' => 21,
			'supports'      => array( 'title', 'editor', 'excerpt', 'thumbnail', 'page-attributes', 'revisions' ),
			'rewrite'       => array( 'slug' => 'project', 'with_front' => false ),
			'has_archive'   => false,
		)
	);

	// Private store of form submissions, so no enquiry is lost if email fails.
	register_post_type(
		'aec_enquiry',
		array(
			'labels'              => array(
				'name'          => __( 'Enquiries', 'aec7d' ),
				'singular_name' => __( 'Enquiry', 'aec7d' ),
			),
			'public'              => false,
			'show_ui'             => true,
			'show_in_menu'        => true,
			'menu_icon'           => 'dashicons-email-alt',
			'menu_position'       => 22,
			'supports'            => array( 'title', 'editor' ),
			'capability_type'     => 'post',
			'capabilities'        => array( 'create_posts' => 'do_not_allow' ),
			'map_meta_cap'        => true,
			'exclude_from_search' => true,
			'publicly_queryable'  => false,
		)
	);
}
add_action( 'init', 'aec7d_register_post_types' );

/**
 * Flush rewrites once after the theme is switched on.
 */
function aec7d_flush_on_switch() {
	aec7d_register_post_types();
	flush_rewrite_rules();
}
add_action( 'after_switch_theme', 'aec7d_flush_on_switch' );

/**
 * Service pages live at the site root (/mep-bim-services/), matching the SEO URL plan.
 */
function aec7d_service_link( $link, $post ) {
	if ( 'aec_service' === $post->post_type && 'publish' === $post->post_status && get_option( 'permalink_structure' ) ) {
		return home_url( user_trailingslashit( $post->post_name ) );
	}
	return $link;
}
add_filter( 'post_type_link', 'aec7d_service_link', 10, 2 );

function aec7d_service_request( $vars ) {
	$slug = '';
	if ( ! empty( $vars['pagename'] ) && false === strpos( $vars['pagename'], '/' ) ) {
		$slug = $vars['pagename'];
	} elseif ( ! empty( $vars['name'] ) && ! array_diff( array_keys( $vars ), array( 'name', 'page' ) ) ) {
		$slug = $vars['name'];
	}
	if ( $slug && ! get_page_by_path( $slug ) && ! get_page_by_path( $slug, OBJECT, 'post' ) ) {
		$svc = get_posts( array( 'name' => $slug, 'post_type' => 'aec_service', 'posts_per_page' => 1, 'fields' => 'ids' ) );
		if ( $svc ) {
			return array( 'aec_service' => $slug, 'post_type' => 'aec_service', 'name' => $slug );
		}
	}
	return $vars;
}
add_filter( 'request', 'aec7d_service_request' );

/**
 * Old /services/slug/ addresses redirect to the root URL.
 */
add_action(
	'template_redirect',
	function () {
		if ( is_singular( 'aec_service' ) && 0 === strpos( wp_parse_url( $_SERVER['REQUEST_URI'] ?? '', PHP_URL_PATH ), '/services/' ) ) { // phpcs:ignore
			wp_safe_redirect( get_permalink(), 301 );
			exit;
		}
	}
);
