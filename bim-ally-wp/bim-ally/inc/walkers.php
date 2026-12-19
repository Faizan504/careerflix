<?php
/**
 * Menu walkers matching the BIM Ally header design.
 * Icons: add a CSS class like "icon-building-2" to a menu item (Screen Options → CSS Classes).
 *
 * @package BIM_Ally
 */

defined( 'ABSPATH' ) || exit;

/** Pull "icon-xxx" out of a menu item's classes. */
function bimally_item_icon( $classes ) {
	foreach ( (array) $classes as $c ) {
		if ( 0 === strpos( $c, 'icon-' ) ) {
			return substr( $c, 5 );
		}
	}
	return '';
}

function bimally_item_is_current( $item ) {
	$c = (array) $item->classes;
	return in_array( 'current-menu-item', $c, true ) || in_array( 'current-menu-ancestor', $c, true ) || in_array( 'current-menu-parent', $c, true ) || in_array( 'current_page_parent', $c, true );
}

/** Desktop: <ul class="menu"><li><a/><div class="drop"><a/>…</div></li></ul> */
class BIMAlly_Walker_Desktop extends Walker_Nav_Menu {
	public function start_lvl( &$output, $depth = 0, $args = null ) {
		$output .= '<div class="drop">';
	}
	public function end_lvl( &$output, $depth = 0, $args = null ) {
		$output .= '</div>';
	}
	public function start_el( &$output, $item, $depth = 0, $args = null, $id = 0 ) {
		$title = esc_html( apply_filters( 'nav_menu_item_title', $item->title, $item, $args, $depth ) );
		$url   = esc_url( $item->url );
		if ( 0 === $depth ) {
			$has   = in_array( 'menu-item-has-children', (array) $item->classes, true );
			$cls   = bimally_item_is_current( $item ) ? ' class="act" aria-current="page"' : '';
			$chev  = $has ? '<i data-lucide="chevron-down" aria-hidden="true"></i>' : '';
			$output .= '<li><a href="' . $url . '"' . $cls . '>' . $title . $chev . '</a>';
		} else {
			$icon = bimally_item_icon( $item->classes );
			$all  = in_array( 'all', (array) $item->classes, true ) ? ' class="all"' : '';
			$output .= '<a href="' . $url . '"' . $all . '>' . ( $icon ? '<i data-lucide="' . esc_attr( $icon ) . '" aria-hidden="true"></i>' : '' ) . $title . '</a>';
		}
	}
	public function end_el( &$output, $item, $depth = 0, $args = null ) {
		if ( 0 === $depth ) {
			$output .= '</li>';
		}
	}
}

/** Mobile: top items as links, parents as <details>. */
class BIMAlly_Walker_Mobile extends Walker_Nav_Menu {
	public function start_lvl( &$output, $depth = 0, $args = null ) {}
	public function end_lvl( &$output, $depth = 0, $args = null ) {}
	public function start_el( &$output, $item, $depth = 0, $args = null, $id = 0 ) {
		$title = esc_html( $item->title );
		$url   = esc_url( $item->url );
		if ( 0 === $depth && in_array( 'menu-item-has-children', (array) $item->classes, true ) ) {
			$output .= '<details><summary>' . $title . '</summary><a href="' . $url . '">' . esc_html__( 'Overview', 'bim-ally' ) . '</a>';
		} elseif ( 0 === $depth ) {
			$output .= '<a href="' . $url . '">' . $title . '</a>';
		} elseif ( ! in_array( 'all', (array) $item->classes, true ) ) {
			$output .= '<a href="' . $url . '">' . $title . '</a>';
		}
	}
	public function end_el( &$output, $item, $depth = 0, $args = null ) {
		if ( 0 === $depth && in_array( 'menu-item-has-children', (array) $item->classes, true ) ) {
			$output .= '</details>';
		}
	}
}

/** Footer list walker: plain <li><a>. */
class BIMAlly_Walker_List extends Walker_Nav_Menu {
	public function start_lvl( &$output, $depth = 0, $args = null ) {}
	public function end_lvl( &$output, $depth = 0, $args = null ) {}
	public function start_el( &$output, $item, $depth = 0, $args = null, $id = 0 ) {
		$dl = in_array( 'download', (array) $item->classes, true ) ? ' download' : '';
		$output .= '<li><a href="' . esc_url( $item->url ) . '"' . $dl . '>' . esc_html( $item->title ) . '</a>';
	}
	public function end_el( &$output, $item, $depth = 0, $args = null ) {
		$output .= '</li>';
	}
}
