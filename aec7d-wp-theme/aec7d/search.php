<?php
/**
 * Search results.
 *
 * @package AEC7D
 */
get_header();
echo '<main id="main">';
/* translators: %s: search term */
aec7d_hero( 0, array( 'h1' => esc_html( sprintf( __( 'Search results for "%s"', 'aec7d' ), get_search_query() ) ), 'lead' => '', 'summary' => '' ) );
?>
<section><div class="w entry">
	<?php get_search_form(); ?>
	<?php if ( have_posts() ) : ?>
	<ul class="results">
		<?php
		while ( have_posts() ) :
			the_post();
			?>
			<li><a href="<?php the_permalink(); ?>"><b><?php the_title(); ?></b></a><br><?php echo esc_html( get_the_excerpt() ); ?></li>
		<?php endwhile; ?>
	</ul>
	<?php the_posts_pagination(); ?>
	<?php else : ?>
	<p><?php esc_html_e( 'Nothing matched. Try "MEP BIM", "staffing" or "clash detection".', 'aec7d' ); ?></p>
	<?php endif; ?>
</div></section>
<?php
echo '</main>';
get_footer();
