<?php
/**
 * SEO & GEO: meta titles/descriptions, Open Graph, JSON-LD schema, robots.txt, llms.txt
 * and the "AEC7D Page Settings" meta box.
 *
 * If Yoast SEO or Rank Math is active, this file leaves titles, descriptions,
 * canonical and Open Graph to that plugin and only adds Service/FAQ schema.
 *
 * @package AEC7D
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

function aec7d_seo_plugin_active() {
	return defined( 'WPSEO_VERSION' ) || class_exists( 'RankMath' ) || defined( 'AIOSEO_VERSION' );
}

function aec7d_seo_types() {
	return array( 'page', 'post', 'aec_service', 'aec_project' );
}

/* ---------------------------------------------------------------- titles & descriptions */

function aec7d_seo_title( $id = 0 ) {
	$id = $id ? $id : aec7d_context_id();
	$t  = $id ? get_post_meta( $id, '_aec7d_seo_title', true ) : '';
	return $t ? $t : '';
}

function aec7d_seo_desc( $id = 0 ) {
	$id = $id ? $id : aec7d_context_id();
	$d  = $id ? get_post_meta( $id, '_aec7d_seo_desc', true ) : '';
	if ( ! $d && $id ) {
		$d = has_excerpt( $id ) ? get_the_excerpt( $id ) : wp_trim_words( wp_strip_all_tags( strip_shortcodes( get_post_field( 'post_content', $id ) ) ), 28, '…' );
	}
	if ( ! $d && ( is_category() || is_tag() || is_tax() ) ) {
		$d = term_description();
		if ( ! trim( wp_strip_all_tags( $d ) ) ) {
			$d = sprintf( 'AEC7D articles on %s: practical BIM guidance for construction projects in Dubai, the UAE and the wider GCC.', single_term_title( '', false ) );
		}
	}
	if ( ! $d && ( is_front_page() || is_home() ) ) {
		$d = get_bloginfo( 'description' );
	}
	$d = trim( preg_replace( '/\s+/', ' ', wp_strip_all_tags( aec7d_resolve( (string) $d ) ) ) );
	if ( mb_strlen( $d ) > 160 ) {
		$d = rtrim( mb_substr( $d, 0, 157 ), " ,.;:-" ) . '…';
	}
	return $d;
}

function aec7d_document_title( $title ) {
	if ( aec7d_seo_plugin_active() ) {
		return $title;
	}
	$custom = aec7d_seo_title();
	return $custom ? $custom : $title;
}
add_filter( 'pre_get_document_title', 'aec7d_document_title', 20 );

/* Titles without a custom meta title read "Page name | AEC7D". */
add_filter(
	'document_title_separator',
	function () {
		return '|';
	}
);

/* ---------------------------------------------------------------- <head> output */

function aec7d_head_meta() {
	$id   = aec7d_context_id();
	$desc = aec7d_seo_desc( $id );
	$img  = aec7d_meta( $id, 'hero_img' );
	if ( ! $img && $id && has_post_thumbnail( $id ) ) {
		$img = get_the_post_thumbnail_url( $id, 'large' );
	}
	if ( ! $img ) {
		$img = 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=1200&h=630&q=80';
	}
	$img_alt = is_front_page() ? 'Dubai skyline: AEC7D BIM services, BIM staffing and project delivery across the UAE and GCC' : ( $id ? wp_strip_all_tags( aec7d_meta( $id, 'h1' ) ? aec7d_meta( $id, 'h1' ) : get_the_title( $id ) ) : get_bloginfo( 'name' ) );
	echo "\n<!-- AEC7D SEO -->\n";
	if ( ! aec7d_seo_plugin_active() ) {
		if ( $desc ) {
			echo '<meta name="description" content="' . esc_attr( $desc ) . '">' . "\n";
		}
		$robots = ( is_search() || is_404() || is_author() || is_date() || is_tag() || is_paged() ) ? 'noindex, follow' : 'index, follow, max-image-preview:large';
		echo '<meta name="robots" content="' . esc_attr( $robots ) . '">' . "\n";
		if ( is_front_page() ) {
			echo '<link rel="canonical" href="' . esc_url( home_url( '/' ) ) . '">' . "\n";
		} elseif ( is_home() && $id ) {
			echo '<link rel="canonical" href="' . esc_url( get_permalink( $id ) ) . '">' . "\n";
		}
		$url   = is_front_page() ? home_url( '/' ) : ( $id ? get_permalink( $id ) : home_url( add_query_arg( array() ) ) );
		$title = wp_get_document_title();
		$og    = array(
			'og:type'        => is_singular( 'post' ) ? 'article' : 'website',
			'og:site_name'   => get_bloginfo( 'name' ),
			'og:locale'      => 'en_AE',
			'og:title'       => $title,
			'og:description' => $desc,
			'og:url'         => $url,
			'og:image'       => $img,
			'og:image:alt'   => $img_alt,
			'article:published_time' => is_singular( 'post' ) ? get_the_date( 'c', $id ) : '',
			'article:modified_time'  => is_singular( 'post' ) ? get_the_modified_date( 'c', $id ) : '',
		);
		foreach ( $og as $k => $v ) {
			if ( $v ) {
				echo '<meta property="' . esc_attr( $k ) . '" content="' . esc_attr( $v ) . '">' . "\n";
			}
		}
		echo '<meta name="twitter:card" content="summary_large_image">' . "\n";
		foreach ( array( 'twitter:title' => $title, 'twitter:description' => $desc, 'twitter:image' => $img, 'twitter:image:alt' => $img_alt ) as $k => $v ) {
			if ( $v ) {
				echo '<meta name="' . esc_attr( $k ) . '" content="' . esc_attr( $v ) . '">' . "\n";
			}
		}
		if ( $id && is_singular() ) {
			echo '<link rel="alternate" hreflang="en-ae" href="' . esc_url( $url ) . '">' . "\n" . '<link rel="alternate" hreflang="x-default" href="' . esc_url( $url ) . '">' . "\n";
		} elseif ( is_front_page() ) {
			echo '<link rel="alternate" hreflang="en-ae" href="' . esc_url( home_url( '/' ) ) . '">' . "\n" . '<link rel="alternate" hreflang="x-default" href="' . esc_url( home_url( '/' ) ) . '">' . "\n";
		}
	}
	// GEO: region signals for Dubai-based business.
	echo '<meta name="geo.region" content="AE-DU">' . "\n" . '<meta name="geo.placename" content="Dubai">' . "\n" . '<meta name="geo.position" content="25.2048;55.2708">' . "\n" . '<meta name="ICBM" content="25.2048, 55.2708">' . "\n";
	echo '<link rel="alternate" type="text/plain" title="LLMs.txt" href="' . esc_url( home_url( '/llms.txt' ) ) . '">' . "\n";
	aec7d_schema( $id );
}
add_action( 'wp_head', 'aec7d_head_meta', 2 );

/* ---------------------------------------------------------------- JSON-LD */

function aec7d_org_schema() {
	return array(
		'@type'        => 'Organization',
		'@id'          => home_url( '/#org' ),
		'name'         => 'AEC7D',
		'alternateName'=> 'AEC7d Consultancy',
		'url'          => home_url( '/' ),
		'logo'         => AEC7D_URI . '/assets/img/aec7d-logo-dark.png',
		'email'        => 'info@aec7d.com',
		'description'  => 'Dubai-based BIM services, BIM staffing and project delivery partner for construction and infrastructure projects across the UAE and GCC.',
		'areaServed'   => array_map(
			function ( $n ) {
				return array( '@type' => 'Country', 'name' => $n );
			},
			array( 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Bahrain', 'Oman', 'Kuwait' )
		),
		'contactPoint' => array(
			array( '@type' => 'ContactPoint', 'telephone' => '+971551804191', 'contactType' => 'sales', 'email' => 'info@aec7d.com', 'areaServed' => 'AE', 'availableLanguage' => array( 'en' ) ),
			array( '@type' => 'ContactPoint', 'email' => 'jobs@aec7d.com', 'contactType' => 'human resources' ),
		),
		'sameAs'       => array(
			'https://www.linkedin.com/company/aec7d-consultancy-private-limited-bim-digital-engineering/',
			'https://www.instagram.com/aec7d_consultancy_pvt.ltd/',
			'https://www.facebook.com/profile.php?id=100088983500563',
		),
		'knowsAbout'   => array( 'Building Information Modeling', 'BIM coordination', 'Clash detection', 'MEP BIM', 'Scan to BIM', 'BIM staffing', 'ISO 19650', '4D BIM', '5D BIM', 'Revit', 'Navisworks', 'Civil 3D' ),
	);
}

function aec7d_schema( $id ) {
	$graph   = array();
	$plugin  = aec7d_seo_plugin_active();
	if ( ! $plugin ) {
		$graph[] = aec7d_org_schema();
		$graph[] = array( '@type' => 'WebSite', '@id' => home_url( '/#site' ), 'url' => home_url( '/' ), 'name' => get_bloginfo( 'name' ), 'publisher' => array( '@id' => home_url( '/#org' ) ), 'inLanguage' => 'en' );
	}
	if ( $id && ! is_404() ) {
		$url = is_front_page() ? home_url( '/' ) : get_permalink( $id );
		if ( ! $plugin ) {
			$page = array(
				'@type'        => is_singular( 'post' ) ? 'BlogPosting' : 'WebPage',
				'@id'          => $url . '#page',
				'url'          => $url,
				'name'         => wp_get_document_title(),
				'description'  => aec7d_seo_desc( $id ),
				'isPartOf'     => array( '@id' => home_url( '/#site' ) ),
				'about'        => array( '@id' => home_url( '/#org' ) ),
				'inLanguage'   => 'en',
				'dateModified' => get_post_modified_time( 'c', true, $id ),
			);
			if ( is_singular( 'post' ) ) {
				$page['headline']      = get_the_title( $id );
				$page['datePublished'] = get_post_time( 'c', true, $id );
				$page['author']        = array( '@id' => home_url( '/#org' ) );
				$page['publisher']     = array( '@id' => home_url( '/#org' ) );
			}
			$img = aec7d_meta( $id, 'hero_img' );
			if ( $img ) {
				$page['primaryImageOfPage'] = $img;
			}
			$graph[] = $page;
			if ( ! is_front_page() ) {
				$items = array( array( '@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => home_url( '/' ) ) );
				foreach ( aec7d_crumbs( $id ) as $i => $c ) {
					$items[] = array( '@type' => 'ListItem', 'position' => $i + 2, 'name' => $c[0], 'item' => $c[1] ? $c[1] : $url );
				}
				$graph[] = array( '@type' => 'BreadcrumbList', 'itemListElement' => $items );
			}
		}
		$service = aec7d_meta( $id, 'service' );
		if ( ! $service && 'aec_service' === get_post_type( $id ) ) {
			$service = get_the_title( $id );
		}
		if ( $service ) {
			$area = json_decode( aec7d_meta( $id, 'area' ), true );
			$graph[] = array(
				'@type'       => 'Service',
				'name'        => $service,
				'serviceType' => $service,
				'provider'    => array( '@id' => home_url( '/#org' ), '@type' => 'Organization', 'name' => 'AEC7D' ),
				'areaServed'  => $area ? $area : array( 'United Arab Emirates', 'Saudi Arabia', 'Qatar', 'Bahrain', 'Oman', 'Kuwait' ),
				'description' => aec7d_seo_desc( $id ),
				'url'         => $url,
			);
		}
		$faq = json_decode( (string) get_post_meta( $id, '_aec7d_faq', true ), true );
		if ( $faq ) {
			$graph[] = array(
				'@type'      => 'FAQPage',
				'mainEntity' => array_map(
					function ( $f ) {
						return array( '@type' => 'Question', 'name' => $f['q'], 'acceptedAnswer' => array( '@type' => 'Answer', 'text' => $f['a'] ) );
					},
					$faq
				),
			);
		}
	}
	if ( is_front_page() && ! $plugin ) {
		$services = get_posts( array( 'post_type' => 'aec_service', 'numberposts' => 20, 'orderby' => 'menu_order', 'order' => 'ASC' ) );
		if ( $services ) {
			$graph[] = array(
				'@type'           => 'ItemList',
				'name'            => 'AEC7D BIM services',
				'itemListElement' => array_map(
					function ( $p, $i ) {
						return array( '@type' => 'ListItem', 'position' => $i + 1, 'name' => $p->post_title, 'url' => get_permalink( $p ) );
					},
					$services,
					array_keys( $services )
				),
			);
		}
	}
	if ( $graph ) {
		echo '<script type="application/ld+json">' . wp_json_encode( array( '@context' => 'https://schema.org', '@graph' => $graph ), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "</script>\n";
	}
}

/* ---------------------------------------------------------------- robots.txt & llms.txt */

function aec7d_robots_txt( $output, $public ) {
	if ( ! $public ) {
		return $output;
	}
	$output .= "\n# AI and answer-engine crawlers are welcome (GEO)\n";
	foreach ( array( 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Bingbot' ) as $bot ) {
		$output .= "User-agent: {$bot}\nAllow: /\n";
	}
	if ( false === strpos( $output, 'Sitemap:' ) ) {
		$output .= "\nSitemap: " . home_url( '/wp-sitemap.xml' ) . "\n";
	}
	return $output;
}
add_filter( 'robots_txt', 'aec7d_robots_txt', 20, 2 );

function aec7d_llms_rewrite() {
	add_rewrite_rule( '^llms\.txt$', 'index.php?aec7d_llms=1', 'top' );
}
add_action( 'init', 'aec7d_llms_rewrite' );
add_filter(
	'query_vars',
	function ( $v ) {
		$v[] = 'aec7d_llms';
		return $v;
	}
);

function aec7d_llms_txt() {
	if ( ! get_query_var( 'aec7d_llms' ) ) {
		return;
	}
	header( 'Content-Type: text/plain; charset=utf-8' );
	$lines   = array( '# ' . get_bloginfo( 'name' ), '', '> AEC7D is a Dubai-based BIM services, BIM staffing and digital engineering company supporting construction and infrastructure projects across the UAE and GCC (Saudi Arabia, Qatar, Bahrain, Oman, Kuwait). 13+ years experience, 267+ projects, 483+ customers.', '', 'Contact: +971 55 180 4191 (Dubai) · info@aec7d.com · Careers: jobs@aec7d.com · Hours: Mon–Fri 9am–6pm GST', '' );
	$groups  = array(
		'Services' => array( 'post_type' => 'aec_service', 'orderby' => 'menu_order', 'order' => 'ASC' ),
		'Pages'    => array( 'post_type' => 'page', 'orderby' => 'menu_order title', 'order' => 'ASC' ),
		'Projects' => array( 'post_type' => 'aec_project', 'orderby' => 'menu_order', 'order' => 'ASC' ),
		'Insights' => array( 'post_type' => 'post' ),
	);
	foreach ( $groups as $label => $q ) {
		$posts = get_posts( array_merge( $q, array( 'numberposts' => 100, 'post_status' => 'publish' ) ) );
		if ( ! $posts ) {
			continue;
		}
		$lines[] = '## ' . $label;
		foreach ( $posts as $p ) {
			$lines[] = '- [' . $p->post_title . '](' . get_permalink( $p ) . '): ' . aec7d_seo_desc( $p->ID );
		}
		$lines[] = '';
	}
	echo esc_html( implode( "\n", $lines ) ); // phpcs:ignore
	exit;
}
add_action( 'template_redirect', 'aec7d_llms_txt', 1 );

/* ---------------------------------------------------------------- meta box */

function aec7d_meta_fields() {
	return array(
		'seo_title' => array( __( 'Meta title', 'aec7d' ), 'text', __( 'Shown in Google results and browser tabs. Aim for 50–60 characters.', 'aec7d' ) ),
		'seo_desc'  => array( __( 'Meta description', 'aec7d' ), 'textarea', __( 'Shown under the title in search results. Aim for 140–160 characters.', 'aec7d' ) ),
		'kicker'    => array( __( 'Hero label', 'aec7d' ), 'text', __( 'Small label above the heading, e.g. "MEP BIM · UAE".', 'aec7d' ) ),
		'h1'        => array( __( 'Hero heading (H1)', 'aec7d' ), 'text', __( 'Leave empty to use the title. Wrap a word in <em></em> to colour it orange.', 'aec7d' ) ),
		'lead'      => array( __( 'Hero intro', 'aec7d' ), 'textarea', '' ),
		'summary'   => array( __( '"In short" answer', 'aec7d' ), 'textarea', __( 'A one-paragraph direct answer. Helps AI answer engines quote the page (GEO).', 'aec7d' ) ),
		'hero_img'  => array( __( 'Hero image URL', 'aec7d' ), 'url', __( 'Leave empty to use the featured image.', 'aec7d' ) ),
	);
}

function aec7d_add_meta_box() {
	add_meta_box( 'aec7d_meta', __( 'AEC7D Page Settings (SEO, GEO & hero)', 'aec7d' ), 'aec7d_meta_box', aec7d_seo_types(), 'normal', 'high' );
}
add_action( 'add_meta_boxes', 'aec7d_add_meta_box' );

function aec7d_meta_box( $post ) {
	wp_nonce_field( 'aec7d_meta', 'aec7d_meta_nonce' );
	if ( aec7d_seo_plugin_active() ) {
		echo '<p><em>' . esc_html__( 'An SEO plugin is active: it controls the meta title and description. The fields below are used for the hero and schema.', 'aec7d' ) . '</em></p>';
	}
	echo '<table class="form-table" role="presentation">';
	foreach ( aec7d_meta_fields() as $key => $f ) {
		$val = get_post_meta( $post->ID, '_aec7d_' . $key, true );
		echo '<tr><th><label for="aec7d_' . esc_attr( $key ) . '">' . esc_html( $f[0] ) . '</label></th><td>';
		if ( 'textarea' === $f[1] ) {
			echo '<textarea class="large-text" rows="3" id="aec7d_' . esc_attr( $key ) . '" name="aec7d[' . esc_attr( $key ) . ']">' . esc_textarea( $val ) . '</textarea>';
		} else {
			echo '<input class="large-text" type="' . esc_attr( 'url' === $f[1] ? 'url' : 'text' ) . '" id="aec7d_' . esc_attr( $key ) . '" name="aec7d[' . esc_attr( $key ) . ']" value="' . esc_attr( $val ) . '">';
		}
		if ( 'seo_title' === $key || 'seo_desc' === $key ) {
			echo ' <span class="aec7d-count" data-for="aec7d_' . esc_attr( $key ) . '" data-max="' . ( 'seo_title' === $key ? 60 : 160 ) . '"></span>';
		}
		if ( $f[2] ) {
			echo '<p class="description">' . esc_html( $f[2] ) . '</p>';
		}
		echo '</td></tr>';
	}
	$faq = json_decode( (string) get_post_meta( $post->ID, '_aec7d_faq', true ), true );
	$txt = '';
	if ( $faq ) {
		foreach ( $faq as $q ) {
			$txt .= 'Q: ' . $q['q'] . "\nA: " . $q['a'] . "\n\n";
		}
	}
	echo '<tr><th><label for="aec7d_faq">' . esc_html__( 'FAQ schema', 'aec7d' ) . '</label></th><td><textarea class="large-text code" rows="6" id="aec7d_faq" name="aec7d[faq]">' . esc_textarea( trim( $txt ) ) . '</textarea><p class="description">' . esc_html__( 'One question per block: a line starting "Q:" then a line starting "A:". Must match the FAQs shown on the page.', 'aec7d' ) . '</p></td></tr>';
	echo '</table>';
	?>
	<script>
	document.querySelectorAll('.aec7d-count').forEach(function(c){var f=document.getElementById(c.dataset.for);function u(){var n=f.value.length;c.textContent=n+' / '+c.dataset.max;c.style.color=n>c.dataset.max?'#b32d2e':'#50575e'}f.addEventListener('input',u);u()});
	</script>
	<?php
}

function aec7d_save_meta( $post_id ) {
	if ( ! isset( $_POST['aec7d_meta_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['aec7d_meta_nonce'] ) ), 'aec7d_meta' ) ) {
		return;
	}
	if ( ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) || ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	$in = isset( $_POST['aec7d'] ) && is_array( $_POST['aec7d'] ) ? wp_unslash( $_POST['aec7d'] ) : array(); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized
	foreach ( aec7d_meta_fields() as $key => $f ) {
		if ( ! isset( $in[ $key ] ) ) {
			continue;
		}
		$v = 'h1' === $key ? aec7d_inline_kses( $in[ $key ] ) : ( 'url' === $f[1] ? esc_url_raw( $in[ $key ] ) : ( 'textarea' === $f[1] ? sanitize_textarea_field( $in[ $key ] ) : sanitize_text_field( $in[ $key ] ) ) );
		update_post_meta( $post_id, '_aec7d_' . $key, $v );
	}
	if ( isset( $in['faq'] ) ) {
		$faq = array();
		if ( preg_match_all( '/Q:\s*(.+?)\s*\nA:\s*(.+?)(?=\n\s*\nQ:|\nQ:|\z)/s', str_replace( "\r", '', $in['faq'] ), $m, PREG_SET_ORDER ) ) {
			foreach ( $m as $row ) {
				$faq[] = array( 'q' => sanitize_text_field( $row[1] ), 'a' => sanitize_textarea_field( trim( $row[2] ) ) );
			}
		}
		update_post_meta( $post_id, '_aec7d_faq', wp_slash( wp_json_encode( $faq, JSON_UNESCAPED_UNICODE ) ) );
	}
}
add_action( 'save_post', 'aec7d_save_meta' );
