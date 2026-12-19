<?php
/**
 * Template helpers: default menus, header/footer pieces, heroes, breadcrumbs.
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

/**
 * Default navigation. Used as the fallback when no menu is assigned, and by the
 * demo importer to build real WordPress menus. Paths are relative to home_url().
 */
function bimally_default_menus() {
	$svc = array(
		array( 'Architectural BIM', '/bim-services/architectural-bim/', 'building-2' ),
		array( 'Structural BIM', '/bim-services/structural-bim/', 'columns-3' ),
		array( 'MEP BIM', '/bim-services/mep-bim-services/', 'fan' ),
		array( 'Infrastructure BIM', '/bim-services/infrastructure-bim/', 'milestone' ),
		array( 'BIM Coordination', '/bim-services/bim-coordination/', 'git-merge' ),
		array( 'Shop Drawings', '/bim-services/shop-drawings/', 'ruler' ),
		array( 'Scan-to-BIM', '/bim-services/scan-to-bim/', 'scan-line' ),
		array( 'BIM Management & 4D/5D', '/bim-services/bim-management/', 'clipboard-check' ),
		array( 'Digital Engineering', '/bim-services/digital-engineering/', 'cpu' ),
	);
	$staff = array(
		array( 'Hire BIM Engineers', '/hire-bim-engineers/', 'user-plus' ),
		array( 'Onsite BIM Staffing', '/onsite-bim-staffing/', 'hard-hat' ),
		array( 'Remote BIM Engineers', '/remote-bim-engineers/', 'monitor-smartphone' ),
		array( 'Dedicated BIM Teams', '/dedicated-bim-team/', 'users-round' ),
		array( 'BIM Team Augmentation', '/bim-team-augmentation/', 'layers-3' ),
	);
	$deliv = array(
		array( 'End-to-End BIM Delivery', '/bim-project-delivery/', 'package-check' ),
		array( 'BIM Modeling Outsourcing', '/bim-modeling-services/', 'box' ),
		array( 'Offshore BIM Production', '/offshore-bim-production/', 'globe-2' ),
		array( 'BIM Coordination Projects', '/bim-services/bim-coordination/', 'git-merge' ),
		array( 'Shop Drawing Packages', '/bim-services/shop-drawings/', 'ruler' ),
		array( 'Scan-to-BIM & As-Built', '/bim-services/scan-to-bim/', 'scan-line' ),
		array( 'BIM QA & Model Auditing', '/bim-quality-assurance/', 'shield-check' ),
	);
	return array(
		'primary' => array(
			array( 'About', '/about/' ),
			array( 'BIM Services', '/bim-services/', '', array_merge( $svc, array( array( 'All BIM services →', '/bim-services/', '', 'all' ) ) ) ),
			array( 'BIM Staffing', '/bim-staffing-services/', '', array_merge( $staff, array( array( 'Staffing overview →', '/bim-staffing-services/', '', 'all' ) ) ) ),
			array( 'Project Delivery', '/bim-project-delivery/', '', array_merge( $deliv, array( array( 'Delivery overview →', '/bim-project-delivery/', '', 'all' ) ) ) ),
			array( 'Industries', '/industries/' ),
			array( 'Projects', '/projects/' ),
			array( 'Resources', '/resources/' ),
			array( 'Careers', '/careers/' ),
		),
		'footer_services' => array_slice( $svc, 0, 6 ),
		'footer_staffing' => array_merge( array_slice( $staff, 1 ), array_slice( $deliv, 0, 1 ) ),
		'footer_company'  => array(
			array( 'About BIM Ally', '/about/' ), array( 'Projects', '/projects/' ), array( 'Industries', '/industries/' ),
			array( 'BIM Insights', '/insights/' ), array( 'FAQs & software', '/resources/' ), array( 'Careers', '/careers/' ), array( 'Contact', '/contact/' ),
			array( 'Company profile (PDF)', '{{theme}}/assets/BIM-Ally-Company-Profile.pdf', '', 'download' ),
		),
	);
}

function bimally_url( $path ) {
	if ( 0 === strpos( $path, '{{theme}}' ) ) {
		return BIMALLY_URI . substr( $path, 9 );
	}
	return home_url( $path );
}

function bimally_logo( $light = false ) {
	if ( has_custom_logo() ) {
		$id = get_theme_mod( 'custom_logo' );
		return wp_get_attachment_image( $id, 'full', false, array( 'class' => 'logo-mark', 'alt' => esc_attr( get_bloginfo( 'name' ) ) . ' logo' ) );
	}
	$c = $light ? '#fff' : 'currentColor';
	return '<svg class="logo-mark" viewBox="0 0 40 40" fill="none" role="img" aria-label="' . esc_attr( get_bloginfo( 'name' ) ) . ' logo"><path d="M6 30 20 8l14 22" stroke="#e0562b" stroke-width="3.2" stroke-linejoin="round"/><path d="M12 30h16M15 24h10" stroke="' . $c . '" stroke-width="3.2" stroke-linecap="round"/></svg>';
}

function bimally_i( $name ) {
	return '<i data-lucide="' . esc_attr( $name ) . '" aria-hidden="true"></i>';
}

/** Desktop menu. */
function bimally_nav_desktop() {
	if ( has_nav_menu( 'primary' ) ) {
		wp_nav_menu( array( 'theme_location' => 'primary', 'container' => false, 'menu_class' => 'menu', 'items_wrap' => '<ul class="%2$s">%3$s</ul>', 'walker' => new BIMAlly_Walker_Desktop(), 'depth' => 2 ) );
		return;
	}
	$here = trailingslashit( strtok( isset( $_SERVER['REQUEST_URI'] ) ? wp_unslash( $_SERVER['REQUEST_URI'] ) : '/', '?' ) );
	echo '<ul class="menu">';
	foreach ( bimally_default_menus()['primary'] as $it ) {
		$act = ( 0 === strpos( $here, wp_parse_url( home_url( $it[1] ), PHP_URL_PATH ) ) ) ? ' class="act"' : '';
		echo '<li><a href="' . esc_url( bimally_url( $it[1] ) ) . '"' . $act . '>' . esc_html( $it[0] ) . ( ! empty( $it[3] ) ? bimally_i( 'chevron-down' ) : '' ) . '</a>';
		if ( ! empty( $it[3] ) ) {
			echo '<div class="drop">';
			foreach ( $it[3] as $c ) {
				echo '<a href="' . esc_url( bimally_url( $c[1] ) ) . '"' . ( ! empty( $c[3] ) ? ' class="all"' : '' ) . '>' . ( ! empty( $c[2] ) ? bimally_i( $c[2] ) : '' ) . esc_html( $c[0] ) . '</a>';
			}
			echo '</div>';
		}
		echo '</li>';
	}
	echo '</ul>';
}

/** Mobile menu. */
function bimally_nav_mobile() {
	echo '<a href="' . esc_url( home_url( '/' ) ) . '">' . esc_html__( 'Home', 'bim-ally' ) . '</a>';
	if ( has_nav_menu( 'primary' ) ) {
		wp_nav_menu( array( 'theme_location' => 'primary', 'container' => false, 'items_wrap' => '%3$s', 'walker' => new BIMAlly_Walker_Mobile(), 'depth' => 2 ) );
	} else {
		foreach ( bimally_default_menus()['primary'] as $it ) {
			if ( empty( $it[3] ) ) {
				echo '<a href="' . esc_url( bimally_url( $it[1] ) ) . '">' . esc_html( $it[0] ) . '</a>';
				continue;
			}
			echo '<details><summary>' . esc_html( $it[0] ) . '</summary><a href="' . esc_url( bimally_url( $it[1] ) ) . '">Overview</a>';
			foreach ( $it[3] as $c ) {
				if ( empty( $c[3] ) ) {
					echo '<a href="' . esc_url( bimally_url( $c[1] ) ) . '">' . esc_html( $c[0] ) . '</a>';
				}
			}
			echo '</details>';
		}
	}
	echo '<a href="' . esc_url( home_url( '/contact/' ) ) . '">' . esc_html__( 'Contact', 'bim-ally' ) . '</a>';
	echo '<a class="btn btn-primary" href="' . esc_url( home_url( '/hire-bim-engineers/' ) ) . '">' . esc_html__( 'Hire BIM Professionals', 'bim-ally' ) . ' ' . bimally_i( 'arrow-up-right' ) . '</a>';
}

/** Footer column. */
function bimally_footer_menu( $location ) {
	echo '<ul>';
	if ( has_nav_menu( $location ) ) {
		wp_nav_menu( array( 'theme_location' => $location, 'container' => false, 'items_wrap' => '%3$s', 'walker' => new BIMAlly_Walker_List(), 'depth' => 1 ) );
	} else {
		foreach ( bimally_default_menus()[ $location ] as $it ) {
			$dl = ( isset( $it[3] ) && 'download' === $it[3] ) ? ' download' : '';
			echo '<li><a href="' . esc_url( bimally_url( $it[1] ) ) . '"' . $dl . '>' . esc_html( $it[0] ) . '</a></li>';
		}
	}
	echo '</ul>';
}

/** "Three ways in" conversion strip shown above the footer (strategy §13). */
function bimally_paths_strip() {
	$paths = array(
		array( '/hire-bim-engineers/', 'Hire BIM Professionals', 'Need one or more BIM resources' ),
		array( '/dedicated-bim-team/#team-form', 'Build a Dedicated BIM Team', 'Need ongoing or multi-discipline capacity' ),
		array( '/contact/#proposal', 'Outsource a BIM Project', 'Need a defined scope and deliverables' ),
	);
	echo '<section class="paths3" aria-label="' . esc_attr__( 'Ways to work with BIM Ally', 'bim-ally' ) . '"><div class="wrap"><p class="hand">three ways in. pick the one that sounds like you →</p>';
	foreach ( $paths as $n => $p ) {
		printf( '<a href="%s"><span class="mono">%02d</span><b>%s</b><small>%s</small>%s</a>', esc_url( home_url( $p[0] ) ), $n + 1, esc_html( $p[1] ), esc_html( $p[2] ), bimally_i( 'arrow-up-right' ) );
	}
	echo '</div></section>';
}

/** Breadcrumb trail as [ [label, url|null], ... ] for the current view. */
function bimally_breadcrumbs() {
	$trail = array( array( __( 'Home', 'bim-ally' ), home_url( '/' ) ) );
	if ( is_singular( 'bim_service' ) ) {
		$trail[] = array( 'BIM Services', home_url( '/bim-services/' ) );
	} elseif ( is_singular( 'bim_project' ) ) {
		$trail[] = array( 'Projects', home_url( '/projects/' ) );
	} elseif ( is_singular( 'bim_job' ) ) {
		$trail[] = array( 'Careers', home_url( '/careers/' ) );
	} elseif ( is_singular( 'post' ) ) {
		$pfp = (int) get_option( 'page_for_posts' );
		$trail[] = array( $pfp ? get_the_title( $pfp ) : 'BIM Insights', $pfp ? get_permalink( $pfp ) : home_url( '/insights/' ) );
	} elseif ( is_page() ) {
		foreach ( array_reverse( get_post_ancestors( get_the_ID() ) ) as $a ) {
			$trail[] = array( get_the_title( $a ), get_permalink( $a ) );
		}
	}
	if ( is_singular() && ! is_front_page() ) {
		$trail[] = array( get_the_title(), null );
	} elseif ( is_home() ) {
		$trail[] = array( single_post_title( '', false ) ?: 'BIM Insights', null );
	} elseif ( is_category() || is_tag() || is_tax() ) {
		$trail[] = array( single_term_title( '', false ), null );
	} elseif ( is_search() ) {
		$trail[] = array( sprintf( __( 'Search: %s', 'bim-ally' ), get_search_query() ), null );
	} elseif ( is_404() ) {
		$trail[] = array( __( 'Page not found', 'bim-ally' ), null );
	}
	return $trail;
}

function bimally_breadcrumbs_html() {
	$out = array();
	foreach ( bimally_breadcrumbs() as $i => $c ) {
		if ( $i ) {
			$out[] = '<span class="sep">/</span>';
		}
		$out[] = $c[1] ? '<a href="' . esc_url( $c[1] ) . '">' . esc_html( $c[0] ) . '</a>' : '<span aria-current="page">' . esc_html( $c[0] ) . '</span>';
	}
	return '<nav class="crumbs hero-in" aria-label="Breadcrumb">' . implode( '', $out ) . '</nav>';
}

/**
 * Hero used by theme templates (blog, jobs, projects, archives).
 * Imported pages carry their own hero inside the content.
 */
function bimally_template_hero( $h1, $lead = '', $bg = '', $ctas = array(), $extra = '' ) {
	$bg = $bg ? $bg : 'https://images.unsplash.com/photo-1503387837-b154d5074bd2?w=1800&q=70&auto=format&fit=crop';
	echo '<header class="phero short"><div class="phero-bg" style="background-image:url(\'' . esc_url( $bg ) . '\')" role="presentation"></div><div class="phero-grid"></div><div class="wrap phero-inner"><div>';
	echo bimally_breadcrumbs_html(); // phpcs:ignore WordPress.Security.EscapeOutput -- escaped above.
	echo '<h1 class="hero-in">' . wp_kses_post( $h1 ) . '</h1>';
	if ( $lead ) {
		echo '<p class="lead hero-in">' . wp_kses_post( $lead ) . '</p>';
	}
	if ( $ctas ) {
		echo '<div class="ctas hero-in">';
		foreach ( $ctas as $k => $c ) {
			printf( '<a href="%s" class="btn %s">%s %s</a>', esc_url( $c[0] ), $k ? 'btn-ghost' : 'btn-primary', esc_html( $c[1] ), bimally_i( $c[2] ) );
		}
		echo '</div>';
	}
	echo $extra; // phpcs:ignore WordPress.Security.EscapeOutput -- built by theme.
	echo '</div></div></header>';
}

/** Generic CTA band used in templates. */
function bimally_cta_band( $h2 = "Let's get your BIM team sorted.", $p = "Tell us what you're building and where you're stretched. We'll come back with people or a plan, usually within one working day." ) {
	echo '<section class="s tight"><div class="wrap"><div class="cta-box rv"><svg class="cta-lines" viewBox="0 0 400 400" fill="none" stroke="#fff" stroke-width="1.2" aria-hidden="true"><path d="M80 360 200 40l120 320M120 260h160M150 180h100M200 40v320M80 360h240"/></svg>';
	echo '<h2>' . esc_html( $h2 ) . '</h2><p>' . esc_html( $p ) . '</p><div class="ctas">';
	echo '<a href="' . esc_url( home_url( '/hire-bim-engineers/' ) ) . '" class="btn btn-dark">Hire BIM Professionals ' . bimally_i( 'users' ) . '</a>';
	echo '<a href="' . esc_url( home_url( '/contact/#proposal' ) ) . '" class="btn btn-ghost">Request Project Proposal ' . bimally_i( 'file-text' ) . '</a>';
	echo '</div></div></div></section>';
}

/** Featured image or a sensible fallback, always with alt text. */
function bimally_card_image( $post_id, $size = 'bimally-card' ) {
	if ( has_post_thumbnail( $post_id ) ) {
		$alt = get_post_meta( get_post_thumbnail_id( $post_id ), '_wp_attachment_image_alt', true );
		return get_the_post_thumbnail( $post_id, $size, array( 'loading' => 'lazy', 'alt' => $alt ? $alt : get_the_title( $post_id ) ) );
	}
	$url = get_post_meta( $post_id, '_bimally_image_url', true );
	if ( ! $url ) {
		$url = 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=70&auto=format&fit=crop';
	}
	$alt = get_post_meta( $post_id, '_bimally_image_alt', true );
	return '<img src="' . esc_url( $url ) . '" alt="' . esc_attr( $alt ? $alt : get_the_title( $post_id ) ) . '" loading="lazy" width="800" height="520">';
}
