const {chromium,devices}=require('playwright');
const circ='oklch(91.5% .016 140)';
const V={A:`#tsm .tsm-hero{position:relative}#tsm .tsm-hero__me,#tsm .tsm-face,#tsm .tsm-face img{pointer-events:none}@media(min-width:62rem) and (max-width:76rem){#tsm .tsm-hero{--g:24px}}
@media(min-width:62rem){#tsm .tsm-hero{grid-template-columns:minmax(0,1.3fr) minmax(0,.9fr)!important;gap:0!important}#tsm .tsm-hero .tsm-bubble{z-index:2}
#tsm .tsm-hero__me{max-width:none!important;width:min(calc(100% - 28px),440px)!important;justify-self:end!important;margin-right:14px;position:relative;z-index:1}
#tsm .tsm-hero .tsm-tail{right:-58px!important;bottom:36%!important;width:80px!important;height:60px!important}
#tsm .tsm-sun{overflow:clip}#tsm .tsm-hero::after{content:"";position:absolute;right:var(--g,56px);bottom:-70px;width:min(37%,440px);aspect-ratio:1;border-radius:50%;background:${circ};z-index:0}}
@media(max-width:61.99rem){#tsm .tsm-hero__me{max-width:300px!important;margin-inline:auto!important;justify-self:center!important}}`,
B:`@media(min-width:62rem){#tsm .tsm-sun{padding-bottom:40px}#tsm .tsm-hero{position:relative;gap:0!important;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr)!important}
#tsm .tsm-hero::before{content:"";position:absolute;inset:32px 0 0;background:#fff;border-radius:32px}
#tsm .tsm-hero .tsm-bubble{background:none!important;z-index:1;margin-block:32px 0!important}#tsm .tsm-hero .tsm-tail{display:none!important}
#tsm .tsm-hero__me{position:relative;z-index:1;max-width:520px!important;width:100%!important;justify-self:center!important;margin-top:56px}
#tsm .tsm-hero::after{content:"";position:absolute;right:0;bottom:0;top:32px;width:45%;border-radius:0 32px 32px 0;background:${circ}}}`};
(async()=>{const b=await chromium.launch({proxy:{server:process.env.HTTPS_PROXY}});
for(const [w,h] of [[1440,800],[1100,760],[390,800]]){const p=await b.newPage({viewport:{width:w,height:h},ignoreHTTPSErrors:true,deviceScaleFactor:w==1440?2:1});await p.goto('https://thesagemillennial.com/',{waitUntil:'load'});
if(w==1440)console.log(await p.evaluate(()=>[...document.querySelectorAll('#tsm img[title]')].map(i=>i.title)));
for(const k of ['A']){const s=await p.addStyleTag({content:V[k]});await p.waitForTimeout(500);await p.screenshot({path:`shots/hero_${k}_${w}.png`});console.log(k,w,await p.evaluate(()=>document.documentElement.scrollWidth));await s.evaluate(e=>e.remove())}}await b.close()})()
