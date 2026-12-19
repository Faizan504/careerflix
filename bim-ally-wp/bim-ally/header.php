<?php
/**
 * Header.
 *
 * @package BIM_Ally
 */
?><!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
<meta charset="<?php bloginfo( 'charset' ); ?>">
<meta name="viewport" content="width=device-width, initial-scale=1">
<?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="screen-reader-text skip-link" href="#main"><?php esc_html_e( 'Skip to content', 'bim-ally' ); ?></a>
<nav class="nav" id="nav" aria-label="<?php esc_attr_e( 'Main', 'bim-ally' ); ?>"><div class="wrap">
	<a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="logo" rel="home"><?php echo bimally_logo(); // phpcs:ignore ?><?php bloginfo( 'name' ); ?></a>
	<?php bimally_nav_desktop(); ?>
	<a href="<?php echo esc_url( home_url( '/hire-bim-engineers/' ) ); ?>" class="btn btn-primary cta-btn"><?php esc_html_e( 'Hire BIM Professionals', 'bim-ally' ); ?> <?php echo bimally_i( 'arrow-up-right' ); // phpcs:ignore ?></a>
	<button class="burger" aria-label="<?php esc_attr_e( 'Open menu', 'bim-ally' ); ?>" aria-controls="mobileMenu" aria-expanded="false"><?php echo bimally_i( 'menu' ); // phpcs:ignore ?></button>
</div></nav>
<div class="mobile-menu" id="mobileMenu"><?php bimally_nav_mobile(); ?></div>
<main id="main">
