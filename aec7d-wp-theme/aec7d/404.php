<?php
/**
 * Not found.
 *
 * @package AEC7D
 */
get_header();
echo '<main id="main">';
aec7d_hero(
	0,
	array(
		'h1'      => __( 'Page <em>not found</em>', 'aec7d' ),
		'kicker'  => '404',
		'lead'    => __( 'The page may have moved. Try one of these instead.', 'aec7d' ),
		'summary' => '',
		'cta'     => '<a href="{{home}}" class="btn btn-or">' . esc_html__( 'Home', 'aec7d' ) . '</a><a href="{{url:bim-services-dubai}}" class="btn btn-ol">' . esc_html__( 'BIM Services', 'aec7d' ) . '</a><a href="{{url:contact}}" class="btn btn-ol">' . esc_html__( 'Contact', 'aec7d' ) . '</a>',
	)
);
echo '</main>';
get_footer();
