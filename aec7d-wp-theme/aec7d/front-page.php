<?php
/**
 * Home page. Uses the designed home layout (3D BIM viewer, live data);
 * if the Home page has its own content, it is shown after the hero sections.
 *
 * @package AEC7D
 */
get_header();
aec7d_part( 'home' );
if ( have_posts() ) {
	while ( have_posts() ) {
		the_post();
		if ( '' !== trim( get_the_content() ) ) {
			echo '<section><div class="w entry">';
			the_content();
			echo '</div></section>';
		}
	}
}
echo '</main>';
get_footer();
aec7d_part( 'home-scripts' );
