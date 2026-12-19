<?php
/**
 * Pages. Imported pages contain their own hero (class "phero"); plain pages get the theme hero.
 *
 * @package BIM_Ally
 */

get_header();
while ( have_posts() ) {
	the_post();
	get_template_part( 'template-parts/content', 'singular' );
}
get_footer();
