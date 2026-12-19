<?php
/**
 * One-click demo import: Appearance → BIM Ally Setup.
 * Imports pages, BIM services, projects, jobs, blog posts, menus, front/blog page settings,
 * permalinks and SEO meta from demo/content.json. Safe to run again (matches by slug and updates).
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

add_action( 'admin_menu', function () {
	add_theme_page( __( 'BIM Ally Setup', 'bim-ally' ), __( 'BIM Ally Setup', 'bim-ally' ), 'manage_options', 'bimally-setup', 'bimally_setup_page' );
} );

add_action( 'after_switch_theme', function () {
	set_transient( 'bimally_activation_notice', 1, WEEK_IN_SECONDS );
} );

add_action( 'admin_notices', function () {
	if ( ! get_transient( 'bimally_activation_notice' ) || get_option( 'bimally_imported' ) || ! current_user_can( 'manage_options' ) ) {
		return;
	}
	$screen = get_current_screen();
	if ( $screen && 'appearance_page_bimally-setup' === $screen->id ) {
		return;
	}
	echo '<div class="notice notice-info is-dismissible"><p><strong>BIM Ally theme is active.</strong> Import all pages, services, projects, jobs, blog posts and menus in one click. <a class="button button-primary" href="' . esc_url( admin_url( 'themes.php?page=bimally-setup' ) ) . '">Run one-click setup</a></p></div>';
} );

function bimally_setup_page() {
	$report = get_transient( 'bimally_import_report' );
	delete_transient( 'bimally_import_report' );
	$data = bimally_demo_data();
	?>
	<div class="wrap">
		<h1>BIM Ally — One-click setup</h1>
		<?php if ( $report ) : ?>
			<div class="notice notice-success"><p><strong>Import complete.</strong></p><ul style="list-style:disc;margin-left:20px">
			<?php foreach ( $report as $line ) { echo '<li>' . esc_html( $line ) . '</li>'; } ?>
			</ul><p><a class="button button-primary" href="<?php echo esc_url( home_url( '/' ) ); ?>" target="_blank">View site</a></p></div>
		<?php endif; ?>
		<?php if ( ! $data ) : ?>
			<div class="notice notice-error"><p>demo/content.json is missing or unreadable.</p></div>
		<?php else : ?>
		<div class="card" style="max-width:720px">
			<h2>What gets imported</h2>
			<ul style="list-style:disc;margin-left:20px">
				<li><?php echo (int) count( $data['pages'] ); ?> pages (home, staffing, delivery, about, contact, legal…) with meta titles and descriptions</li>
				<li><?php echo (int) count( $data['services'] ); ?> BIM services (each with its own 3D hero and FAQ schema)</li>
				<li><?php echo (int) count( $data['projects'] ); ?> projects with sectors, <?php echo (int) count( $data['jobs'] ); ?> jobs with Google Jobs schema</li>
				<li><?php echo (int) count( $data['posts'] ); ?> blog articles with categories</li>
				<li>Header and footer menus, front page &amp; blog page, “Post name” permalinks</li>
			</ul>
			<form method="post" action="<?php echo esc_url( admin_url( 'admin-post.php' ) ); ?>">
				<?php wp_nonce_field( 'bimally_import' ); ?>
				<input type="hidden" name="action" value="bimally_import">
				<p><label><input type="checkbox" name="images" value="1" checked> Download images into the Media Library as featured images (with alt text). Takes about a minute.</label></p>
				<p><label><input type="checkbox" name="overwrite" value="1"> Overwrite content of items that already exist (otherwise only missing items are created)</label></p>
				<p><button class="button button-primary button-hero">Import demo content</button></p>
			</form>
			<?php if ( get_option( 'bimally_imported' ) ) : ?>
				<p><em>Last import: <?php echo esc_html( get_option( 'bimally_imported' ) ); ?></em></p>
			<?php endif; ?>
		</div>
		<div class="card" style="max-width:720px">
			<h2>After import</h2>
			<ol>
				<li>Set company details (phone, email, WhatsApp, address, map coordinates) in <a href="<?php echo esc_url( admin_url( 'customize.php?autofocus[section]=bimally_company' ) ); ?>">Customizer → BIM Ally company</a>. They feed the footer, schema and llms.txt.</li>
				<li>Enquiries from every form appear under <a href="<?php echo esc_url( admin_url( 'edit.php?post_type=bim_enquiry' ) ); ?>">Enquiries</a> and are emailed to the site admin address.</li>
				<li>Edit meta titles/descriptions in the “SEO &amp; GEO” box under each page. If you install Yoast or Rank Math, the theme hands SEO tags over to it.</li>
				<li>Submit <code><?php echo esc_html( home_url( '/wp-sitemap.xml' ) ); ?></code> to Google Search Console.</li>
			</ol>
		</div>
		<?php endif; ?>
	</div>
	<?php
}

function bimally_demo_data() {
	$file = BIMALLY_DIR . '/demo/content.json';
	if ( ! is_readable( $file ) ) {
		return null;
	}
	$data = json_decode( file_get_contents( $file ), true ); // phpcs:ignore WordPress.WP.AlternativeFunctions
	return is_array( $data ) ? $data + array( 'pages' => array(), 'services' => array(), 'projects' => array(), 'jobs' => array(), 'posts' => array() ) : null;
}

add_action( 'admin_post_bimally_import', function () {
	if ( ! current_user_can( 'manage_options' ) ) {
		wp_die( 'Not allowed' );
	}
	check_admin_referer( 'bimally_import' );
	$report = bimally_run_import( ! empty( $_POST['images'] ), ! empty( $_POST['overwrite'] ) );
	set_transient( 'bimally_import_report', $report, 300 );
	wp_safe_redirect( admin_url( 'themes.php?page=bimally-setup' ) );
	exit;
} );

/**
 * Run the import. Also callable from WP-CLI: wp eval 'bimally_run_import(true);'
 */
function bimally_run_import( $images = true, $overwrite = false ) {
	$data = bimally_demo_data();
	if ( ! $data ) {
		return array( 'No demo data found.' );
	}
	if ( function_exists( 'set_time_limit' ) ) {
		@set_time_limit( 600 ); // phpcs:ignore WordPress.PHP.NoSilencedErrors
	}
	kses_remove_filters(); // Content is trusted theme markup (forms, 3D stages, inline SVG).
	wp_defer_term_counting( true );
	$r   = array();
	$ids = array();

	// Pages (parents first).
	$n = 0;
	foreach ( $data['pages'] as $p ) {
		$parent         = ! empty( $p['parent'] ) && isset( $ids[ 'page:' . $p['parent'] ] ) ? $ids[ 'page:' . $p['parent'] ] : 0;
		$id             = bimally_upsert( 'page', $p, $overwrite, array( 'post_parent' => $parent, 'menu_order' => $n ) );
		$ids[ 'page:' . $p['slug'] ] = $id;
		$n++;
	}
	$r[] = sprintf( '%d pages', $n );

	$n = 0;
	foreach ( $data['services'] as $p ) {
		bimally_upsert( 'bim_service', $p, $overwrite, array( 'menu_order' => $n++ ), $images );
	}
	$r[] = sprintf( '%d BIM services', $n );

	$n = 0;
	foreach ( $data['projects'] as $p ) {
		$id = bimally_upsert( 'bim_project', $p, $overwrite, array( 'menu_order' => $n++ ), $images );
		if ( $id && ! empty( $p['sector'] ) ) {
			wp_set_object_terms( $id, $p['sector'], 'project_sector' );
		}
	}
	$r[] = sprintf( '%d projects', $n );

	$n = 0;
	foreach ( $data['jobs'] as $p ) {
		if ( ! empty( $p['meta']['_job_valid_days'] ) ) {
			$p['meta']['_job_valid_through'] = gmdate( 'Y-m-d', strtotime( '+' . (int) $p['meta']['_job_valid_days'] . ' days' ) );
			unset( $p['meta']['_job_valid_days'] );
		}
		$id = bimally_upsert( 'bim_job', $p, $overwrite, array( 'menu_order' => $n++ ) );
		if ( $id && ! empty( $p['discipline'] ) ) {
			wp_set_object_terms( $id, $p['discipline'], 'job_discipline' );
		}
	}
	$r[] = sprintf( '%d jobs', $n );

	$n = 0;
	foreach ( $data['posts'] as $i => $p ) {
		$extra = array();
		if ( ! empty( $p['days_ago'] ) ) {
			$extra['post_date'] = gmdate( 'Y-m-d H:i:s', strtotime( '-' . (int) $p['days_ago'] . ' days' ) );
		}
		$id = bimally_upsert( 'post', $p, $overwrite, $extra, $images );
		if ( $id && ! empty( $p['category'] ) ) {
			$cat = term_exists( $p['category'], 'category' );
			if ( ! $cat ) {
				$cat = wp_insert_term( $p['category'], 'category' );
			}
			if ( ! is_wp_error( $cat ) ) {
				wp_set_post_categories( $id, array( (int) $cat['term_id'] ) );
			}
			if ( ! empty( $p['tags'] ) ) {
				wp_set_post_tags( $id, $p['tags'] );
			}
		}
		$n++;
	}
	$r[] = sprintf( '%d blog posts', $n );

	// Reading settings.
	$front = get_page_by_path( $data['front_page'] ?? 'home' );
	$blog  = get_page_by_path( $data['posts_page'] ?? 'insights' );
	if ( $front ) {
		update_option( 'show_on_front', 'page' );
		update_option( 'page_on_front', $front->ID );
	}
	if ( $blog ) {
		update_option( 'page_for_posts', $blog->ID );
	}
	update_option( 'posts_per_page', 9 );
	update_option( 'blogdescription', $data['tagline'] ?? 'BIM Staffing, Outsourcing & Project Delivery in Dubai, UAE' );
	if ( ! empty( $data['site_title'] ) && in_array( get_option( 'blogname' ), array( '', 'My WordPress Website', 'My Blog' ), true ) ) {
		update_option( 'blogname', $data['site_title'] );
	}
	$uncat = get_term_by( 'slug', 'uncategorized', 'category' );
	if ( $uncat ) {
		wp_update_term( $uncat->term_id, 'category', array( 'name' => 'BIM Insights', 'slug' => 'bim-insights' ) );
	}
	$hello = get_page_by_path( 'hello-world', OBJECT, 'post' );
	if ( $hello ) {
		wp_delete_post( $hello->ID, true );
	}
	$sample = get_page_by_path( 'sample-page' );
	if ( $sample ) {
		wp_delete_post( $sample->ID, true );
	}
	$r[] = 'Front page and blog page set';

	// Menus.
	$r[] = bimally_import_menus();

	// Permalinks.
	global $wp_rewrite;
	if ( '/%postname%/' !== get_option( 'permalink_structure' ) ) {
		$wp_rewrite->set_permalink_structure( '/%postname%/' );
	}
	flush_rewrite_rules( false );
	update_option( 'bimally_flush', 1 ); // Post type rules need permalinks active at init: flush again next request.
	$r[] = 'Permalinks set to /%postname%/ and rewrite rules flushed';

	wp_defer_term_counting( false );
	kses_init_filters();
	delete_transient( 'bimally_llms' );
	update_option( 'bimally_imported', current_time( 'mysql' ) );
	return $r;
}

/** Create or update one item by slug; stores meta, SEO fields and (optionally) a featured image with alt text. */
function bimally_upsert( $type, $p, $overwrite, $extra = array(), $images = false ) {
	$existing = get_posts( array( 'name' => $p['slug'], 'post_type' => $type, 'post_status' => 'any', 'numberposts' => 1 ) );
	$existing = $existing ? $existing[0] : null;
	$arr = array_merge( array(
		'post_type'    => $type,
		'post_status'  => 'publish',
		'post_name'    => $p['slug'],
		'post_title'   => $p['title'],
		'post_content' => $p['content'] ?? '',
		'post_excerpt' => $p['excerpt'] ?? '',
		'comment_status' => 'closed',
		'post_author'  => bimally_import_author(),
		'ping_status'  => 'closed',
	), $extra );

	if ( $existing ) {
		if ( ! $overwrite ) {
			return $existing->ID;
		}
		$arr['ID'] = $existing->ID;
		$id        = wp_update_post( wp_slash( $arr ), true );
	} else {
		$id = wp_insert_post( wp_slash( $arr ), true );
	}
	if ( is_wp_error( $id ) || ! $id ) {
		return 0;
	}

	$meta = isset( $p['meta'] ) && is_array( $p['meta'] ) ? $p['meta'] : array();
	if ( ! empty( $p['meta_title'] ) ) {
		$meta['_bimally_title'] = $p['meta_title'];
	}
	if ( ! empty( $p['meta_desc'] ) ) {
		$meta['_bimally_desc'] = $p['meta_desc'];
	}
	if ( ! empty( $p['image'] ) ) {
		$meta['_bimally_image_url'] = $p['image'];
		$meta['_bimally_image_alt'] = $p['image_alt'] ?? $p['title'];
	}
	foreach ( $meta as $k => $v ) {
		update_post_meta( $id, $k, wp_slash( $v ) );
	}
	if ( ! empty( $p['template'] ) ) {
		update_post_meta( $id, '_wp_page_template', $p['template'] );
	}

	if ( $images && ! empty( $p['image'] ) && ! has_post_thumbnail( $id ) ) {
		$att = bimally_sideload( $p['image'], $id, $p['image_alt'] ?? $p['title'], $p['slug'] );
		if ( $att ) {
			set_post_thumbnail( $id, $att );
		}
	}
	return $id;
}

function bimally_sideload( $url, $post_id, $alt, $name ) {
	static $cache = array();
	if ( isset( $cache[ $url ] ) ) {
		return $cache[ $url ];
	}
	$found = get_posts( array( 'post_type' => 'attachment', 'meta_key' => '_bimally_source', 'meta_value' => $url, 'numberposts' => 1, 'fields' => 'ids' ) );
	if ( $found ) {
		return $cache[ $url ] = $found[0];
	}
	require_once ABSPATH . 'wp-admin/includes/file.php';
	require_once ABSPATH . 'wp-admin/includes/media.php';
	require_once ABSPATH . 'wp-admin/includes/image.php';
	$src = preg_replace( '/([?&])w=\d+/', '$1w=1600', $url );
	$tmp = download_url( $src, 60 );
	if ( is_wp_error( $tmp ) ) {
		return $cache[ $url ] = 0;
	}
	$file = array( 'name' => sanitize_file_name( $name ) . '-bim-ally.jpg', 'tmp_name' => $tmp );
	$att  = media_handle_sideload( $file, $post_id, $alt );
	if ( is_wp_error( $att ) ) {
		@unlink( $tmp ); // phpcs:ignore
		return $cache[ $url ] = 0;
	}
	update_post_meta( $att, '_wp_attachment_image_alt', $alt );
	update_post_meta( $att, '_bimally_source', $url );
	wp_update_post( array( 'ID' => $att, 'post_excerpt' => $alt ) );
	return $cache[ $url ] = $att;
}

function bimally_import_menus() {
	$menus = bimally_default_menus();
	$names = array(
		'primary'         => 'Main menu',
		'footer_services' => 'Footer — BIM services',
		'footer_staffing' => 'Footer — Staffing & delivery',
		'footer_company'  => 'Footer — Company',
	);
	$locations = get_theme_mod( 'nav_menu_locations', array() );
	foreach ( $menus as $loc => $items ) {
		$obj = wp_get_nav_menu_object( $names[ $loc ] );
		if ( $obj ) {
			foreach ( (array) wp_get_nav_menu_items( $obj->term_id ) as $old ) {
				wp_delete_post( $old->ID, true );
			}
			$menu_id = $obj->term_id;
		} else {
			$menu_id = wp_create_nav_menu( $names[ $loc ] );
		}
		if ( is_wp_error( $menu_id ) ) {
			continue;
		}
		foreach ( $items as $pos => $it ) {
			$parent = bimally_add_menu_item( $menu_id, $it, 0, $pos );
			if ( ! empty( $it[3] ) && is_array( $it[3] ) ) {
				foreach ( $it[3] as $cpos => $child ) {
					bimally_add_menu_item( $menu_id, $child, $parent, $cpos );
				}
			}
		}
		$locations[ $loc ] = $menu_id;
	}
	set_theme_mod( 'nav_menu_locations', $locations );
	return '4 menus created and assigned';
}

function bimally_add_menu_item( $menu_id, $it, $parent, $pos ) {
	$classes = array();
	if ( ! empty( $it[2] ) ) {
		$classes[] = 'icon-' . $it[2];
	}
	if ( ! empty( $it[3] ) && is_string( $it[3] ) ) {
		$classes[] = $it[3];
	}
	$args = array(
		'menu-item-title'     => $it[0],
		'menu-item-status'    => 'publish',
		'menu-item-parent-id' => $parent,
		'menu-item-position'  => $pos + 1,
		'menu-item-classes'   => implode( ' ', $classes ),
	);
	// Link to real objects where possible so menus follow slug changes.
	$path = trim( $it[1], '/' );
	$obj  = null;
	if ( 0 === strpos( $it[1], '{{theme}}' ) ) {
		$args['menu-item-type'] = 'custom';
		$args['menu-item-url']  = BIMALLY_URI . substr( $it[1], 9 );
	} elseif ( 0 === strpos( $path, 'bim-services/' ) && ( $obj = get_page_by_path( substr( $path, 13 ), OBJECT, 'bim_service' ) ) ) {
		$args += array( 'menu-item-type' => 'post_type', 'menu-item-object' => 'bim_service', 'menu-item-object-id' => $obj->ID );
	} elseif ( ( $obj = get_page_by_path( $path ) ) ) {
		$args += array( 'menu-item-type' => 'post_type', 'menu-item-object' => 'page', 'menu-item-object-id' => $obj->ID );
	} else {
		$args['menu-item-type'] = 'custom';
		$args['menu-item-url']  = home_url( $it[1] );
	}
	return wp_update_nav_menu_item( $menu_id, 0, $args );
}

/** Author for imported content: the current admin, or the first administrator (WP-CLI). */
function bimally_import_author() {
	$id = get_current_user_id();
	if ( ! $id ) {
		$admins = get_users( array( 'role' => 'administrator', 'number' => 1, 'fields' => 'ID' ) );
		$id     = $admins ? (int) $admins[0] : 1;
	}
	return $id;
}
