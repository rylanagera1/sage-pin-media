import re
T={'sun':'oklch(95.8% 0.007 130)','sun-2':'oklch(92.5% 0.012 135)','accent-2':'oklch(33% 0.06 166)','mint':'oklch(97.6% 0.004 130)','plaid':'oklch(95.8% 0.007 130)','paper':'oklch(100% 0 0)','paper-2':'oklch(97.6% 0.004 130)','paper-3':'oklch(95.8% 0.007 130)','ink':'oklch(25% 0.028 170)','ink-2':'oklch(42% 0.022 170)','muted':'oklch(52% 0.018 170)','rule':'oklch(90% 0.007 135)','accent':'oklch(41% 0.075 166)','accent-ink':'oklch(99% 0.006 165)','focus':'oklch(41% 0.075 166)'}
p='build/tokens.css';t=open('build-v1/tokens.css').read()
for k,v in T.items():t,n=re.subn(r'(--color-'+k+r'):\s*[^;]+;',r'\1: '+v+';',t);assert n,k
t=re.sub(r'(--font-display):\s*[^;]+;',r'\1: "Anek Latin", ui-sans-serif, system-ui, sans-serif;',t)
t=re.sub(r'(--radius-card):\s*[^;]+;',r'\1: 24px;',t);t=re.sub(r'(--radius-pic):\s*[^;]+;',r'\1: 16px;',t)
t=re.sub(r'(--text-display):\s*[^;]+;',r'\1: clamp(2.75rem, 5.2vw, 4.75rem);',t);t=re.sub(r'(--text-section):\s*[^;]+;',r'\1: clamp(2rem, 2.6vw + 0.75rem, 3rem);',t)
t=t.replace('every colour is off Rylan: yellow is the bulb, green and lavender are the plaid shirt, navy is the tee','one green, off the logo, on white and pale sage')
open(p,'w').write(t)
s=open('build-v1/site.css').read()+'''
/* ---------- v2: calm. one green, hairlines, lighter type (Rylan, 25 Dec: no yellow, elegant, clean) ---------- */
h1, h2, h3 { font-weight: 600; letter-spacing: -0.025em; line-height: 1.05; }
.tsm-btn { min-height: 50px; padding: 0 var(--space-lg); border-width: 1px; font: 600 var(--text-md)/1 var(--font-body); }
.tsm-btn--quiet { border-color: color-mix(in oklab, var(--color-ink) 32%, transparent); }
.tsm-dark .tsm-btn { background: var(--color-paper); border-color: var(--color-paper); }
.tsm-dark .tsm-btn:hover { background: var(--color-paper-3); border-color: var(--color-paper-3); }
.tsm-form input { min-height: 50px; border-width: 1px; }
.tsm-bubble { border-radius: 32px; }
.tsm-face { background: var(--color-sun-2); }
.tsm-logo b { padding-top: 0; font-weight: 700; font-size: 1.3125rem; letter-spacing: -0.02em; }
.tsm-menu summary, .tsm-menu > li > a { font-weight: 500; }
.tsm-hero h1 { font-weight: 600; line-height: 1; letter-spacing: -0.035em; }
.tsm-hero__me { max-width: 540px; }
.tsm-course { background: var(--color-paper); border: 1px solid var(--color-rule); }
.tsm-course:nth-child(1) { border-color: transparent; }
.tsm-course:nth-child(2) { background: var(--color-paper-3); border-color: transparent; }
.tsm-course:nth-child(4), .tsm-course:nth-child(5) { background: var(--color-paper); color: var(--color-ink); }
.tsm-course:nth-child(n+3) h3 { font-size: clamp(1.625rem, 2vw, 2rem); }
.tsm-course:nth-child(1) h3 { font-size: clamp(2.25rem, 4.4vw, 3.75rem); line-height: 1; letter-spacing: -0.04em; }
.tsm-course:nth-child(2) h3 { font-size: clamp(2rem, 3.2vw, 2.75rem); }
.tsm-facts dd { font-weight: 600; font-size: 1.3125rem; letter-spacing: -0.015em; }
.tsm-ask .tsm-face { width: 112px; height: 112px; }
.tsm-topic h3 { font-weight: 600; }
.tsm-chips a { font-weight: 400; font-size: var(--text-md); min-height: 48px; }
.tsm-chips a:hover { background: var(--color-accent); color: var(--color-accent-ink); }
.tsm-hi h2 { font-size: clamp(2.75rem, 6vw, 5.25rem); line-height: 1; }
.tsm-hi img { max-width: 380px; }
.tsm-plaid { background-image: none; }
.tsm-news { padding-block: 0 var(--space-3xl); }
.tsm-news__card { background: var(--color-accent); color: var(--color-accent-ink); }
.tsm-news__card .tsm-btn { background: var(--color-paper); border-color: var(--color-paper); color: var(--color-ink); }
.tsm-news__card .tsm-btn:hover { background: var(--color-paper-3); border-color: var(--color-paper-3); }
.tsm-foot b { font-weight: 600; font-size: clamp(1.625rem, 2.4vw, 2.125rem); }
.tsm-foot ul:first-child a { font: 600 var(--text-md)/1 var(--font-body); }
@media (max-width: 48rem) { .tsm-hero h1 { font-size: clamp(2.625rem, 12vw, 4rem); } .tsm-ask .tsm-face { width: 72px; height: 72px; } }

/* ---------- v3: green for buttons only (Rylan, 25 Dec: tone it down) ---------- */
.tsm-course:nth-child(1) { background: var(--color-paper-3); color: var(--color-ink); }
.tsm-course:nth-child(2) { background: var(--color-paper); border-color: var(--color-rule); }
.tsm-book { background: var(--color-paper); color: var(--color-ink); }
.tsm-book img { filter: drop-shadow(0 20px 24px color-mix(in oklab, var(--color-ink) 22%, transparent)); }
.tsm-news__card { background: var(--color-paper); color: var(--color-ink); }
.tsm-news__card .tsm-btn { background: var(--color-accent); border-color: var(--color-accent); color: var(--color-accent-ink); }
.tsm-news__card .tsm-btn:hover { background: var(--color-accent-2); border-color: var(--color-accent-2); }
'''
open('build/site.css','w').write(s)
i=open('build-v1/index.html').read();i=i.replace('<li class="tsm-course tsm-dark"><h3>Savvy','<li class="tsm-course"><h3>Savvy');i=i.replace('<li class="tsm-course tsm-dark">','<li class="tsm-course">').replace('tsm-book tsm-dark','tsm-book')
open('build/index.html','w').write(i)
b=open('wp/build.v1.js').read()
b=b.replace("#tsm .tsm-dark a.tsm-btn{color:var(--color-ink)}","#tsm .tsm-dark .tsm-btn{color:var(--color-ink)}\n#tsm button.tsm-btn{color:var(--color-accent-ink)}\n#tsm .tsm-course p{color:inherit}")
b=b.replace('@font-face{font-family:"Baloo 2";font-weight:400 800;font-display:swap;src:url("${fj.b}") format("woff2")}','')
b=b.replace('<link rel="preload" href="${fj.b}" as="font" type="font/woff2" crossorigin>\\n','')
b=b.replace("font-weight:800;line-height:.98;letter-spacing:-.02em","font-weight:600;line-height:1.05;letter-spacing:-.03em").replace("clamp(2rem,4vw,3.5rem)","clamp(1.75rem,3vw,2.625rem)").replace("font-weight:700;line-height:1.08;letter-spacing:-.01em","font-weight:600;line-height:1.2;letter-spacing:-.015em").replace("border-top:3px solid var(--color-ink)","border-top:1px solid var(--color-ink)").replace("background:#fcfbff","background:#fff").replace("post:hover{background:var(--color-sun)}","post:hover{background:var(--color-paper-2)}")
b=b.replace("`;\nconst F=","#tsm .tsm-q4 h3{font-size:1.25rem}\n#tsm .tsm-rows h3{font-size:1.3125rem;font-weight:500}\n`;\nconst F=",1)
HERO=open('hero.css').read()  # v4: smaller photo beside the bubble, soft circle behind it (Rylan, 25 Dec)
b=b.replace("`;\nconst F=",HERO+"\n`;\nconst F=",1);assert HERO in b
open('wp/build.js','w').write(b)
r=open('rvw/review.v1.src.css').read()
def S(a,b,c=None):
    global r
    assert a in r,a
    r=r.replace(a,b)
r=re.sub(r'(font:)(800|700)( )',r'\g<1>600\3',r);r=r.replace('font-weight:800','font-weight:600').replace('font-weight:700','font-weight:600').replace('padding:6px ','padding:0 ')
r=re.sub(r'border-radius:(32|36|28)px','border-radius:24px',r)
S('letter-spacing:-.015em','letter-spacing:-.025em');S('clamp(2.5rem,5.6vw,4.5rem)','clamp(2.25rem,4.6vw,3.5rem)');S('line-height:.98','line-height:1.05')
S('clamp(2.125rem,4vw,3rem)','clamp(1.75rem,3vw,2.375rem)');S('line-height:1.02!important;margin:80px','line-height:1.12!important;margin:72px');S('clamp(1.5rem,2.4vw,1.875rem)','clamp(1.3125rem,2vw,1.5rem)')
S('border-left:4px solid var(--color-sun)','border-left:2px solid var(--color-rule)');S('text-decoration-thickness:2px','text-decoration-thickness:1px');S('text-decoration-thickness:4px','text-decoration-thickness:2px')
S('background:var(--color-sun) url','background:var(--color-sun-2) url')
S('background:var(--color-ink)!important;color:var(--color-paper)!important;box-shadow:none','background:var(--color-accent)!important;color:var(--color-paper)!important;box-shadow:none')
S('background:var(--color-sun)!important;color:var(--color-ink)!important;font:600 1.25rem/1.1','background:var(--color-paper)!important;color:var(--color-ink)!important;font:600 1.125rem/1.1')
S('font:600 1.1875rem/1.1 var(--font-display)','font:600 1.125rem/1.1 var(--font-display)');S('3px solid','1px solid');S('border:2px solid var(--color-muted)','border:1px solid var(--color-muted)')
r=re.sub(r'background-color:var\(--color-plaid\)!important;background-image:.*?!important\}','background:var(--color-paper-3)!important}',r)
S('.tsm-yes{background:var(--color-mint)!important}','.tsm-yes{background:var(--color-paper-3)!important}');S('.tsm-no{background:var(--color-paper-3)!important}','.tsm-no{background:var(--color-paper)!important;box-shadow:inset 0 0 0 1px var(--color-rule)!important}')
S('.kt-blocks-info-box-link-wrap{border:0!important','.kt-blocks-info-box-link-wrap{border:1px solid var(--color-rule)!important');S('background:var(--color-paper-2)!important;padding:40px','background:var(--color-paper)!important;padding:40px')
S('50% 0/92% no-repeat','50% 100%/106% no-repeat');S('/* contents, tables','''/* verdict, laid out by tag.js */
R .kt-blocks-info-box-text .tsm-rate{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:1px;margin:8px 0 28px;border-radius:16px;overflow:hidden;background:var(--color-rule);border:1px solid var(--color-rule)}
R .kt-blocks-info-box-text .tsm-rate>span{display:flex;flex-direction:column-reverse;justify-content:flex-end;gap:6px;padding:18px 20px;background:var(--color-paper);font-size:1rem;line-height:1.25;color:var(--color-ink-2)}
R .kt-blocks-info-box-text .tsm-rate b{font-size:2rem;font-weight:600;line-height:1;letter-spacing:-.03em;color:var(--color-ink)}
R .kt-blocks-info-box-text .tsm-rate>span:first-child{background:var(--color-paper-3)}
R .kt-blocks-info-box-text .tsm-bit{display:block;margin:0 0 22px}
R .kt-blocks-info-box-text .tsm-bit>strong:first-child:not(:only-child){display:inline-block;margin-bottom:4px;font-weight:600;font-size:1.25rem;letter-spacing:-.015em}
/* contents, tables''')
S('left:84px;top:-22px','left:90px;top:-22px')
r=r.replace("/* footer */",'''/* v3: light facts card, full column width */
R .entry-content>.kb-row-layout-wrap>.kt-row-column-wrap{max-width:none!important;padding-inline:0!important}
R .entry-content>.kb-row-layout-wrap>.kt-row-column-wrap.kt-has-1-columns>.wp-block-kadence-column>.kt-inside-inner-col:has(>h2){padding-inline:0!important}
R .entry-content .tsm-glance{background:var(--color-paper)!important;color:var(--color-ink)!important;border:1px solid var(--color-rule)!important}
R .entry-content .tsm-glance dt{color:var(--color-ink-2)!important}
R .entry-content .tsm-glance dd{color:var(--color-ink)!important;font-size:1.25rem!important}
R .entry-content .tsm-glance :is(p,li,strong,p a,li a):not(.tsm-glance__go):not(#x){color:var(--color-ink)!important}
R .entry-content .tsm-glance__go{background:var(--color-accent)!important;color:var(--color-accent-ink)!important}
R .entry-content .tsm-glance__go:hover{background:var(--color-accent-2)!important}
R .kt-blocks-info-box-text .tsm-rate i{font-style:normal;font-size:1rem;font-weight:400;letter-spacing:0;color:var(--color-ink-2)}
/* footer */''',1)
open('rvw/review.src.css','w').write(r)
z=open('rvw/build.js').read();z=z.replace('@font-face{font-family:"Baloo 2";font-weight:400 800;font-display:swap;src:url("${F}baloo-2.woff2") format("woff2")}','');open('rvw/build.js','w').write(z)
