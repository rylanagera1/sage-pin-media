const {chromium}=require('playwright');const fs=require('fs');const f=fs.readdirSync('build/fonts').find(x=>/anek/i.test(x));
const h=(n,q)=>`<style>@font-face{font-family:A;font-weight:100 800;src:url(data:font/woff2;base64,${fs.readFileSync('build/fonts/'+f,'base64')})}
*{margin:0;box-sizing:border-box}body{width:1200px;height:628px;background:oklch(95.8% .007 130);font-family:A;color:oklch(25% .028 170);position:relative;overflow:hidden}
.l{position:absolute;left:72px;top:0;height:628px;width:640px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
.k{font-size:30px;font-weight:500;color:oklch(41% .075 166)}h1{font-size:104px;font-weight:600;letter-spacing:-.04em;line-height:.98;margin:14px 0 40px}
.b{position:relative;background:#fff;border-radius:36px;padding:22px 40px 20px;font-size:42px;font-weight:500;letter-spacing:-.02em}
.b svg{position:absolute;right:-62px;top:26px;width:70px;height:44px;fill:#fff}
.c{position:absolute;right:-40px;bottom:-190px;width:640px;height:640px;border-radius:50%;background:oklch(91.5% .016 140)}
img{position:absolute;right:20px;bottom:0;width:560px}</style><div class=c></div><img src="data:image/webp;base64,${fs.readFileSync('img/me.webp','base64')}"><div class=l><div class=k>Course review</div><h1>${n}</h1><div class=b>${q}<svg viewBox="0 0 70 44"><path d="M0 0C14 16 40 24 70 22C46 40 20 46 0 40Z"/></svg></div></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:628}});for(const [k,n,q] of [['transcribe-anywhere','Transcribe Anywhere','Is it worth it?'],['copyhour','CopyHour','Is it worth it?']]){await p.setContent(h(n,q));await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`shots/fi_${k}.png`})}
const c=await b.newPage({viewport:{width:1280,height:900}});await b.close()})()
