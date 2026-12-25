/**
 * One line linking the free tools from matching articles (Dec 2026).
 * Shown before the third H2, so it sits after the intro, contents box and first section.
 * To undo: switch this snippet off and clear the LiteSpeed cache.
 */
add_filter( 'the_content', function ( $content ) {
	if ( ! is_singular( 'post' ) || ! in_the_loop() || ! is_main_query() || post_password_required() ) {
		return $content;
	}
	$tools = array(
		'free-proofreading-test'    => array( 'Want to know if you have the eye for it?', 'Take the free proofreading test', '20 planted mistakes, scored on the spot.', array( 15764, 10269, 9903, 12669, 11045 ) ),
		'transcription-speed-test'  => array( 'Curious how fast you are?', 'Take the free transcription speed test', 'You hear a short interview, type it, and see your speed and accuracy.', array( 11732, 11763, 12706, 11845 ) ),
		'online-job-quiz'           => array( 'Not sure which one fits you?', 'Take the free online job quiz', 'Twelve quick statements, about two minutes.', array( 3360, 12739, 10206, 3824, 3804, 4700, 6112, 8089 ) ),
		'freelance-rate-calculator' => array( 'Not sure what to charge?', 'Use the free freelance rate calculator', 'It shows the hourly rate you need for the income you want.', array( 5240, 3306, 12686, 5749, 11858 ) ),
	);
	foreach ( $tools as $slug => $t ) {
		if ( ! in_array( get_the_ID(), $t[3], true ) || false !== strpos( $content, $slug ) ) {
			continue;
		}
		$line = '<p class="sm-tool-link"><strong>' . $t[0] . '</strong> <a href="https://thesagemillennial.com/' . $slug . '/">' . $t[1] . '</a>. ' . $t[2] . ' No sign-up.</p>';
		if ( preg_match_all( '/<h2[\s>]/', $content, $m, PREG_OFFSET_CAPTURE ) && isset( $m[0][2] ) ) {
			return substr( $content, 0, $m[0][2][1] ) . $line . substr( $content, $m[0][2][1] );
		}
		return $content . $line;
	}
	return $content;
}, 97 );
