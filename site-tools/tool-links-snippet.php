/**
 * One line linking the free tools from matching articles (Dec 2026).
 * Shown before the third H2, so it sits after the intro, contents box and first section.
 * To undo: switch this snippet off and clear the LiteSpeed cache.
 */
add_filter( 'the_content', function ( $content ) {
	if ( ! is_singular( 'post' ) || ! in_the_loop() || ! is_main_query() || post_password_required() ) {
		return $content;
	}
	$u     = 'https://thesagemillennial.com/';
	$tools = array(
		'free-proofreading-test'    => array( 'Want to know if you have the eye for it?', 'Take the free proofreading test', '20 planted mistakes, scored on the spot.', array( 15764, 10269, 9903, 12669, 11045, 12618, 10255, 9794, 7959 ) ),
		'transcription-speed-test'  => array( 'Curious how fast you are?', 'Take the free transcription practice test', 'You hear a short interview, type it, and see your speed and accuracy.', array( 11732, 11763, 12706, 11845, 11100, 11777, 11858 ) ),
		'online-job-quiz'           => array( 'Not sure which one fits you?', 'Take the free online job quiz', 'Twelve quick statements, about two minutes.', array( 3360, 12739, 10206, 3824, 3804, 4700, 6112, 8089, 11151, 6643 ) ),
		'freelance-rate-calculator' => array( 'Not sure what to charge?', 'Use the free freelance rate calculator', 'It shows the hourly rate you need for the income you want.', array( 5240, 3306, 12686, 5749, 4843, 13808, 13719, 10524, 10319, 6712, 13081, 10303, 11433, 11409, 11364, 11313, 13692, 13694 ) ),
	);
	// Quiz articles that also cover proofreading and transcription get both tests as well.
	$both = array( 3360, 12739, 10206, 6112, 8089, 11151 );
	foreach ( $tools as $slug => $t ) {
		if ( ! in_array( get_the_ID(), $t[3], true ) || false !== strpos( $content, $slug ) ) {
			continue;
		}
		$line = '<p class="sm-tool-link"><strong>' . $t[0] . '</strong> <a href="' . $u . $slug . '/">' . $t[1] . '</a>. ' . $t[2];
		if ( in_array( get_the_ID(), $both, true ) ) {
			$line .= ' You can also try the work itself with the <a href="' . $u . 'free-proofreading-test/">proofreading test</a> or the <a href="' . $u . 'transcription-speed-test/">transcription practice test</a>.';
		}
		$line .= ' No sign-up.</p>';
		foreach ( array( '/<h2[\s>]/', '/<h[23][\s>]/' ) as $re ) {
			if ( preg_match_all( $re, $content, $m, PREG_OFFSET_CAPTURE ) && isset( $m[0][2] ) ) {
				return substr( $content, 0, $m[0][2][1] ) . $line . substr( $content, $m[0][2][1] );
			}
		}
		return $content . $line;
	}
	return $content;
}, 97 );
