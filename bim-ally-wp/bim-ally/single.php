<?php
/**
 * Blog post (BIM Insights).
 *
 * @package BIM_Ally
 */

get_header();
while ( have_posts() ) {
	the_post();
	$cats  = get_the_category();
	$thumb = has_post_thumbnail() ? get_the_post_thumbnail_url( null, 'bimally-wide' ) : get_post_meta( get_the_ID(), '_bimally_image_url', true );
	$meta  = '<p class="livestrip hero-in"><span>' . esc_html( $cats ? strtoupper( $cats[0]->name ) : 'INSIGHT' ) . '</span><span><time datetime="' . esc_attr( get_the_date( 'c' ) ) . '">' . esc_html( get_the_date() ) . '</time></span><span>' . esc_html( max( 1, round( str_word_count( wp_strip_all_tags( get_the_content() ) ) / 220 ) ) ) . ' min read</span><span>By ' . esc_html( get_the_author() ) . '</span></p>';
	bimally_template_hero( esc_html( get_the_title() ), has_excerpt() ? esc_html( get_the_excerpt() ) : '', $thumb, array(), $meta );
	?>
	<article <?php post_class( 's' ); ?>>
		<div class="wrap split article-split">
			<div class="entry-content prose-wp">
				<?php
				if ( has_post_thumbnail() ) {
					echo '<figure class="photo tilt" style="margin-bottom:2rem"><span class="tape"></span>';
					the_post_thumbnail( 'bimally-wide', array( 'loading' => 'eager' ) );
					echo '</figure>';
				} elseif ( $thumb ) {
					echo '<figure class="photo tilt" style="margin-bottom:2rem"><span class="tape"></span><img src="' . esc_url( $thumb ) . '" alt="' . esc_attr( get_post_meta( get_the_ID(), '_bimally_image_alt', true ) ?: get_the_title() ) . '" width="1600" height="900"></figure>';
				}
				the_content();
				the_tags( '<p class="pills post-tags">', '', '</p>' );
				?>
			</div>
			<aside class="glance">
				<h4><?php esc_html_e( 'Need help with this?', 'bim-ally' ); ?></h4>
				<p class="muted" style="font-size:.92rem"><?php esc_html_e( 'Talk to our Dubai team about staffing, coordination or a defined BIM scope.', 'bim-ally' ); ?></p>
				<a class="btn btn-primary" style="margin-top:1rem;width:100%;justify-content:center" href="<?php echo esc_url( home_url( '/contact/' ) ); ?>"><?php esc_html_e( 'Talk to us', 'bim-ally' ); ?> <?php echo bimally_i( 'arrow-right' ); // phpcs:ignore ?></a>
				<h4><?php esc_html_e( 'More insights', 'bim-ally' ); ?></h4>
				<ul>
				<?php
				foreach ( get_posts( array( 'numberposts' => 4, 'exclude' => array( get_the_ID() ) ) ) as $p ) {
					echo '<li>' . bimally_i( 'arrow-right' ) . '<a href="' . esc_url( get_permalink( $p ) ) . '">' . esc_html( get_the_title( $p ) ) . '</a></li>'; // phpcs:ignore
				}
				?>
				</ul>
			</aside>
		</div>
	</article>
	<?php
	if ( comments_open() || get_comments_number() ) {
		echo '<section class="s tight"><div class="wrap prose-wp">';
		comments_template();
		echo '</div></section>';
	}
	bimally_cta_band();
}
get_footer();
