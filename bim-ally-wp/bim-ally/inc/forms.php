<?php
/**
 * Enquiry forms: staffing, dedicated team, project proposal, contact and CV.
 * Submissions are saved as private "Enquiries" (admin menu) and emailed to the site admin
 * (or the address in Settings → General). Includes nonce, honeypot, rate limit and safe uploads.
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

/** CV form used on job pages. */
function bimally_cv_form( $job = '' ) {
	$disc = array( 'Architectural', 'Structural', 'MEP', 'Infrastructure', 'Coordination', 'BIM Management' );
	$sw   = array( 'Revit', 'Navisworks', 'AutoCAD', 'Tekla', 'Civil 3D', 'ACC / BIM 360', 'Dynamo', 'ReCap' );
	ob_start();
	?>
	<div class="form rv" id="cv"><form data-form="cv">
		<h3><?php esc_html_e( 'Your details', 'bim-ally' ); ?></h3><p><?php esc_html_e( 'Takes two minutes.', 'bim-ally' ); ?></p>
		<input type="hidden" name="position" value="<?php echo esc_attr( $job ); ?>">
		<div class="fgrid">
			<div><label for="cv-name"><?php esc_html_e( 'Full name', 'bim-ally' ); ?></label><input id="cv-name" name="name" required autocomplete="name"></div>
			<div><label for="cv-email"><?php esc_html_e( 'Email', 'bim-ally' ); ?></label><input id="cv-email" type="email" name="email" required autocomplete="email"></div>
			<div><label for="cv-phone"><?php esc_html_e( 'Phone', 'bim-ally' ); ?></label><input id="cv-phone" type="tel" name="phone" autocomplete="tel"></div>
			<div><label for="cv-loc"><?php esc_html_e( 'Current location', 'bim-ally' ); ?></label><input id="cv-loc" name="location" placeholder="City, country"></div>
			<div><label for="cv-disc"><?php esc_html_e( 'Discipline', 'bim-ally' ); ?></label><select id="cv-disc" name="discipline"><?php foreach ( $disc as $d ) { echo '<option>' . esc_html( $d ) . '</option>'; } ?></select></div>
			<div><label for="cv-exp"><?php esc_html_e( 'Years of experience', 'bim-ally' ); ?></label><select id="cv-exp" name="experience"><option>0–2</option><option>3–5</option><option>6–9</option><option>10+</option></select></div>
			<div class="full"><span class="label"><?php esc_html_e( 'Software', 'bim-ally' ); ?></span><div class="checkset"><?php foreach ( $sw as $s ) { echo '<label><input type="checkbox" name="software[]" value="' . esc_attr( $s ) . '">' . esc_html( $s ) . '</label>'; } ?></div></div>
			<div class="full"><label for="cv-file"><?php esc_html_e( 'CV (PDF or Word, max 10 MB)', 'bim-ally' ); ?></label><input id="cv-file" type="file" name="files[]" accept=".pdf,.doc,.docx" data-max-mb="10" required></div>
			<div class="full"><label for="cv-url"><?php esc_html_e( 'Portfolio link (optional)', 'bim-ally' ); ?></label><input id="cv-url" type="url" name="portfolio" placeholder="https://"></div>
		</div>
		<label class="consent"><input type="checkbox" required> <?php esc_html_e( 'I agree BIM Ally may store my details for recruitment and share an anonymized profile with clients only with my agreement.', 'bim-ally' ); ?></label>
		<input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">
		<button class="btn btn-primary" type="submit"><?php esc_html_e( 'Submit application', 'bim-ally' ); ?> <?php echo bimally_i( 'upload' ); // phpcs:ignore ?></button>
	</form><div class="ok" role="status"><?php echo bimally_i( 'check-circle-2' ); // phpcs:ignore ?><h3><?php esc_html_e( 'Thanks, application received.', 'bim-ally' ); ?></h3><p style="color:#aab7c0;margin-top:.5rem"><?php esc_html_e( 'We review every CV and reply if there is a match.', 'bim-ally' ); ?></p></div></div>
	<?php
	return ob_get_clean();
}

add_action( 'wp_ajax_bimally_enquiry', 'bimally_handle_enquiry' );
add_action( 'wp_ajax_nopriv_bimally_enquiry', 'bimally_handle_enquiry' );

function bimally_handle_enquiry() {
	if ( ! check_ajax_referer( 'bimally_form', 'nonce', false ) ) {
		wp_send_json_error( array( 'message' => __( 'Your session expired. Please reload the page and try again.', 'bim-ally' ) ), 403 );
	}
	if ( ! empty( $_POST['website'] ) ) { // honeypot
		wp_send_json_success();
	}
	$ip  = isset( $_SERVER['REMOTE_ADDR'] ) ? sanitize_text_field( wp_unslash( $_SERVER['REMOTE_ADDR'] ) ) : '';
	$key = 'bimally_rl_' . md5( $ip );
	$n   = (int) get_transient( $key );
	if ( $n >= 8 ) {
		wp_send_json_error( array( 'message' => __( 'Too many submissions. Please try again later or WhatsApp us.', 'bim-ally' ) ), 429 );
	}
	set_transient( $key, $n + 1, HOUR_IN_SECONDS );

	$types = array( 'staffing' => 'BIM resource request', 'team' => 'Dedicated team request', 'project' => 'Project proposal request', 'contact' => 'General enquiry', 'cv' => 'Job application' );
	$form  = isset( $_POST['form'] ) ? sanitize_key( wp_unslash( $_POST['form'] ) ) : 'contact';
	$type  = $types[ $form ] ?? 'Enquiry';
	$skip  = array( 'action', 'nonce', 'form', 'website', 'page' );
	$lines = array();
	$email = '';
	$who   = '';
	foreach ( $_POST as $k => $v ) { // phpcs:ignore WordPress.Security.NonceVerification -- verified above.
		if ( in_array( $k, $skip, true ) ) {
			continue;
		}
		$val = is_array( $v ) ? implode( ', ', array_map( 'sanitize_text_field', wp_unslash( $v ) ) ) : sanitize_textarea_field( wp_unslash( $v ) );
		if ( '' === $val ) {
			continue;
		}
		$label   = ucwords( str_replace( array( '_', '-' ), ' ', sanitize_key( $k ) ) );
		$lines[] = $label . ': ' . $val;
		if ( ! $email && is_email( $val ) ) {
			$email = $val;
		}
		if ( ! $who && in_array( $k, array( 'company', 'name', 'contact' ), true ) ) {
			$who = $val;
		}
	}
	if ( ! $email ) {
		wp_send_json_error( array( 'message' => __( 'Please enter a valid email address.', 'bim-ally' ) ), 400 );
	}

	/* Files: restricted types and sizes, stored in uploads/bimally-enquiries (index-protected). */
	$attach = array();
	if ( ! empty( $_FILES['files'] ) && is_array( $_FILES['files']['name'] ) ) {
		require_once ABSPATH . 'wp-admin/includes/file.php';
		$allowed = array(
			'pdf' => 'application/pdf', 'doc' => 'application/msword', 'docx' => 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
			'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 'zip' => 'application/zip', 'jpg|jpeg' => 'image/jpeg', 'png' => 'image/png',
			'dwg' => 'application/acad', 'dxf' => 'application/dxf', 'ifc' => 'application/x-step', 'rvt' => 'application/octet-stream', 'nwd' => 'application/octet-stream',
		);
		$limit = 'cv' === $form || 'staffing' === $form || 'team' === $form ? 10 : 25;
		$total = array_sum( array_map( 'intval', (array) $_FILES['files']['size'] ) );
		if ( $total > $limit * MB_IN_BYTES ) {
			wp_send_json_error( array( 'message' => sprintf( __( 'Files must be under %d MB in total.', 'bim-ally' ), $limit ) ), 400 );
		}
		$dir_cb = function ( $d ) {
			$d['subdir'] = '/bimally-enquiries';
			$d['path']   = $d['basedir'] . $d['subdir'];
			$d['url']    = $d['baseurl'] . $d['subdir'];
			return $d;
		};
		add_filter( 'upload_dir', $dir_cb );
		foreach ( $_FILES['files']['name'] as $i => $name ) {
			if ( empty( $name ) || UPLOAD_ERR_OK !== $_FILES['files']['error'][ $i ] ) {
				continue;
			}
			$file = array(
				'name' => $_FILES['files']['name'][ $i ], 'type' => $_FILES['files']['type'][ $i ], 'tmp_name' => $_FILES['files']['tmp_name'][ $i ],
				'error' => $_FILES['files']['error'][ $i ], 'size' => $_FILES['files']['size'][ $i ],
			);
			$r = wp_handle_upload( $file, array( 'test_form' => false, 'mimes' => $allowed, 'unique_filename_callback' => function ( $dir, $n, $ext ) { return wp_generate_password( 12, false ) . $ext; } ) );
			if ( isset( $r['file'] ) ) {
				$attach[] = $r['file'];
			}
		}
		remove_filter( 'upload_dir', $dir_cb );
		$up = wp_upload_dir();
		$guard = $up['basedir'] . '/bimally-enquiries/.htaccess';
		if ( $attach && ! file_exists( $guard ) ) {
			file_put_contents( $guard, "Options -Indexes\n<FilesMatch \".*\">\nRequire all denied\n</FilesMatch>\n" ); // phpcs:ignore
			file_put_contents( dirname( $guard ) . '/index.php', '<?php // Silence.' ); // phpcs:ignore
		}
	}

	$source = isset( $_POST['page'] ) ? esc_url_raw( wp_unslash( $_POST['page'] ) ) : '';
	$body   = implode( "\n", $lines ) . "\n\nPage: " . $source . "\nSubmitted: " . current_time( 'mysql' );
	$id     = wp_insert_post( array(
		'post_type'    => 'bim_enquiry',
		'post_status'  => 'private',
		'post_title'   => $type . ' — ' . ( $who ? $who : $email ),
		'post_content' => $body,
	) );
	if ( $id && $attach ) {
		update_post_meta( $id, '_bimally_files', $attach );
	}
	if ( $id ) {
		update_post_meta( $id, '_bimally_form', $form );
	}

	$to = apply_filters( 'bimally_enquiry_recipient', get_option( 'admin_email' ), $form );
	wp_mail( $to, '[BIM Ally] ' . $type . ' — ' . ( $who ? $who : $email ), $body, array( 'Reply-To: ' . $email ), $attach );

	do_action( 'bimally_enquiry_received', $id, $form, $_POST ); // CRM hook.
	wp_send_json_success( array( 'id' => $id ) );
}

/* Show uploaded file paths on the enquiry edit screen. */
add_action( 'add_meta_boxes_bim_enquiry', function () {
	add_meta_box( 'bimally_files', __( 'Attachments', 'bim-ally' ), function ( $post ) {
		$files = (array) get_post_meta( $post->ID, '_bimally_files', true );
		echo $files && $files[0] ? '<ul><li>' . implode( '</li><li>', array_map( 'esc_html', $files ) ) . '</li></ul><p class="description">' . esc_html__( 'Stored privately on the server and attached to the notification email.', 'bim-ally' ) . '</p>' : '<p>' . esc_html__( 'No files.', 'bim-ally' ) . '</p>';
	}, null, 'side' );
} );
