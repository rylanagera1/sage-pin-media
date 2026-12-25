<?php
/**
 * Skill-matched freebie sign-up boxes. Paste into Code Snippets (without the opening PHP tag),
 * "Run on site front end". To undo everything: switch the snippet off and purge LiteSpeed.
 *
 * A skill shows nothing until its Kit form number is filled in below.
 */
function sm_freebies() {
	return array(
		'proofreading'  => array(
			'form'  => 10381492,
			'title' => 'Would you make a good proofreader? Take the free test',
			'text'  => 'Find 20 planted mistakes in one short article, then check yourself against the answer key. It takes about 15 minutes.',
			'btn'   => 'Send me the test',
			'posts' => array( 12121, 15764, 9794, 10255, 12618, 11045, 9903 ),
		),
		'transcription' => array(
			'form'  => 10381498,
			'title' => 'Free Transcription Starter Kit',
			'text'  => 'A speed check, the gear you need, 10 style rules, and a 7-day plan to see if you like the work before you pay for a course.',
			'btn'   => 'Send me the kit',
			'posts' => array( 12120, 11732, 11100, 11845, 11777 ),
		),
		'writing'       => array(
			'form'  => 10381501,
			'title' => 'Write your first sample in 7 days, free',
			'text'  => 'A day-by-day plan for one strong page you can show clients, with a worked example and a pitch you can adapt.',
			'btn'   => 'Send me the plan',
			'posts' => array( 12077, 10524, 10319, 13719, 13081, 6712 ),
		),
		'va'            => array(
			'form'  => 10381504,
			'title' => '50 services you can sell as a virtual assistant',
			'text'  => 'A free list to pick from, plus a worksheet that works out your starting rate.',
			'btn'   => 'Send me the list',
			'posts' => array( 12122, 11313, 11433, 5749, 11364, 11409, 13692 ),
		),
	);
}

function sm_freebie_box( $f, $id ) {
	return '<div class="sm-signup sm-freebie" id="' . esc_attr( $id ) . '"><h3>' . esc_html( $f['title'] ) . '</h3><p>' . esc_html( $f['text'] ) . '</p>'
		. '<form class="sm-form" action="https://app.kit.com/forms/' . (int) $f['form'] . '/subscriptions" method="post">'
		. '<input type="email" name="email_address" placeholder="Your email" aria-label="Your email" autocomplete="email" required>'
		. '<button type="submit">' . esc_html( $f['btn'] ) . '</button></form>'
		. '<p class="sm-freebie-note">You’ll also get my emails, about two a week. Unsubscribe any time.</p></div>';
}

/** Offsets where each top-level block starts. Hub pages are built from columns, and a box must not land inside one. */
function sm_top_starts( $html ) {
	$depth  = 0;
	$starts = array();
	preg_match_all( '~<(/?)(div|section|nav|figure|details|ul|ol|table|p|h[1-6])\b[^>]*>~i', $html, $m, PREG_SET_ORDER | PREG_OFFSET_CAPTURE );
	foreach ( $m as $t ) {
		if ( '/' === $t[1][0] ) {
			$depth = max( 0, $depth - 1 );
		} else {
			if ( 0 === $depth ) {
				$starts[] = $t[0][1];
			}
			$depth++;
		}
	}
	return $starts;
}

function sm_insert_before( $html, $offset, $box ) {
	$at = null;
	foreach ( sm_top_starts( $html ) as $s ) {
		if ( $s > $offset ) {
			break;
		}
		$at = $s;
	}
	return null === $at ? $html : substr( $html, 0, $at ) . $box . substr( $html, $at );
}

function sm_add_freebies( $html, $post_id ) {
	foreach ( sm_freebies() as $f ) {
		if ( ! $f['form'] || ! in_array( (int) $post_id, $f['posts'], true ) ) {
			continue;
		}
		// The end-of-post card offers a savings e-book. Point it at the matching freebie instead.
		$html = str_replace(
			array( 'Free e-book: the 8 step method to save money', 'A simple guide for millennials who want to save more. Free, sent to your inbox.', 'Get the free e-book' ),
			array( esc_html( $f['title'] ), esc_html( $f['text'] ), esc_html( $f['btn'] ) ),
			$html
		);
		$html = preg_replace( '~<a\b[^>]*href="[^"]*/free-ebook/"[^>]*>(?=' . preg_quote( esc_html( $f['btn'] ), '~' ) . ')~', '<a class="wp-block-button__link wp-element-button" href="#freebie">', $html );
		// The card around that button described the other company's checklist, so describe our list instead.
		$html = preg_replace(
			'~<strong>Abbey[^<]{1,8}s Virtual Assistant Checklist[^<]*</strong>(</p>\s*<ul\b[^>]*>\s*<li\b[^>]*>)[^<]*(</li>\s*<li\b[^>]*>)[^<]*(</li>\s*<li\b[^>]*>)[^<]*(</li>)~',
			'<strong>50 services you can sell as a virtual assistant</strong>$1Pick the services that fit what you already know$2Work out your starting rate with the worksheet$3Get it free by email$4',
			$html
		);
		$html = preg_replace(
			'~<img\b[^>]*the-savvy-system-virtual-assistant-checklist[^>]*>(\s*</figure>\s*<p\b[^>]*><strong><em>)Downloaded by over 20,000 Virtual Assistants Globally~',
			'<img decoding="async" loading="lazy" width="548" height="423" src="https://thesagemillennial.com/wp-content/uploads/2026/12/va-services-list-cover.jpg" alt="First page of the free list of 50 virtual assistant services">$1A free 4-page PDF, by email',
			$html
		);
		// The "free VA checklist" button signs people up to another company's list. Send them to ours.
		$html = preg_replace_callback(
			'~<a\b[^>]*/go/the-savvy-system-va-checklist/[^>]*>((?:(?!</a>).)*?)GRAB FREE VA Checklist!~s',
			function ( $m ) {
				$tag   = substr( $m[0], 0, strpos( $m[0], '>' ) );
				$class = preg_match( '~class="([^"]*)"~', $tag, $c ) ? trim( str_replace( 'thirstylink', '', $c[1] ) ) : '';
				return '<a class="' . $class . '" href="#freebie">' . $m[1] . 'Get the free VA services list';
			},
			$html
		);

		// Second box, before the FAQ.
		if ( preg_match_all( '~<h2\b[^>]*>(?:(?!</h2>).)*?(?:FAQ|Frequently Asked)~is', $html, $m, PREG_OFFSET_CAPTURE ) ) {
			$last = end( $m[0] );
			$html = substr_replace( $html, sm_freebie_box( $f, 'freebie-2' ), $last[1], 0 );
		}
		// First box: after the verdict, just above the table of contents. No contents table: before the second heading.
		if ( preg_match( '~<(?:nav|div)\b[^>]*wp-block-kadence-tableofcontents~', $html, $m, PREG_OFFSET_CAPTURE ) ) {
			$html = substr_replace( $html, sm_freebie_box( $f, 'freebie' ), $m[0][1], 0 );
		} elseif ( preg_match_all( '~<h2\b~', $html, $m, PREG_OFFSET_CAPTURE ) && isset( $m[0][1] ) ) {
			$html = sm_insert_before( $html, $m[0][1][1], sm_freebie_box( $f, 'freebie' ) );
		}
		break;
	}
	return $html;
}

if ( function_exists( 'add_filter' ) ) {
	add_filter( 'the_content', function ( $html ) {
		if ( is_admin() || is_feed() || ! is_singular() || ! in_the_loop() || ! is_main_query() ) {
			return $html;
		}
		return sm_add_freebies( $html, get_the_ID() );
	}, 99 );
	add_action( 'wp_head', function () {
		echo '<style>.sm-freebie{scroll-margin-top:100px}body .entry-content .sm-freebie{max-width:1140px;margin-left:auto;margin-right:auto}body .entry-content .sm-freebie h3{margin-top:0}body .entry-content .sm-freebie .sm-form{flex-wrap:wrap;margin:0}.sm-freebie .sm-form input[type=email]{flex:1 1 240px;width:auto}body .entry-content .sm-freebie .sm-freebie-note{font-size:14px;margin:12px 0 0}</style>';
	} );
}
