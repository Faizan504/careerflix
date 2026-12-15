<?php
/**
 * Blog post (Insights guide).
 *
 * @package AEC7D
 */
get_header();
while ( have_posts() ) :
	the_post();
	$aec7d_id   = get_the_ID();
	$aec7d_cats = get_the_category();
	echo '<main id="main">';
	aec7d_hero(
		$aec7d_id,
		array(
			'kicker' => aec7d_meta( $aec7d_id, 'kicker' ) ? aec7d_meta( $aec7d_id, 'kicker' ) : ( $aec7d_cats ? $aec7d_cats[0]->name : __( 'Insights', 'aec7d' ) ),
			'cta'    => '<a href="{{url:insights}}" class="btn btn-ol"><i class="ph ph-arrow-left"></i> ' . esc_html__( 'All guides', 'aec7d' ) . '</a>',
		)
	);
	?>
	<section><div class="w"><article class="entry article">
		<p class="meta mono"><?php echo esc_html( sprintf( __( 'By %1$s · Published %2$s · Updated %3$s', 'aec7d' ), get_bloginfo( 'name' ), get_the_date(), get_the_modified_date() ) ); ?></p>
		<?php the_content(); ?>
	</article>
	<?php
	$aec7d_more = get_posts( array( 'post__not_in' => array( $aec7d_id ), 'posts_per_page' => 3 ) );
	if ( $aec7d_more ) :
		?>
		<div class="related"><h2><?php esc_html_e( 'More BIM guides', 'aec7d' ); ?></h2><div class="pcards">
		<?php foreach ( $aec7d_more as $p ) : ?>
			<a class="pcard" href="<?php echo esc_url( get_permalink( $p ) ); ?>"><?php echo aec7d_card_image( $p->ID ); // phpcs:ignore ?><div><span class="mono"><?php echo esc_html( get_the_date( '', $p ) ); ?></span><h3><?php echo esc_html( get_the_title( $p ) ); ?></h3></div></a>
		<?php endforeach; ?>
		</div></div>
	<?php endif; ?>
	</div></section>
	<?php
	aec7d_cta_band();
	echo '</main>';
endwhile;
get_footer();
