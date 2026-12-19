<?php
/**
 * Front page: the imported "Home" page content holds the full homepage design.
 *
 * @package BIM_Ally
 */

get_header();
while ( have_posts() ) {
	the_post();
	if ( trim( get_the_content() ) ) {
		the_content();
	} else {
		bimally_template_hero( get_bloginfo( 'name' ), get_bloginfo( 'description' ) );
		echo '<section class="s"><div class="wrap"><p>' . esc_html__( 'Run Appearance → BIM Ally Setup to import the homepage design and demo content.', 'bim-ally' ) . '</p></div></section>';
	}
}
get_footer();
