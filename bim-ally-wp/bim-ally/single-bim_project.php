<?php
/**
 * Single project / case study.
 *
 * @package BIM_Ally
 */

get_header();
while ( have_posts() ) {
	the_post();
	$id      = get_the_ID();
	$sectors = wp_get_post_terms( $id, 'project_sector', array( 'fields' => 'names' ) );
	$loc     = get_post_meta( $id, '_project_location', true );
	$svc     = get_post_meta( $id, '_project_service', true );
	$tags    = '<div class="tags hero-in">';
	foreach ( array_filter( array_merge( $sectors, array( $loc, $svc ) ) ) as $t ) {
		$tags .= '<span>' . esc_html( $t ) . '</span>';
	}
	$tags   .= '</div>';
	$bg      = has_post_thumbnail() ? get_the_post_thumbnail_url( null, 'bimally-wide' ) : get_post_meta( $id, '_bimally_image_url', true );
	bimally_template_hero( esc_html( get_the_title() ), has_excerpt() ? esc_html( get_the_excerpt() ) : '', $bg, array( array( home_url( '/contact/#proposal' ), __( 'Start a similar project', 'bim-ally' ), 'file-text' ), array( home_url( '/projects/' ), __( 'All projects', 'bim-ally' ), 'folder-open' ) ), $tags );
	?>
	<section class="s"><div class="wrap split">
		<div class="entry-content prose-wp">
			<figure class="photo tilt" style="margin-bottom:2rem"><span class="tape"></span><?php echo bimally_card_image( $id, 'bimally-wide' ); // phpcs:ignore ?></figure>
			<?php the_content(); ?>
		</div>
		<aside class="glance">
			<h4><?php esc_html_e( 'Project facts', 'bim-ally' ); ?></h4>
			<ul>
				<?php
				$facts = array( 'map-pin' => $loc, 'box' => $svc, 'building-2' => implode( ', ', $sectors ), 'info' => get_post_meta( $id, '_project_meta', true ) );
				foreach ( array_filter( $facts ) as $icon => $v ) {
					echo '<li>' . bimally_i( $icon ) . esc_html( $v ) . '</li>'; // phpcs:ignore
				}
				?>
			</ul>
			<a class="btn btn-primary" style="margin-top:1.6rem;width:100%;justify-content:center" href="<?php echo esc_url( home_url( '/contact/#proposal' ) ); ?>"><?php esc_html_e( 'Discuss your project', 'bim-ally' ); ?></a>
		</aside>
	</div></section>
	<?php
	bimally_cta_band( __( 'Want your project here next?', 'bim-ally' ), __( "Tell us what you're working on. We'll show you relevant examples on a call.", 'bim-ally' ) );
}
get_footer();
