<?php
/**
 * JSON-LD structured data: Organization / ProfessionalService (with geo), WebSite + SearchAction,
 * BreadcrumbList, Service, JobPosting, Article, CreativeWork (projects) and FAQPage
 * (built automatically from <details class="q"> FAQ blocks in content).
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

function bimally_org_schema() {
	$home = home_url( '/' );
	$same = array_values( array_filter( array( bimally_opt( 'linkedin' ), bimally_opt( 'instagram' ) ) ) );
	$areas = array_map( 'trim', explode( ',', bimally_opt( 'areas' ) ) );
	return array(
		'@type'       => array( 'ProfessionalService', 'Organization' ),
		'@id'         => $home . '#organization',
		'name'        => bimally_opt( 'company_name' ),
		'alternateName' => 'BIM Ally Technical Services',
		'slogan'      => bimally_opt( 'tagline' ),
		'description' => get_bloginfo( 'description' ),
		'url'         => $home,
		'logo'        => BIMALLY_URI . '/assets/logo.png',
		'image'       => bimally_opt( 'default_og' ),
		'email'       => bimally_opt( 'email' ),
		'telephone'   => bimally_opt( 'phone' ),
		'priceRange'  => '$$',
		'address'     => array(
			'@type'           => 'PostalAddress',
			'streetAddress'   => bimally_opt( 'street' ),
			'addressLocality' => bimally_opt( 'locality' ),
			'addressRegion'   => bimally_opt( 'region' ),
			'postalCode'      => bimally_opt( 'postal' ),
			'addressCountry'  => bimally_opt( 'country' ),
		),
		'geo'         => array(
			'@type'     => 'GeoCoordinates',
			'latitude'  => (float) bimally_opt( 'lat' ),
			'longitude' => (float) bimally_opt( 'lng' ),
		),
		'hasMap'      => 'https://www.google.com/maps?q=' . rawurlencode( bimally_opt( 'lat' ) . ',' . bimally_opt( 'lng' ) ),
		'openingHours' => bimally_opt( 'hours' ),
		'areaServed'  => array_map( function ( $a ) {
			return array( '@type' => 'Place', 'name' => $a );
		}, array_filter( $areas ) ),
		'knowsAbout'  => array( 'Building Information Modelling', 'BIM staffing', 'BIM coordination', 'Clash detection', 'Revit', 'Navisworks', 'MEP BIM', 'Scan to BIM', 'ISO 19650', 'Shop drawings', 'Digital twins' ),
		'sameAs'      => $same,
	);
}

function bimally_breadcrumb_schema() {
	if ( is_front_page() || ! function_exists( 'bimally_breadcrumbs' ) ) {
		return null;
	}
	$items = bimally_breadcrumbs();
	if ( count( $items ) < 2 ) {
		return null;
	}
	$list = array();
	foreach ( array_values( $items ) as $i => $it ) {
		$list[] = array(
			'@type'    => 'ListItem',
			'position' => $i + 1,
			'name'     => wp_strip_all_tags( $it[0] ),
			'item'     => $it[1] ? $it[1] : ( is_singular() ? get_permalink() : home_url( add_query_arg( array() ) ) ),
		);
	}
	return array( '@type' => 'BreadcrumbList', '@id' => ( is_singular() ? get_permalink() : home_url( add_query_arg( array() ) ) ) . '#breadcrumb', 'itemListElement' => $list );
}

/** Parse <details class="q"><summary>Q</summary>A</details> into FAQPage entities. */
function bimally_faq_schema( $content ) {
	if ( false === strpos( $content, 'class="q' ) ) {
		return null;
	}
	preg_match_all( '#<details[^>]*class="q[^"]*"[^>]*>\s*<summary[^>]*>(.*?)</summary>(.*?)</details>#si', $content, $m, PREG_SET_ORDER );
	$qs = array();
	foreach ( $m as $row ) {
		$q = trim( preg_replace( '/\s+/', ' ', wp_strip_all_tags( $row[1] ) ) );
		$a = trim( preg_replace( '/\s+/', ' ', wp_strip_all_tags( $row[2] ) ) );
		if ( $q && $a ) {
			$qs[] = array( '@type' => 'Question', 'name' => $q, 'acceptedAnswer' => array( '@type' => 'Answer', 'text' => $a ) );
		}
	}
	return $qs ? array( '@type' => 'FAQPage', '@id' => get_permalink() . '#faq', 'mainEntity' => $qs ) : null;
}

function bimally_build_graph() {
	$home  = home_url( '/' );
	$org   = array( '@id' => $home . '#organization' );
	$graph = array();
	$plugin = bimally_seo_plugin_active();

	if ( ! $plugin ) {
		$graph[] = bimally_org_schema();
		$graph[] = array(
			'@type'           => 'WebSite',
			'@id'             => $home . '#website',
			'url'             => $home,
			'name'            => get_bloginfo( 'name' ),
			'inLanguage'      => get_bloginfo( 'language' ),
			'publisher'       => $org,
			'potentialAction' => array(
				'@type'       => 'SearchAction',
				'target'      => array( '@type' => 'EntryPoint', 'urlTemplate' => $home . '?s={search_term_string}' ),
				'query-input' => 'required name=search_term_string',
			),
		);
		$bc = bimally_breadcrumb_schema();
		if ( $bc ) {
			$graph[] = $bc;
		}
	} elseif ( is_front_page() ) {
		$graph[] = bimally_org_schema(); // LocalBusiness geo data plugins often omit.
	}

	if ( is_singular() ) {
		$post = get_queried_object();
		$url  = get_permalink( $post );
		$desc = bimally_meta_description();
		$img  = bimally_meta_image();

		if ( ! $plugin ) {
			$graph[] = array(
				'@type'       => 'WebPage',
				'@id'         => $url . '#webpage',
				'url'         => $url,
				'name'        => bimally_meta_title(),
				'description' => $desc,
				'isPartOf'    => array( '@id' => $home . '#website' ),
				'about'       => $org,
				'inLanguage'  => get_bloginfo( 'language' ),
				'datePublished' => get_the_date( 'c', $post ),
				'dateModified'  => get_the_modified_date( 'c', $post ),
				'primaryImageOfPage' => $img ? array( '@type' => 'ImageObject', 'url' => $img ) : null,
				'speakable'   => array( '@type' => 'SpeakableSpecification', 'cssSelector' => array( 'h1', '.lead' ) ),
			);
		}

		switch ( $post->post_type ) {
			case 'bim_service':
				$graph[] = array(
					'@type'       => 'Service',
					'@id'         => $url . '#service',
					'name'        => get_the_title( $post ),
					'serviceType' => get_the_title( $post ),
					'description' => $desc,
					'url'         => $url,
					'image'       => $img,
					'provider'    => $org,
					'areaServed'  => array( array( '@type' => 'Country', 'name' => 'United Arab Emirates' ), array( '@type' => 'Place', 'name' => 'GCC' ) ),
				);
				break;

			case 'bim_job':
				$valid = get_post_meta( $post->ID, '_job_valid_through', true );
				$loc   = get_post_meta( $post->ID, '_job_location', true ) ?: 'Dubai';
				$arr   = get_post_meta( $post->ID, '_job_arrangement', true );
				$job   = array(
					'@type'          => 'JobPosting',
					'title'          => get_the_title( $post ),
					'description'    => wpautop( wp_kses_post( $post->post_content ) ),
					'datePosted'     => get_the_date( 'c', $post ),
					'validThrough'   => $valid ? gmdate( 'c', strtotime( $valid ) ) : gmdate( 'c', strtotime( '+60 days', get_post_time( 'U', true, $post ) ) ),
					'employmentType' => get_post_meta( $post->ID, '_job_type', true ) ?: 'FULL_TIME',
					'hiringOrganization' => array( '@type' => 'Organization', 'name' => bimally_opt( 'company_name' ), 'sameAs' => $home, 'logo' => BIMALLY_URI . '/assets/logo.png' ),
					'jobLocation'    => array(
						'@type'   => 'Place',
						'address' => array( '@type' => 'PostalAddress', 'addressLocality' => $loc, 'addressRegion' => $loc, 'addressCountry' => 'AE' ),
					),
					'industry'       => 'Construction / Building Information Modelling',
					'skills'         => get_post_meta( $post->ID, '_job_software', true ),
					'experienceRequirements' => get_post_meta( $post->ID, '_job_experience', true ),
					'directApply'    => true,
				);
				if ( $arr && false !== stripos( $arr, 'remote' ) ) {
					$job['jobLocationType']           = 'TELECOMMUTE';
					$job['applicantLocationRequirements'] = array( '@type' => 'Country', 'name' => 'United Arab Emirates' );
				}
				$graph[] = $job;
				break;

			case 'bim_project':
				$graph[] = array(
					'@type'       => 'CreativeWork',
					'name'        => get_the_title( $post ),
					'description' => $desc,
					'image'       => $img,
					'creator'     => $org,
					'locationCreated' => array( '@type' => 'Place', 'name' => get_post_meta( $post->ID, '_project_location', true ) ),
				);
				break;

			case 'post':
				if ( ! $plugin ) {
					$graph[] = array(
						'@type'         => 'BlogPosting',
						'@id'           => $url . '#article',
						'headline'      => get_the_title( $post ),
						'description'   => $desc,
						'image'         => $img,
						'datePublished' => get_the_date( 'c', $post ),
						'dateModified'  => get_the_modified_date( 'c', $post ),
						'author'        => array( '@type' => 'Organization', 'name' => bimally_opt( 'company_name' ), 'url' => $home ),
						'publisher'     => $org,
						'mainEntityOfPage' => array( '@id' => $url . '#webpage' ),
						'articleSection'   => wp_list_pluck( get_the_category( $post->ID ), 'name' ),
						'wordCount'     => str_word_count( wp_strip_all_tags( $post->post_content ) ),
					);
				}
				break;
		}

		$faq = bimally_faq_schema( $post->post_content );
		if ( $faq ) {
			$graph[] = $faq;
		}
	}

	return array_values( array_filter( $graph ) );
}

add_action( 'wp_head', function () {
	$graph = bimally_build_graph();
	if ( ! $graph ) {
		return;
	}
	$data = array( '@context' => 'https://schema.org', '@graph' => $graph );
	$data = apply_filters( 'bimally_schema', $data );
	echo "<script type=\"application/ld+json\">" . wp_json_encode( $data, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE ) . "</script>\n";
}, 20 );
