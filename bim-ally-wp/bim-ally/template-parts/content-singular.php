<?php
/**
 * Shared singular renderer for pages and services.
 *
 * @package BIM_Ally
 */

$content = get_the_content();
if ( false !== strpos( $content, 'class="phero' ) ) {
	the_content();
} else {
	$lead = has_excerpt() ? get_the_excerpt() : '';
	bimally_template_hero( esc_html( get_the_title() ), esc_html( $lead ) );
	echo '<section class="s"><div class="wrap entry-content prose-wp">';
	the_content();
	wp_link_pages();
	echo '</div></section>';
	if ( comments_open() || get_comments_number() ) {
		echo '<section class="s tight"><div class="wrap prose-wp">';
		comments_template();
		echo '</div></section>';
	}
}
