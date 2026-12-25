/**
 * "Earn from home" links on money articles that don't link to any course page (Dec 2026).
 * Sends readers, and Google, from older articles to the pages that earn.
 * To undo: switch this snippet off and clear the LiteSpeed cache.
 */
add_filter( 'the_content', function ( $content ) {
	if ( ! is_singular( 'post' ) || ! in_the_loop() || ! is_main_query() || post_password_required() ) {
		return $content;
	}
	if ( ! has_category( array( 'make-money', 'money-management', 'save-money', 'invest-money' ) ) ) {
		return $content;
	}
	if ( preg_match( '#/(filthy-rich-writer-review|transcribe-anywhere-review|knowadays-proofreading-academy-review|proofread-anywhere-review|the-savvy-system-review|best-proofreading-courses-online|best-transcription-courses-online|best-virtual-assistant-courses|knowadays-vs-proofread-anywhere)/#', $content ) ) {
		return $content;
	}
	$u    = 'https://thesagemillennial.com/';
	$line = '<p class="sm-skills"><strong>Want to earn more from home?</strong> These guides compare ways to learn a paid skill: <a href="' . $u . 'best-proofreading-courses-online/">proofreading courses</a>, <a href="' . $u . 'best-transcription-courses-online/">transcription courses</a>, <a href="' . $u . 'filthy-rich-writer-review/">a copywriting course review</a> and <a href="' . $u . 'best-virtual-assistant-courses/">virtual assistant courses</a>. Or see <a href="' . $u . 'course-reviews/">all course reviews</a>, with prices and refund rules.</p>';
	if ( false === strpos( $content, '/online-job-quiz/' ) ) {
		$line = str_replace( 'refund rules.</p>', 'refund rules. Not sure which one fits you? <a href="' . $u . 'online-job-quiz/">Take the two-minute job quiz</a>.</p>', $line );
	}
	$at = strrpos( $content, '<p class="wp-block-paragraph"><em>Have you enjoyed this post' );
	return false === $at ? $content . $line : substr( $content, 0, $at ) . $line . substr( $content, $at );
}, 98 );
