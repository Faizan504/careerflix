<?php
/**
 * Search results.
 *
 * @package BIM_Ally
 */

get_header();
if ( is_home() ) {
	$pfp   = (int) get_option( 'page_for_posts' );
	$title = $pfp ? get_the_title( $pfp ) : __( 'BIM Insights', 'bim-ally' );
	$lead  = $pfp && has_excerpt( $pfp ) ? get_the_excerpt( $pfp ) : __( 'Practical notes from our team on BIM staffing, coordination and delivery in the UAE and GCC.', 'bim-ally' );
} elseif ( is_archive() ) {
	$title = get_the_archive_title();
	$lead  = wp_strip_all_tags( get_the_archive_description() );
} else {
	/* translators: %s: search query */
	$title = sprintf( __( 'Results for “%s”', 'bim-ally' ), esc_html( get_search_query() ) );
	$lead  = '';
}
bimally_template_hero( wp_kses_post( $title ), esc_html( $lead ), '', array( array( home_url( '/contact/' ), __( 'Ask our team', 'bim-ally' ), 'message-circle' ) ) );
?>
<section class="s"><div class="wrap">
	<?php
	$cats = get_categories( array( 'hide_empty' => true ) );
	if ( $cats && ( is_home() || is_category() ) ) {
		echo '<nav class="filters" aria-label="' . esc_attr__( 'Topics', 'bim-ally' ) . '"><a class="chip" href="' . esc_url( get_permalink( get_option( 'page_for_posts' ) ) ?: home_url( '/' ) ) . '">All</a>';
		foreach ( $cats as $c ) {
			echo '<a class="chip" href="' . esc_url( get_category_link( $c ) ) . '">' . esc_html( $c->name ) . '</a>';
		}
		echo '</nav>';
	}
	if ( have_posts() ) {
		echo '<div class="grid-3">';
		while ( have_posts() ) {
			the_post();
			get_template_part( 'template-parts/card', 'post' );
		}
		echo '</div>';
		echo '<div class="pagination">' . paginate_links( array( 'type' => 'plain', 'prev_text' => '←', 'next_text' => '→' ) ) . '</div>'; // phpcs:ignore
	} else {
		echo '<p class="muted">' . esc_html__( 'No results. Try another term.', 'bim-ally' ) . '</p>'; get_search_form();
	}
	?>
</div></section>
<?php
bimally_cta_band();
get_footer();
