<?php
/**
 * Single BIM service. Same rendering as pages: the service content includes its 3D hero.
 *
 * @package BIM_Ally
 */

get_header();
while ( have_posts() ) {
	the_post();
	get_template_part( 'template-parts/content', 'singular' );
}
get_footer();
