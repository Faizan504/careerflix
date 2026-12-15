<?php
/**
 * Blog index (the "Insights" page).
 *
 * @package AEC7D
 */
get_header();
$aec7d_id = (int) get_option( 'page_for_posts' );
echo '<main id="main">';
aec7d_hero(
	$aec7d_id,
	$aec7d_id ? array() : array( 'h1' => __( 'Insights', 'aec7d' ) )
);
?>
<section><div class="w">
	<?php if ( have_posts() ) : ?>
	<div class="pcards">
		<?php
		while ( have_posts() ) :
			the_post();
			?>
			<article class="pcard" data-r>
				<a href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true"><?php echo aec7d_card_image( get_the_ID() ); // phpcs:ignore ?></a>
				<div>
					<span class="mono"><?php echo esc_html( get_the_date() ); ?></span>
					<h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
					<p><?php echo esc_html( get_the_excerpt() ); ?></p>
					<a class="more" href="<?php the_permalink(); ?>"><?php esc_html_e( 'Read the guide', 'aec7d' ); ?> <i class="ph ph-arrow-right"></i></a>
				</div>
			</article>
		<?php endwhile; ?>
	</div>
	<?php the_posts_pagination(); ?>
	<?php else : ?>
		<p><?php esc_html_e( 'No guides published yet.', 'aec7d' ); ?></p>
	<?php endif; ?>
</div></section>
<?php
aec7d_cta_band();
echo '</main>';
get_footer();
