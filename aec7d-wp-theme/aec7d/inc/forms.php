<?php
/**
 * Enquiry forms: proposal, staffing (Hire BIM Engineers) and careers (CV).
 *
 * Every submission is checked (nonce, honeypot, rate limit), stored as a private
 * "Enquiry" in the dashboard and emailed to the address set in
 * Appearance > Customize > AEC7D Contact & Forms. Uploaded files are kept in a
 * protected folder, not in the public media library.
 *
 * @package AEC7D
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Turn the theme's form markup into real WordPress forms.
 */
function aec7d_prepare_forms( $html ) {
	if ( false === strpos( $html, 'class="fp' ) ) {
		return $html;
	}
	return preg_replace_callback(
		'/<form\b([^>]*)>/i',
		function ( $m ) {
			$attrs = $m[1];
			if ( false === strpos( $attrs, 'class="fp' ) || false !== strpos( $attrs, 'admin-post.php' ) ) {
				return $m[0];
			}
			$type = 'proposal';
			if ( preg_match( '/data-form="([a-z]+)"/', $attrs, $t ) ) {
				$type = $t[1];
			} elseif ( false !== strpos( $attrs, 'id="fh"' ) ) {
				$type = 'staffing';
			}
			$attrs  = preg_replace( '/\s*onsubmit="[^"]*"/', '', $attrs );
			$attrs  = preg_replace( '/\s*data-form="[^"]*"/', '', $attrs );
			$open   = '<form' . $attrs . ' data-form="' . esc_attr( $type ) . '" method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '" enctype="multipart/form-data">';
			$hidden = '<input type="hidden" name="action" value="aec7d_form">'
				. '<input type="hidden" name="aec7d_type" value="' . esc_attr( $type ) . '">'
				. wp_nonce_field( 'aec7d_form', 'aec7d_nonce', false, false )
				. '<div style="position:absolute;left:-9999px" aria-hidden="true"><label>Leave empty<input type="text" name="aec7d_hp" tabindex="-1" autocomplete="off"></label></div>';
			return $open . $hidden;
		},
		$html
	);
}

/**
 * Protected upload folder.
 */
function aec7d_private_upload_dir( $dirs ) {
	$dirs['subdir'] = '/aec7d-private';
	$dirs['path']   = $dirs['basedir'] . '/aec7d-private';
	$dirs['url']    = $dirs['baseurl'] . '/aec7d-private';
	return $dirs;
}

function aec7d_protect_private_dir() {
	$up  = wp_upload_dir();
	$dir = $up['basedir'] . '/aec7d-private';
	if ( ! file_exists( $dir ) ) {
		wp_mkdir_p( $dir );
	}
	if ( ! file_exists( $dir . '/.htaccess' ) ) {
		file_put_contents( $dir . '/.htaccess', "Require all denied\nDeny from all\n" ); // phpcs:ignore
	}
	if ( ! file_exists( $dir . '/index.php' ) ) {
		file_put_contents( $dir . '/index.php', "<?php // Silence is golden.\n" ); // phpcs:ignore
	}
}

/**
 * Handle a submission.
 */
function aec7d_handle_form() {
	$ref = isset( $_POST['_wp_http_referer'] ) ? esc_url_raw( wp_unslash( $_POST['_wp_http_referer'] ) ) : '';
	$ref = wp_validate_redirect( $ref ? home_url( $ref ) : wp_get_referer(), home_url( '/' ) );
	$ref = remove_query_arg( array( 'aec_sent', 'aec_error' ), $ref );
	$fail = function ( $code ) use ( $ref ) {
		wp_safe_redirect( add_query_arg( 'aec_error', $code, $ref ) . '#main' );
		exit;
	};

	if ( ! isset( $_POST['aec7d_nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['aec7d_nonce'] ) ), 'aec7d_form' ) ) {
		$fail( 'expired' );
	}
	if ( ! empty( $_POST['aec7d_hp'] ) ) { // Bot filled the hidden field: pretend success.
		wp_safe_redirect( add_query_arg( 'aec_sent', 'ok', $ref ) . '#main' );
		exit;
	}
	$ip   = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	$rate = 'aec7d_rate_' . md5( $ip );
	$hits = (int) get_transient( $rate );
	if ( $hits >= 5 ) {
		$fail( 'rate' );
	}
	set_transient( $rate, $hits + 1, 10 * MINUTE_IN_SECONDS );

	$types = array( 'proposal' => 'BIM Proposal Request', 'staffing' => 'BIM Resource Request', 'careers' => 'CV Submission' );
	$type  = isset( $_POST['aec7d_type'] ) ? sanitize_key( wp_unslash( $_POST['aec7d_type'] ) ) : 'proposal';
	$label = $types[ $type ] ?? $types['proposal'];

	$skip   = array( 'action', 'aec7d_type', 'aec7d_nonce', '_wp_http_referer', 'aec7d_hp' );
	$fields = array();
	foreach ( $_POST as $k => $v ) { // phpcs:ignore WordPress.Security.NonceVerification.Missing -- verified above.
		$k = sanitize_key( $k );
		if ( in_array( $k, $skip, true ) || is_array( $v ) || count( $fields ) >= 40 ) {
			continue;
		}
		$v = sanitize_textarea_field( wp_unslash( $v ) );
		if ( '' !== $v ) {
			$fields[ $k ] = mb_substr( $v, 0, 5000 );
		}
	}
	$email = $fields['email'] ?? '';
	if ( ! is_email( $email ) ) {
		$fail( 'email' );
	}

	// Files.
	$files = array();
	if ( ! empty( $_FILES ) ) {
		require_once ABSPATH . 'wp-admin/includes/file.php';
		aec7d_protect_private_dir();
		$mimes = array(
			'pdf'  => 'application/pdf',
			'doc'  => 'application/msword',
			'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
			'xls|xlsx' => 'application/vnd.ms-excel',
			'jpg|jpeg' => 'image/jpeg',
			'png'  => 'image/png',
			'zip'  => 'application/zip',
			'dwg'  => 'application/acad',
			'rvt'  => 'application/octet-stream',
		);
		add_filter( 'upload_dir', 'aec7d_private_upload_dir' );
		foreach ( $_FILES as $key => $file ) { // phpcs:ignore WordPress.Security.ValidatedSanitizedInput
			if ( empty( $file['name'] ) || ! empty( $file['error'] ) || is_array( $file['name'] ) ) {
				continue;
			}
			if ( $file['size'] > 20 * MB_IN_BYTES ) {
				remove_filter( 'upload_dir', 'aec7d_private_upload_dir' );
				$fail( 'size' );
			}
			$file['name'] = wp_generate_password( 8, false ) . '-' . sanitize_file_name( $file['name'] );
			$res = wp_handle_upload( $file, array( 'test_form' => false, 'mimes' => $mimes ) );
			if ( isset( $res['file'] ) ) {
				$files[ sanitize_key( $key ) ] = $res['file'];
			} else {
				remove_filter( 'upload_dir', 'aec7d_private_upload_dir' );
				$fail( 'file' );
			}
		}
		remove_filter( 'upload_dir', 'aec7d_private_upload_dir' );
	}

	// Message body.
	$lines = array();
	foreach ( $fields as $k => $v ) {
		$lines[] = ucwords( str_replace( '_', ' ', $k ) ) . ': ' . $v;
	}
	foreach ( $files as $k => $path ) {
		$lines[] = 'Attachment (' . $k . '): ' . basename( $path );
	}
	$lines[] = '';
	$lines[] = 'Page: ' . $ref;
	$body    = implode( "\n", $lines );
	$who     = trim( ( $fields['company'] ?? '' ) . ' – ' . ( $fields['name'] ?? $fields['contact_name'] ?? $email ), ' –' );

	// Store first, so nothing is lost if email fails.
	$enquiry = wp_insert_post(
		array(
			'post_type'    => 'aec_enquiry',
			'post_status'  => 'private',
			'post_title'   => '[' . $label . '] ' . $who,
			'post_content' => esc_html( $body ),
		)
	);
	if ( $enquiry && $files ) {
		update_post_meta( $enquiry, '_aec7d_files', $files );
	}

	$to = get_theme_mod( 'aec7d_form_email', get_option( 'admin_email' ) );
	if ( 'careers' === $type ) {
		$to = get_theme_mod( 'aec7d_jobs_email', $to );
	}
	$headers = array( 'Reply-To: ' . ( $fields['name'] ?? $fields['contact_name'] ?? '' ) . ' <' . $email . '>' );
	$sent    = wp_mail( $to, 'AEC7D website: ' . $label . ' from ' . $who, $body, $headers, array_values( $files ) );
	if ( $enquiry ) {
		update_post_meta( $enquiry, '_aec7d_mailed', $sent ? 'yes' : 'no' );
	}
	wp_safe_redirect( add_query_arg( 'aec_sent', $type, $ref ) . '#main' );
	exit;
}
add_action( 'admin_post_nopriv_aec7d_form', 'aec7d_handle_form' );
add_action( 'admin_post_aec7d_form', 'aec7d_handle_form' );

/**
 * Show attachments on the Enquiry edit screen (downloaded through an admin-only link).
 */
function aec7d_enquiry_files_box() {
	add_meta_box(
		'aec7d_files',
		__( 'Attachments', 'aec7d' ),
		function ( $post ) {
			$files = get_post_meta( $post->ID, '_aec7d_files', true );
			$sent  = get_post_meta( $post->ID, '_aec7d_mailed', true );
			echo '<p>' . esc_html( 'yes' === $sent ? __( 'Email sent.', 'aec7d' ) : __( 'Email could not be sent: check your mail settings.', 'aec7d' ) ) . '</p>';
			if ( ! $files ) {
				echo '<p>' . esc_html__( 'No attachments.', 'aec7d' ) . '</p>';
				return;
			}
			foreach ( $files as $k => $path ) {
				$url = wp_nonce_url( admin_url( 'admin-post.php?action=aec7d_file&id=' . $post->ID . '&k=' . rawurlencode( $k ) ), 'aec7d_file' );
				echo '<p><a class="button" href="' . esc_url( $url ) . '">' . esc_html( basename( $path ) ) . '</a></p>';
			}
		},
		'aec_enquiry',
		'side'
	);
}
add_action( 'add_meta_boxes', 'aec7d_enquiry_files_box' );

function aec7d_download_file() {
	check_admin_referer( 'aec7d_file' );
	if ( ! current_user_can( 'edit_posts' ) ) {
		wp_die( esc_html__( 'Not allowed.', 'aec7d' ) );
	}
	$id    = isset( $_GET['id'] ) ? absint( $_GET['id'] ) : 0;
	$k     = isset( $_GET['k'] ) ? sanitize_key( wp_unslash( $_GET['k'] ) ) : '';
	$files = get_post_meta( $id, '_aec7d_files', true );
	if ( empty( $files[ $k ] ) || ! file_exists( $files[ $k ] ) ) {
		wp_die( esc_html__( 'File not found.', 'aec7d' ) );
	}
	nocache_headers();
	header( 'Content-Type: application/octet-stream' );
	header( 'Content-Disposition: attachment; filename="' . basename( $files[ $k ] ) . '"' );
	readfile( $files[ $k ] ); // phpcs:ignore
	exit;
}
add_action( 'admin_post_aec7d_file', 'aec7d_download_file' );
