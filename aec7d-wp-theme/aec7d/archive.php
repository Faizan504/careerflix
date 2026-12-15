<?php
/**
 * Archives (categories, tags, dates).
 *
 * @package AEC7D
 */
get_header();
echo '<main id="main">';
aec7d_hero( 0, array( 'h1' => esc_html( wp_strip_all_tags( get_the_archive_title() ) ), 'lead' => wp_strip_all_tags( get_the_archive_description() ), 'summary' => '', 'cta' => '<a href="{{url:insights}}" class="btn btn-ol">' . esc_html__( 'All guides', 'aec7d' ) . '</a>' ) );
?>
<section><div class="w"><div class="pcards">
<?php
while ( have_posts() ) :
	the_post();
	?>
	<article class="pcard" data-r><a href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true"><?php echo aec7d_card_image( get_the_ID() ); // phpcs:ignore ?></a><div><span class="mono"><?php echo esc_html( get_the_date() ); ?></span><h2><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2><p><?php echo esc_html( get_the_excerpt() ); ?></p></div></article>
<?php endwhile; ?>
</div><?php the_posts_pagination(); ?></div></section>
<?php
echo '</main>';
get_footer();
