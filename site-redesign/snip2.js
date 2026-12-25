const fs=require('fs');const min=s=>s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\n+/g,'').trim();
const css=min(fs.readFileSync('toc.css','utf8')),fcss=min(fs.readFileSync('foot.css','utf8')),js=fs.readFileSync('toc.js','utf8').replace(/\n/g,'');let foot=fs.readFileSync('foot.html','utf8');
const [a,r]=foot.split('%MENU%'),[b,c]=r.split('%YEAR%');
for(const x of [css,fcss,js,foot])if(/\n(TSM[A-Z]*);/.test(x))throw 1;
const now=(s)=>`<<<'TSMX'\n${s}\nTSMX`;
fs.writeFileSync('/home/user/sage-pin-media/site-redesign/articles.php.txt',`add_action( 'wp_head', function () {
	if ( ! is_single() ) {
		return;
	}
	echo '<style id="tsm-article-css">', ${now(css)}, '</style>';
}, 1000 );

add_action( 'wp_footer', function () {
	if ( ! is_single() ) {
		return;
	}
	echo '<script id="tsm-article-js" data-no-optimize="1">', ${now(js)}, '</script>';
}, 6 );

add_action( 'wp', function () {
	if ( is_admin() || ! has_action( 'kadence_middle_footer' ) || ! has_action( 'kadence_bottom_footer' ) ) {
		return;
	}
	remove_all_actions( 'kadence_middle_footer' );
	remove_all_actions( 'kadence_bottom_footer' );
	add_action( 'kadence_middle_footer', function () {
		echo '<style>', ${now(fcss)}, '</style>';
		echo ${now(a)};
		wp_nav_menu( array(
			'theme_location' => 'footer',
			'container'      => false,
			'depth'          => 1,
			'fallback_cb'    => false,
		) );
		echo ${now(b)}, esc_html( wp_date( 'Y' ) ), ${now(c)};
	} );
} );
`)
