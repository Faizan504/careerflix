<?php
/**
 * One-click demo import: pages, services, projects, blog posts, menus-free
 * navigation, front page, posts page and permalinks.
 *
 * After activation a popup appears in the dashboard. The import can be run
 * again from Appearance > AEC7D Setup; existing items (matched by slug) are
 * skipped, never overwritten, unless "Update existing" is ticked.
 *
 * @package AEC7D
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function aec7d_demo_data() {
	$file = AEC7D_DIR . '/inc/demo-content.json';
	if ( ! file_exists( $file ) ) {
		return array();
	}
	$data = json_decode( file_get_contents( $file ), true ); // phpcs:ignore
	return isset( $data['items'] ) ? $data['items'] : array();
}

/**
 * Flag the popup on activation.
 */
add_action(
	'after_switch_theme',
	function () {
		if ( ! get_option( 'aec7d_imported' ) ) {
			update_option( 'aec7d_show_import', 1 );
		}
	}
);

/**
 * Run the import. Returns counts.
 */
function aec7d_run_import( $update = false ) {
	@set_time_limit( 300 ); // phpcs:ignore
	kses_remove_filters();
	$counts = array( 'created' => 0, 'updated' => 0, 'skipped' => 0 );
	$items  = aec7d_demo_data();
	$ids    = array();

	$cat_id = 0;
	$term   = term_exists( 'BIM Guides', 'category' );
	if ( ! $term ) {
		$term = wp_insert_term( 'BIM Guides', 'category', array( 'slug' => 'bim-guides', 'description' => 'Practical BIM guides from AEC7D on BIM staffing, BIM execution plans, LOD and clash coordination for construction projects in Dubai, the UAE and the GCC.' ) );
	}
	if ( ! is_wp_error( $term ) ) {
		$cat_id = (int) ( is_array( $term ) ? $term['term_id'] : $term );
		if ( ! trim( term_description( $cat_id ) ) || $update ) {
			wp_update_term( $cat_id, 'category', array( 'description' => 'Practical BIM guides from AEC7D on BIM staffing, BIM execution plans, LOD and clash coordination for construction projects in Dubai, the UAE and the GCC.' ) );
		}
	}

	// Parents first.
	usort(
		$items,
		function ( $a, $b ) {
			return ( '' === $a['parent'] ? 0 : 1 ) - ( '' === $b['parent'] ? 0 : 1 );
		}
	);

	foreach ( $items as $it ) {
		$existing = get_posts(
			array(
				'name'           => $it['slug'],
				'post_type'      => $it['type'],
				'post_status'    => 'any',
				'posts_per_page' => 1,
				'fields'         => 'ids',
			)
		);
		$id = $existing ? (int) $existing[0] : 0;
		if ( $id && ! $update && 'publish' === get_post_status( $id ) ) {
			$ids[ $it['slug'] ] = $id;
			$counts['skipped']++;
			continue;
		}
		$content = '' !== trim( $it['content'] ) ? "<!-- wp:html -->\n" . $it['content'] . "\n<!-- /wp:html -->" : '';
		$post    = array(
			'post_type'    => $it['type'],
			'post_name'    => $it['slug'],
			'post_title'   => $it['title'],
			'post_content' => $content,
			'post_excerpt' => $it['excerpt'],
			'post_status'  => 'publish',
			'menu_order'   => (int) $it['menu_order'],
			'comment_status' => 'closed',
			'ping_status'  => 'closed',
		);
		if ( '' !== $it['parent'] && isset( $ids[ $it['parent'] ] ) ) {
			$post['post_parent'] = $ids[ $it['parent'] ];
		}
		if ( $id ) {
			$post['ID'] = $id;
			$id = wp_update_post( wp_slash( $post ), true );
			$counts['updated']++;
		} else {
			$id = wp_insert_post( wp_slash( $post ), true );
			$counts['created']++;
		}
		if ( is_wp_error( $id ) || ! $id ) {
			continue;
		}
		$ids[ $it['slug'] ] = $id;

		$meta = array();
		foreach ( array( 'seo_title', 'seo_desc', 'kicker', 'h1', 'lead', 'summary', 'hero_img', 'hero_cta', 'service', 'thumb_alt' ) as $k ) {
			if ( isset( $it[ $k ] ) && '' !== $it[ $k ] ) {
				$meta[ $k ] = $it[ $k ];
			}
		}
		foreach ( array( 'crumbs', 'faq', 'area' ) as $k ) {
			if ( ! empty( $it[ $k ] ) ) {
				$meta[ $k ] = is_string( $it[ $k ] ) ? $it[ $k ] : wp_json_encode( $it[ $k ] );
			}
		}
		foreach ( $meta as $k => $v ) {
			update_post_meta( $id, '_aec7d_' . $k, wp_slash( $v ) );
		}
		// Popular SEO plugins read their own keys: pre-fill them so nothing is lost if one is installed later.
		if ( ! empty( $it['seo_title'] ) ) {
			update_post_meta( $id, '_yoast_wpseo_title', $it['seo_title'] );
			update_post_meta( $id, 'rank_math_title', $it['seo_title'] );
			update_post_meta( $id, '_aioseo_title', $it['seo_title'] );
		}
		if ( ! empty( $it['seo_desc'] ) ) {
			update_post_meta( $id, '_yoast_wpseo_metadesc', $it['seo_desc'] );
			update_post_meta( $id, 'rank_math_description', $it['seo_desc'] );
			update_post_meta( $id, '_aioseo_description', $it['seo_desc'] );
		}
		if ( 'post' === $it['type'] && $cat_id ) {
			wp_set_post_categories( $id, array( $cat_id ) );
			if ( ! empty( $it['tag'] ) ) {
				wp_set_post_tags( $id, $it['tag'] );
			}
		}
	}
	kses_init_filters();

	// Remove WordPress sample content if untouched.
	$hello = get_page_by_path( 'hello-world', OBJECT, 'post' );
	if ( $hello && 'publish' === $hello->post_status ) {
		wp_trash_post( $hello->ID );
	}
	$sample = get_page_by_path( 'sample-page' );
	if ( $sample && 'publish' === $sample->post_status ) {
		wp_trash_post( $sample->ID );
	}

	// Reading settings.
	if ( isset( $ids['home'] ) ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $ids['home'] );
	}
	if ( isset( $ids['insights'] ) ) {
		update_option( 'page_for_posts', $ids['insights'] );
	}
	if ( isset( $ids['privacy-policy'] ) ) {
		update_option( 'wp_page_for_privacy_policy', $ids['privacy-policy'] );
	}
	if ( 'AEC7D' !== get_option( 'blogname' ) && in_array( get_option( 'blogname' ), array( '', 'My WordPress Website', 'My Blog', 'WordPress' ), true ) ) {
		update_option( 'blogname', 'AEC7D' );
	}
	if ( in_array( get_option( 'blogdescription' ), array( '', 'Just another WordPress site' ), true ) ) {
		update_option( 'blogdescription', 'BIM Services & BIM Staffing in Dubai, UAE & GCC' );
	}
	update_option( 'blog_public', 1 );

	// Pretty permalinks: the SEO URLs from the scope depend on them.
	global $wp_rewrite;
	if ( '/%postname%/' !== get_option( 'permalink_structure' ) ) {
		$wp_rewrite->set_permalink_structure( '/%postname%/' );
	}
	aec7d_register_post_types();
	flush_rewrite_rules( false );

	update_option( 'aec7d_imported', time() );
	delete_option( 'aec7d_show_import' );
	return $counts;
}

/**
 * Admin POST handler.
 */
function aec7d_import_handler() {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( esc_html__( 'You are not allowed to import content.', 'aec7d' ) );
	}
	check_admin_referer( 'aec7d_import' );
	$update = ! empty( $_POST['aec7d_update'] );
	$c      = aec7d_run_import( $update );
	wp_safe_redirect( add_query_arg( array( 'page' => 'aec7d-setup', 'done' => 1, 'c' => $c['created'], 'u' => $c['updated'], 's' => $c['skipped'] ), admin_url( 'themes.php' ) ) );
	exit;
}
add_action( 'admin_post_aec7d_import', 'aec7d_import_handler' );

add_action(
	'admin_post_aec7d_dismiss_import',
	function () {
		check_admin_referer( 'aec7d_dismiss' );
		if ( current_user_can( 'manage_options' ) ) {
			delete_option( 'aec7d_show_import' );
		}
		wp_safe_redirect( wp_get_referer() ? wp_get_referer() : admin_url() );
		exit;
	}
);

/**
 * Summary of what will be imported.
 */
function aec7d_import_summary() {
	$n = array( 'page' => 0, 'aec_service' => 0, 'aec_project' => 0, 'post' => 0 );
	foreach ( aec7d_demo_data() as $it ) {
		if ( isset( $n[ $it['type'] ] ) ) {
			$n[ $it['type'] ]++;
		}
	}
	return $n;
}

function aec7d_import_form( $popup = false ) {
	$n = aec7d_import_summary();
	?>
	<ul class="aec7d-list">
		<li><span class="dashicons dashicons-admin-page"></span> <?php echo esc_html( sprintf( '%d pages (home, staffing, delivery, industries, GCC, about, contact…)', $n['page'] ) ); ?></li>
		<li><span class="dashicons dashicons-hammer"></span> <?php echo esc_html( sprintf( '%d BIM service pages', $n['aec_service'] ) ); ?></li>
		<li><span class="dashicons dashicons-portfolio"></span> <?php echo esc_html( sprintf( '%d project / sector pages', $n['aec_project'] ) ); ?></li>
		<li><span class="dashicons dashicons-welcome-write-blog"></span> <?php echo esc_html( sprintf( '%d blog guides (Insights)', $n['post'] ) ); ?></li>
		<li><span class="dashicons dashicons-search"></span> <?php esc_html_e( 'Meta titles, meta descriptions, FAQs, breadcrumbs and schema for every item', 'aec7d' ); ?></li>
		<li><span class="dashicons dashicons-admin-settings"></span> <?php esc_html_e( 'Home page, Insights blog page and /%postname%/ permalinks set for you', 'aec7d' ); ?></li>
	</ul>
	<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>" class="aec7d-import-form">
		<input type="hidden" name="action" value="aec7d_import">
		<?php wp_nonce_field( 'aec7d_import' ); ?>
		<?php if ( ! $popup && get_option( 'aec7d_imported' ) ) : ?>
			<p><label><input type="checkbox" name="aec7d_update" value="1"> <?php esc_html_e( 'Overwrite items that already exist with the original demo content', 'aec7d' ); ?></label></p>
		<?php endif; ?>
		<button type="submit" class="button button-primary button-hero aec7d-go"><?php esc_html_e( 'Import all content', 'aec7d' ); ?></button>
	</form>
	<?php
}

/**
 * Popup in the dashboard after activation.
 */
function aec7d_import_popup() {
	if ( ! current_user_can( 'manage_options' ) || ! get_option( 'aec7d_show_import' ) ) {
		return;
	}
	$screen = get_current_screen();
	if ( $screen && 'appearance_page_aec7d-setup' === $screen->id ) {
		return;
	}
	$dismiss = wp_nonce_url( admin_url( 'admin-post.php?action=aec7d_dismiss_import' ), 'aec7d_dismiss' );
	?>
	<div class="aec7d-modal" role="dialog" aria-modal="true" aria-labelledby="aec7d-modal-title">
		<div class="aec7d-box">
			<img src="<?php echo esc_url( AEC7D_URI . '/assets/img/aec7d-logo-dark.png' ); ?>" alt="AEC7D logo" width="150" class="aec7d-logo">
			<h2 id="aec7d-modal-title"><?php esc_html_e( 'Import the AEC7D website content?', 'aec7d' ); ?></h2>
			<p><?php esc_html_e( 'One click adds everything the site needs:', 'aec7d' ); ?></p>
			<?php aec7d_import_form( true ); ?>
			<p class="aec7d-later"><a href="<?php echo esc_url( $dismiss ); ?>"><?php esc_html_e( 'Not now', 'aec7d' ); ?></a> · <?php esc_html_e( 'You can import later from Appearance › AEC7D Setup.', 'aec7d' ); ?></p>
		</div>
	</div>
	<?php
}
add_action( 'admin_footer', 'aec7d_import_popup' );

add_action(
	'admin_head',
	function () {
		?>
		<style>
		.aec7d-modal{position:fixed;inset:0;background:rgba(23,23,23,.72);z-index:100000;display:flex;align-items:center;justify-content:center;padding:20px}
		.aec7d-box{background:#fff;max-width:540px;width:100%;border-radius:14px;padding:34px 36px;box-shadow:0 30px 80px rgba(0,0,0,.35);border-top:5px solid #fc8902;max-height:92vh;overflow:auto}
		.aec7d-box h2{font-size:22px;margin:14px 0 6px}
		.aec7d-list{margin:14px 0 20px}.aec7d-list li{display:flex;gap:8px;align-items:center;margin:0 0 8px}
		.aec7d-list .dashicons{color:#fc8902}
		.aec7d-go.button-primary{background:#fc8902!important;border-color:#e07800!important;color:#fff!important}
		.aec7d-go[disabled]{opacity:.7}
		.aec7d-later{color:#666;margin-top:16px;font-size:12px}
		.aec7d-setup{max-width:720px;background:#fff;padding:24px 30px;border:1px solid #dcdcde;border-radius:8px;margin-top:16px}
		</style>
		<script>document.addEventListener('submit',function(e){if(e.target.classList.contains('aec7d-import-form')){var b=e.target.querySelector('.aec7d-go');b.disabled=true;b.textContent='Importing… please wait';}});</script>
		<?php
	}
);

/**
 * Appearance > AEC7D Setup.
 */
add_action(
	'admin_menu',
	function () {
		add_theme_page( __( 'AEC7D Setup', 'aec7d' ), __( 'AEC7D Setup', 'aec7d' ), 'manage_options', 'aec7d-setup', 'aec7d_setup_page' );
	}
);

function aec7d_setup_page() {
	?>
	<div class="wrap">
		<h1><?php esc_html_e( 'AEC7D Setup', 'aec7d' ); ?></h1>
		<?php if ( isset( $_GET['done'] ) ) : // phpcs:ignore ?>
			<div class="notice notice-success"><p>
				<?php
				echo esc_html(
					sprintf(
						/* translators: 1: created, 2: updated, 3: skipped */
						__( 'Import finished: %1$d created, %2$d updated, %3$d already existed.', 'aec7d' ),
						absint( $_GET['c'] ?? 0 ), // phpcs:ignore
						absint( $_GET['u'] ?? 0 ), // phpcs:ignore
						absint( $_GET['s'] ?? 0 ) // phpcs:ignore
					)
				);
				?>
				<a href="<?php echo esc_url( home_url( '/' ) ); ?>" target="_blank"><?php esc_html_e( 'View site', 'aec7d' ); ?> →</a></p></div>
		<?php endif; ?>
		<div class="aec7d-setup">
			<h2><?php esc_html_e( 'One-click content import', 'aec7d' ); ?></h2>
			<?php aec7d_import_form(); ?>
			<hr>
			<h2><?php esc_html_e( 'After importing', 'aec7d' ); ?></h2>
			<ol>
				<li><?php echo wp_kses_post( __( 'Set the address that receives form enquiries in <b>Appearance › Customize › AEC7D Contact & Forms</b>.', 'aec7d' ) ); ?></li>
				<li><?php esc_html_e( 'Install an SMTP plugin (e.g. WP Mail SMTP) so enquiry emails are delivered reliably. Every enquiry is also saved under Enquiries in the dashboard.', 'aec7d' ); ?></li>
				<li><?php esc_html_e( 'Edit any page: the "AEC7D Page Settings" box holds its meta title, meta description, hero and "In short" summary.', 'aec7d' ); ?></li>
				<li><?php esc_html_e( 'Optional: Yoast SEO or Rank Math. The theme hands titles and descriptions to them automatically and the imported values are already filled in.', 'aec7d' ); ?></li>
			</ol>
		</div>
	</div>
	<?php
}
