<?php
/**
 * BIM Ally theme bootstrap.
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

define( 'BIMALLY_VERSION', '1.0.0' );
define( 'BIMALLY_DIR', get_template_directory() );
define( 'BIMALLY_URI', get_template_directory_uri() );

require BIMALLY_DIR . '/inc/setup.php';
require BIMALLY_DIR . '/inc/customizer.php';
require BIMALLY_DIR . '/inc/walkers.php';
require BIMALLY_DIR . '/inc/template-tags.php';
require BIMALLY_DIR . '/inc/shortcodes.php';
require BIMALLY_DIR . '/inc/forms.php';
require BIMALLY_DIR . '/inc/seo.php';
require BIMALLY_DIR . '/inc/schema.php';
require BIMALLY_DIR . '/inc/geo.php';
require BIMALLY_DIR . '/inc/metaboxes.php';

if ( is_admin() ) {
	require BIMALLY_DIR . '/inc/importer.php';
}
