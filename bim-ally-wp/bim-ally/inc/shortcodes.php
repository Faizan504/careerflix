<?php
/**
 * Shortcodes that render live lists inside imported page designs.
 * [bimally_projects]  [bimally_jobs]  [bimally_posts count="6"]  [bimally_services]
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

add_shortcode( 'bimally_projects', function ( $atts ) {
	$a     = shortcode_atts( array( 'count' => -1 ), $atts );
	$posts = get_posts( array( 'post_type' => 'bim_project', 'numberposts' => (int) $a['count'], 'orderby' => 'menu_order date', 'order' => 'ASC' ) );
	if ( ! $posts ) {
		return '<p class="muted">' . esc_html__( 'Projects coming soon.', 'bim-ally' ) . '</p>';
	}
	$terms = get_terms( array( 'taxonomy' => 'project_sector', 'hide_empty' => true ) );
	$out   = '<div class="filters rv" data-filter=".pcard" role="group" aria-label="' . esc_attr__( 'Filter projects by sector', 'bim-ally' ) . '"><button data-v="all" class="on">All</button>';
	foreach ( (array) $terms as $t ) {
		$out .= '<button data-v="' . esc_attr( $t->slug ) . '">' . esc_html( $t->name ) . '</button>';
	}
	$out .= '</div><div class="grid-3">';
	foreach ( $posts as $p ) {
		$cats = wp_get_post_terms( $p->ID, 'project_sector', array( 'fields' => 'slugs' ) );
		$k    = strtoupper( trim( get_post_meta( $p->ID, '_project_service', true ) . ' · ' . get_post_meta( $p->ID, '_project_location', true ), ' ·' ) );
		$out .= '<a href="' . esc_url( get_permalink( $p ) ) . '" class="imgcard pcard rv" data-cat="' . esc_attr( implode( ' ', $cats ) ) . '">' . bimally_card_image( $p->ID ) .
			'<span class="k">' . esc_html( $k ) . '</span><h3>' . esc_html( get_the_title( $p ) ) . '</h3><p>' . esc_html( get_post_meta( $p->ID, '_project_meta', true ) ) . '</p>' .
			( get_post_meta( $p->ID, '_bimally_sample', true ) ? '<span class="sample" style="margin-top:.7rem;color:#fff;align-self:flex-start">SAMPLE</span>' : '' ) . '</a>';
	}
	return $out . '</div>';
} );

add_shortcode( 'bimally_jobs', function () {
	$jobs = get_posts( array( 'post_type' => 'bim_job', 'numberposts' => -1 ) );
	if ( ! $jobs ) {
		return '<p class="muted">' . esc_html__( 'No open positions right now. Send your CV below and we will match you to upcoming roles.', 'bim-ally' ) . '</p>';
	}
	$terms = get_terms( array( 'taxonomy' => 'job_discipline', 'hide_empty' => true ) );
	$out   = '<div class="filters rv" data-filter=".job" role="group" aria-label="' . esc_attr__( 'Filter jobs by discipline', 'bim-ally' ) . '"><button data-v="all" class="on">All</button>';
	foreach ( (array) $terms as $t ) {
		$out .= '<button data-v="' . esc_attr( $t->slug ) . '">' . esc_html( $t->name ) . '</button>';
	}
	$out .= '</div><div style="border-top:1.5px solid var(--ink)">';
	foreach ( $jobs as $j ) {
		$cats = wp_get_post_terms( $j->ID, 'job_discipline', array( 'fields' => 'slugs' ) );
		$loc  = trim( get_post_meta( $j->ID, '_job_location', true ) . ' · ' . get_post_meta( $j->ID, '_job_arrangement', true ), ' ·' );
		$out .= '<div class="job rv" data-cat="' . esc_attr( implode( ' ', $cats ) ) . '"><h3><a href="' . esc_url( get_permalink( $j ) ) . '">' . esc_html( get_the_title( $j ) ) . '</a></h3><span>' . bimally_i( 'map-pin' ) . ' ' . esc_html( $loc ) . '</span><span>' . esc_html( get_post_meta( $j->ID, '_job_experience', true ) ) . '</span><a class="btn btn-ghost" href="' . esc_url( get_permalink( $j ) ) . '#apply" style="padding:.6rem 1rem;font-size:.88rem">' . esc_html__( 'View & apply', 'bim-ally' ) . ' ' . bimally_i( 'arrow-right' ) . '</a></div>';
	}
	return $out . '</div>';
} );

add_shortcode( 'bimally_posts', function ( $atts ) {
	$a = shortcode_atts( array( 'count' => 6 ), $atts );
	$q = new WP_Query( array( 'post_type' => 'post', 'posts_per_page' => (int) $a['count'], 'ignore_sticky_posts' => true ) );
	if ( ! $q->have_posts() ) {
		return '';
	}
	ob_start();
	echo '<div class="grid-3">';
	while ( $q->have_posts() ) {
		$q->the_post();
		get_template_part( 'template-parts/card', 'post' );
	}
	echo '</div>';
	$pfp = (int) get_option( 'page_for_posts' );
	if ( $pfp ) {
		echo '<p style="margin-top:2rem"><a class="btn btn-ghost" href="' . esc_url( get_permalink( $pfp ) ) . '">' . esc_html__( 'All insights', 'bim-ally' ) . ' ' . bimally_i( 'arrow-right' ) . '</a></p>'; // phpcs:ignore
	}
	wp_reset_postdata();
	return ob_get_clean();
} );
