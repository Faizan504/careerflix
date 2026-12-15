<?php
/**
 * Projects page: sector grid built from the "Projects" post type,
 * followed by the page's own content.
 *
 * @package AEC7D
 */
get_header();
while ( have_posts() ) :
	the_post();
	$aec7d_id = get_the_ID();
	echo '<main id="main">';
	aec7d_hero( $aec7d_id );
	$aec7d_projects = get_posts( array( 'post_type' => 'aec_project', 'posts_per_page' => -1, 'orderby' => 'menu_order', 'order' => 'ASC' ) );
	if ( $aec7d_projects ) :
		?>
		<section class="dk"><div class="w"><div class="sh" data-r><span class="kicker mono"><b></b> <?php esc_html_e( 'Sectors', 'aec7d' ); ?></span><h2><?php echo wp_kses( __( 'Where our <em>experience</em> lies', 'aec7d' ), array( 'em' => array() ) ); ?></h2></div>
		<div class="inds">
		<?php foreach ( $aec7d_projects as $p ) : ?>
			<a class="ind dark" data-r href="<?php echo esc_url( get_permalink( $p ) ); ?>"><?php echo aec7d_card_image( $p->ID ); // phpcs:ignore ?><div><h3><?php echo esc_html( get_the_title( $p ) ); ?></h3><p><?php echo esc_html( get_the_excerpt( $p ) ); ?></p></div></a>
		<?php endforeach; ?>
		</div></div></section>
		<?php
	endif;
	the_content();
	if ( false === strpos( get_the_content(), 'cta-band' ) ) {
		aec7d_cta_band();
	}
	echo '</main>';
endwhile;
get_footer();
