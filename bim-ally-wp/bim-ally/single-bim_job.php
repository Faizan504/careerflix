<?php
/**
 * Single job opening (JobPosting schema is added in inc/schema.php).
 *
 * @package BIM_Ally
 */

get_header();
while ( have_posts() ) {
	the_post();
	$id    = get_the_ID();
	$m     = function ( $k ) use ( $id ) { return get_post_meta( $id, '_job_' . $k, true ); };
	$disc  = wp_get_post_terms( $id, 'job_discipline', array( 'fields' => 'names' ) );
	$types = array( 'FULL_TIME' => 'Full-time', 'CONTRACTOR' => 'Contract', 'PART_TIME' => 'Part-time', 'TEMPORARY' => 'Temporary' );
	$pills = array_filter( array( $m( 'location' ), $m( 'arrangement' ), $types[ $m( 'type' ) ] ?? '', $m( 'experience' ) ? $m( 'experience' ) . ' experience' : '', $disc ? implode( ', ', $disc ) : '' ) );
	$tags  = '<div class="tags hero-in">';
	foreach ( $pills as $p ) {
		$tags .= '<span>' . esc_html( $p ) . '</span>';
	}
	$tags .= '</div>';
	bimally_template_hero( esc_html( get_the_title() ), has_excerpt() ? esc_html( get_the_excerpt() ) : '', 'https://images.unsplash.com/photo-1531834685032-c34bf0d84c77?w=1800&q=70&auto=format&fit=crop', array( array( '#apply', __( 'Apply for this role', 'bim-ally' ), 'arrow-down' ), array( home_url( '/careers/' ), __( 'All openings', 'bim-ally' ), 'briefcase' ) ), $tags );
	?>
	<section class="s"><div class="wrap split">
		<div class="entry-content prose-wp"><?php the_content(); ?></div>
		<aside class="glance">
			<h4><?php esc_html_e( 'Role at a glance', 'bim-ally' ); ?></h4>
			<ul>
				<?php
				$rows = array( 'map-pin' => $m( 'location' ), 'monitor-smartphone' => $m( 'arrangement' ), 'clock' => $types[ $m( 'type' ) ] ?? '', 'award' => $m( 'experience' ), 'layers' => $disc ? implode( ', ', $disc ) : '' );
				foreach ( array_filter( $rows ) as $icon => $v ) {
					echo '<li>' . bimally_i( $icon ) . esc_html( $v ) . '</li>'; // phpcs:ignore
				}
				if ( $m( 'valid_through' ) ) {
					echo '<li>' . bimally_i( 'calendar' ) . esc_html__( 'Apply by', 'bim-ally' ) . ' ' . esc_html( date_i18n( get_option( 'date_format' ), strtotime( $m( 'valid_through' ) ) ) ) . '</li>'; // phpcs:ignore
				}
				?>
			</ul>
			<?php if ( $m( 'software' ) ) : ?>
				<h4><?php esc_html_e( 'Software', 'bim-ally' ); ?></h4>
				<div class="pills"><?php foreach ( array_map( 'trim', explode( ',', $m( 'software' ) ) ) as $s ) { echo '<span>' . esc_html( $s ) . '</span>'; } ?></div>
			<?php endif; ?>
			<a class="btn btn-primary" style="margin-top:1.6rem;width:100%;justify-content:center" href="#apply"><?php esc_html_e( 'Apply now', 'bim-ally' ); ?> <?php echo bimally_i( 'arrow-down' ); // phpcs:ignore ?></a>
		</aside>
	</div></section>
	<section class="s bg-sand" id="apply"><div class="wrap split">
		<div class="prose"><h2 class="h2 rv"><?php esc_html_e( 'Apply for this role.', 'bim-ally' ); ?></h2>
			<p class="rv"><?php esc_html_e( 'Send your CV and a few details. We only share anonymized profiles with clients, and only with your agreement.', 'bim-ally' ); ?></p>
			<span class="hand rv"><?php esc_html_e( 'portfolio samples help a lot', 'bim-ally' ); ?></span></div>
		<?php echo bimally_cv_form( get_the_title() ); // phpcs:ignore ?>
	</div></section>
	<?php
}
get_footer();
