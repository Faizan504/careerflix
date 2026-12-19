<?php
/**
 * Post card.
 *
 * @package BIM_Ally
 */

$cat = get_the_category();
?>
<article class="post rv">
	<a class="img" href="<?php the_permalink(); ?>" tabindex="-1" aria-hidden="true"><?php echo bimally_card_image( get_the_ID() ); // phpcs:ignore ?></a>
	<div class="t">
		<span class="meta"><?php echo esc_html( $cat ? strtoupper( $cat[0]->name ) : get_post_type_object( get_post_type() )->labels->singular_name ); ?> · <time datetime="<?php echo esc_attr( get_the_date( 'c' ) ); ?>"><?php echo esc_html( get_the_date( 'M j, Y' ) ); ?></time></span>
		<h3><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h3>
		<p><?php echo esc_html( get_the_excerpt() ); ?></p>
	</div>
</article>
