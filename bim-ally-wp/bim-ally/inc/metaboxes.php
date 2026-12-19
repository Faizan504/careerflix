<?php
/**
 * Editor meta boxes: "SEO & GEO" (meta title, description, OG image, noindex, image alt fallback)
 * on all public types, plus Job and Project details.
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

function bimally_meta_fields() {
	return array(
		'seo'     => array(
			'types'  => array( 'page', 'post', 'bim_service', 'bim_project', 'bim_job' ),
			'title'  => __( 'SEO & GEO (BIM Ally)', 'bim-ally' ),
			'fields' => array(
				'_bimally_title'     => array( 'Meta title', 'text', 'Ideal 50–60 characters. Leave blank to auto-generate.' ),
				'_bimally_desc'      => array( 'Meta description', 'textarea', 'Ideal 140–158 characters, mention the service and the UAE location.' ),
				'_bimally_og'        => array( 'Social share image URL', 'url', 'Defaults to the featured image.' ),
				'_bimally_image_url' => array( 'Card image URL (if no featured image)', 'url', '' ),
				'_bimally_image_alt' => array( 'Card image alt text', 'text', 'Describe the image for screen readers and image search.' ),
				'_bimally_noindex'   => array( 'Hide from search engines (noindex)', 'checkbox', '' ),
			),
		),
		'job'     => array(
			'types'  => array( 'bim_job' ),
			'title'  => __( 'Job details', 'bim-ally' ),
			'fields' => array(
				'_job_location'      => array( 'Location', 'text', 'e.g. Dubai' ),
				'_job_arrangement'   => array( 'Arrangement', 'text', 'Onsite / Remote / Hybrid' ),
				'_job_type'          => array( 'Employment type', 'select', '', array( 'FULL_TIME' => 'Full time', 'CONTRACTOR' => 'Contract', 'PART_TIME' => 'Part time', 'TEMPORARY' => 'Temporary' ) ),
				'_job_experience'    => array( 'Experience', 'text', 'e.g. 5+ years' ),
				'_job_software'      => array( 'Software / skills', 'text', 'e.g. Revit, Navisworks, Dynamo' ),
				'_job_valid_through' => array( 'Apply by', 'date', 'Used for Google Jobs (validThrough).' ),
			),
		),
		'project' => array(
			'types'  => array( 'bim_project' ),
			'title'  => __( 'Project details', 'bim-ally' ),
			'fields' => array(
				'_project_location' => array( 'Location', 'text', '' ),
				'_project_service'  => array( 'Service provided', 'text', '' ),
				'_project_meta'     => array( 'Key facts (one per line)', 'textarea', 'e.g. LOD 400' ),
				'_bimally_sample'   => array( 'Mark as sample project', 'checkbox', '' ),
			),
		),
	);
}

add_action( 'add_meta_boxes', function () {
	foreach ( bimally_meta_fields() as $id => $box ) {
		foreach ( $box['types'] as $type ) {
			add_meta_box( 'bimally_' . $id, $box['title'], 'bimally_render_box', $type, 'seo' === $id ? 'normal' : 'side', 'default', array( 'box' => $id ) );
		}
	}
} );

function bimally_render_box( $post, $args ) {
	$box = bimally_meta_fields()[ $args['args']['box'] ];
	wp_nonce_field( 'bimally_meta', 'bimally_meta_nonce' );
	echo '<div class="bimally-meta">';
	foreach ( $box['fields'] as $key => $f ) {
		$val = get_post_meta( $post->ID, $key, true );
		echo '<p><label for="' . esc_attr( $key ) . '"><strong>' . esc_html( $f[0] ) . '</strong></label><br>';
		switch ( $f[1] ) {
			case 'textarea':
				echo '<textarea class="widefat" rows="3" id="' . esc_attr( $key ) . '" name="' . esc_attr( $key ) . '" data-count>' . esc_textarea( $val ) . '</textarea>';
				break;
			case 'checkbox':
				echo '<input type="checkbox" id="' . esc_attr( $key ) . '" name="' . esc_attr( $key ) . '" value="1" ' . checked( $val, '1', false ) . '>';
				break;
			case 'select':
				echo '<select class="widefat" id="' . esc_attr( $key ) . '" name="' . esc_attr( $key ) . '">';
				foreach ( $f[3] as $k => $l ) {
					echo '<option value="' . esc_attr( $k ) . '" ' . selected( $val, $k, false ) . '>' . esc_html( $l ) . '</option>';
				}
				echo '</select>';
				break;
			default:
				echo '<input class="widefat" type="' . esc_attr( $f[1] ) . '" id="' . esc_attr( $key ) . '" name="' . esc_attr( $key ) . '" value="' . esc_attr( $val ) . '"' . ( 'text' === $f[1] ? ' data-count' : '' ) . '>';
		}
		if ( $f[2] ) {
			echo '<br><span class="description">' . esc_html( $f[2] ) . '</span>';
		}
		echo '</p>';
	}
	echo '</div>';
	if ( 'seo' === $args['args']['box'] ) {
		echo '<script>document.querySelectorAll(".bimally-meta [data-count]").forEach(function(el){var s=document.createElement("span");s.style.cssText="float:right;color:#787c82";el.parentNode.querySelector("label").after(s);var f=function(){s.textContent=el.value.length+" chars"};el.addEventListener("input",f);f();});</script>';
	}
}

add_action( 'save_post', function ( $post_id ) {
	if ( ! isset( $_POST['bimally_meta_nonce'] ) || ! wp_verify_nonce( sanitize_key( $_POST['bimally_meta_nonce'] ), 'bimally_meta' ) ) {
		return;
	}
	if ( ( defined( 'DOING_AUTOSAVE' ) && DOING_AUTOSAVE ) || ! current_user_can( 'edit_post', $post_id ) ) {
		return;
	}
	$type = get_post_type( $post_id );
	foreach ( bimally_meta_fields() as $box ) {
		if ( ! in_array( $type, $box['types'], true ) ) {
			continue;
		}
		foreach ( $box['fields'] as $key => $f ) {
			$raw = isset( $_POST[ $key ] ) ? wp_unslash( $_POST[ $key ] ) : ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
			switch ( $f[1] ) {
				case 'url':
					$val = esc_url_raw( $raw );
					break;
				case 'textarea':
					$val = sanitize_textarea_field( $raw );
					break;
				case 'checkbox':
					$val = $raw ? '1' : '';
					break;
				default:
					$val = sanitize_text_field( $raw );
			}
			if ( '' === $val ) {
				delete_post_meta( $post_id, $key );
			} else {
				update_post_meta( $post_id, $key, $val );
			}
		}
	}
} );

/* Admin list column showing SEO status at a glance. */
foreach ( array( 'page', 'post', 'bim_service', 'bim_project', 'bim_job' ) as $bimally_t ) {
	add_filter( "manage_{$bimally_t}_posts_columns", function ( $c ) {
		$c['bimally_seo'] = 'SEO';
		return $c;
	} );
	add_action( "manage_{$bimally_t}_posts_custom_column", function ( $col, $id ) {
		if ( 'bimally_seo' !== $col ) {
			return;
		}
		$t = get_post_meta( $id, '_bimally_title', true );
		$d = get_post_meta( $id, '_bimally_desc', true );
		echo ( $t ? '✔' : '–' ) . ' title<br>' . ( $d ? '✔' : '–' ) . ' description';
		if ( get_post_meta( $id, '_bimally_noindex', true ) ) {
			echo '<br><em>noindex</em>';
		}
	}, 10, 2 );
}
