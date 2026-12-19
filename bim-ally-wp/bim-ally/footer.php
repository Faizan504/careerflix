<?php
/**
 * Footer.
 *
 * @package BIM_Ally
 */
?>
</main>
<?php
if ( ! is_page( 'contact' ) && ! is_404() ) {
	bimally_paths_strip();
}
?>
<footer class="site-footer"><div class="wrap">
	<div class="foot-grid">
		<div>
			<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="logo" style="color:#fff;margin-bottom:1rem"><?php echo bimally_logo( true ); // phpcs:ignore ?><?php bloginfo( 'name' ); ?></a>
			<p style="max-width:30ch"><?php echo esc_html( bimally_opt( 'tagline' ) ); ?></p>
			<address style="font-style:normal;margin-top:1rem;font-size:.85rem">
				<?php
				$addr = array_filter( array( bimally_opt( 'street' ), bimally_opt( 'locality' ), 'United Arab Emirates' ) );
				echo esc_html( implode( ', ', $addr ) );
				if ( bimally_opt( 'email' ) ) {
					echo '<br><a href="mailto:' . esc_attr( bimally_opt( 'email' ) ) . '">' . esc_html( bimally_opt( 'email' ) ) . '</a>';
				}
				if ( bimally_opt( 'phone' ) ) {
					echo '<br><a href="tel:' . esc_attr( preg_replace( '/[^\d+]/', '', bimally_opt( 'phone' ) ) ) . '">' . esc_html( bimally_opt( 'phone' ) ) . '</a>';
				}
				?>
			</address>
			<p class="mono" style="margin-top:1rem;font-size:.8rem"><span class="dot"></span>Dubai <span data-live="clock">--:--</span> GST · <span data-live="office">…</span></p>
		</div>
		<div><h2 class="h5"><?php esc_html_e( 'Services', 'bim-ally' ); ?></h2><?php bimally_footer_menu( 'footer_services' ); ?></div>
		<div><h2 class="h5"><?php esc_html_e( 'Staffing & delivery', 'bim-ally' ); ?></h2><?php bimally_footer_menu( 'footer_staffing' ); ?></div>
		<div><h2 class="h5"><?php esc_html_e( 'Company', 'bim-ally' ); ?></h2><?php bimally_footer_menu( 'footer_company' ); ?></div>
	</div>
	<div class="foot-bottom">
		<span>© <?php echo esc_html( gmdate( 'Y' ) ); ?> <?php echo esc_html( bimally_opt( 'company_name' ) ); ?>. Dubai, United Arab Emirates.<?php echo bimally_opt( 'licence' ) ? ' ' . esc_html__( 'Licence', 'bim-ally' ) . ' ' . esc_html( bimally_opt( 'licence' ) ) . '.' : ''; ?></span>
		<span><a href="<?php echo esc_url( home_url( '/privacy/' ) ); ?>"><?php esc_html_e( 'Privacy', 'bim-ally' ); ?></a> · <a href="<?php echo esc_url( home_url( '/terms/' ) ); ?>"><?php esc_html_e( 'Terms', 'bim-ally' ); ?></a> · <a href="<?php echo esc_url( home_url( '/wp-sitemap.xml' ) ); ?>"><?php esc_html_e( 'Sitemap', 'bim-ally' ); ?></a></span>
	</div>
</div></footer>
<a class="wa" href="<?php echo esc_url( bimally_whatsapp_url() ); ?>" aria-label="<?php esc_attr_e( 'Chat with BIM Ally on WhatsApp', 'bim-ally' ); ?>" target="_blank" rel="noopener"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.6c0 2.4.7 4.7 1.9 6.7L3 29l6.9-2.1c1.9 1 4 1.6 6.1 1.6 7 0 12.7-5.7 12.7-12.7S23 3 16 3zm0 23.2c-1.9 0-3.8-.5-5.4-1.5l-.4-.2-4.1 1.2 1.3-4-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.6C5.4 9.8 10.1 5.2 16 5.2s10.6 4.7 10.6 10.5S21.8 26.2 16 26.2zm5.8-7.8c-.3-.2-1.9-.9-2.2-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.6-.9-.8-1.6-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.6.1-.2 0-.4 0-.6l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.8s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.7 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.9-.8 2.2-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.3-.6-.4z"/></svg></a>
<?php wp_footer(); ?>
</body>
</html>
