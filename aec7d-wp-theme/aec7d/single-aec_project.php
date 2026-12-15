<?php
/**
 * Single project sector.
 *
 * @package AEC7D
 */
get_header();
while ( have_posts() ) :
	the_post();
	$aec7d_id = get_the_ID();
	echo '<main id="main">';
	aec7d_hero( $aec7d_id );
	$aec7d_raw = get_the_content();
	if ( false !== strpos( $aec7d_raw, '<!-- wp:html' ) ) {
		the_content();
	} else {
		echo '<section><div class="w entry">';
		the_content();
		echo '</div></section>';
	}
	if ( false === strpos( $aec7d_raw, 'cta-band' ) ) {
		aec7d_cta_band();
	}
	echo '</main>';
endwhile;
get_footer();
