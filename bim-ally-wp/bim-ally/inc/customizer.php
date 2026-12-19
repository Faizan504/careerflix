<?php
/**
 * Company details (Appearance → Customize → BIM Ally company details).
 * Used in the header, footer, WhatsApp button, contact page and structured data.
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

function bimally_company_fields() {
	return array(
		'company_name'   => array( 'Legal / brand name', 'BIM Ally' ),
		'tagline'        => array( 'Footer tagline', 'Your BIM Ally. Every step of the way. BIM staffing, outsourcing and project delivery from Dubai.' ),
		'email'          => array( 'Email', 'info@bim-ally.com' ),
		'phone'          => array( 'Phone (international format)', '' ),
		'whatsapp'       => array( 'WhatsApp number (digits only, e.g. 9715XXXXXXXX)', '' ),
		'street'         => array( 'Street address', '' ),
		'locality'       => array( 'City', 'Dubai' ),
		'region'         => array( 'Emirate / region', 'Dubai' ),
		'postal'         => array( 'PO Box / postal code', '' ),
		'country'        => array( 'Country code', 'AE' ),
		'lat'            => array( 'Latitude', '25.2048' ),
		'lng'            => array( 'Longitude', '55.2708' ),
		'hours'          => array( 'Opening hours (schema format)', 'Mo-Fr 09:00-18:00' ),
		'licence'        => array( 'Trade licence number', '' ),
		'linkedin'       => array( 'LinkedIn URL', '' ),
		'instagram'      => array( 'Instagram URL', '' ),
		'areas'          => array( 'Areas served (comma separated)', 'United Arab Emirates, Saudi Arabia, Qatar, Bahrain, Oman, Kuwait' ),
		'default_og'     => array( 'Default social share image URL', 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1200&h=630&fit=crop&q=75' ),
	);
}

/**
 * Read a company setting.
 */
function bimally_opt( $key ) {
	$fields = bimally_company_fields();
	$default = isset( $fields[ $key ] ) ? $fields[ $key ][1] : '';
	return trim( (string) get_theme_mod( 'bimally_' . $key, $default ) );
}

add_action( 'customize_register', function ( $wp_customize ) {
	$wp_customize->add_section( 'bimally_company', array(
		'title'       => __( 'BIM Ally company details', 'bim-ally' ),
		'priority'    => 30,
		'description' => __( 'Used in the footer, contact links, WhatsApp button and search-engine structured data. Leave a field empty to hide it.', 'bim-ally' ),
	) );
	foreach ( bimally_company_fields() as $key => $f ) {
		$wp_customize->add_setting( 'bimally_' . $key, array( 'default' => $f[1], 'sanitize_callback' => 'sanitize_text_field' ) );
		$wp_customize->add_control( 'bimally_' . $key, array( 'label' => $f[0], 'section' => 'bimally_company', 'type' => 'text' ) );
	}
} );

/** WhatsApp link (falls back to the contact page if no number is set). */
function bimally_whatsapp_url() {
	$n = preg_replace( '/\D/', '', bimally_opt( 'whatsapp' ) );
	return $n ? 'https://wa.me/' . $n : home_url( '/contact/' );
}

/* Swap the placeholder WhatsApp link inside imported content for the configured number. */
add_filter( 'the_content', function ( $html ) {
	return str_replace( 'https://wa.me/"', esc_url( bimally_whatsapp_url() ) . '"', $html );
}, 20 );
