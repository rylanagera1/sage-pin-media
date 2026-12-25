// Featured image template, 1200x628: course name on the left, one drawn object per topic on the right. No photo.
const {chromium}=require('playwright');const fs=require('fs');
const ink='oklch(25% .028 170)',gr='oklch(41% .075 166)',soft='oklch(91.5% .016 140)',line='oklch(88% .012 150)';
const L=(w,x='')=>`<i style="width:${w}%;${x}"></i>`;
const art={
 transcription:`<div class="wave">${[22,40,64,90,54,100,72,44,84,60,30,52,78,46,24].map(h=>`<b style="height:${h}%"></b>`).join('')}</div><div class=sheet style="top:250px">${[['0:01',78],['0:04',92],['0:09',60],['0:12',86],['0:17',70]].map(([t,w])=>`<div class=r><em>${t}</em>${L(w)}</div>`).join('')}</div>`,
 proofreading:`<div class=sheet style="top:96px;height:600px;padding-top:56px">${[92,84,96,58,90,76,94].map((w,i)=>`<div class=r>${L(w,i==1||i==4?'position:relative':'')}${i==1||i==4?'<u style="left:'+(i==1?46:18)+'%"></u>':''}</div>`).join('')}</div><svg class=pen viewBox="0 0 60 330"><rect x="8" y="0" width="44" height="34" rx="12" fill="${soft}" stroke="#fff" stroke-width="0"/><rect x="8" y="26" width="44" height="222" fill="${gr}"/><path d="M8 248h44L30 318Z" fill="oklch(90% .02 90)"/><path d="M22 292h16L30 318Z" fill="${ink}"/></svg>`};
const h=(n,k)=>`<style>@font-face{font-family:A;font-weight:100 800;src:url(data:font/woff2;base64,${fs.readFileSync('build/fonts/anek-latin.woff2','base64')})}
*{margin:0;box-sizing:border-box}body{width:1200px;height:628px;background:oklch(95.8% .007 130);font-family:A;color:${ink};position:relative;overflow:hidden}
.l{position:absolute;left:72px;top:0;height:628px;width:600px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start}
h1{font-size:108px;font-weight:600;letter-spacing:-.04em;line-height:.96}p{font-size:46px;font-weight:500;letter-spacing:-.02em;color:${gr};margin-top:26px}
.c{position:absolute;right:-60px;top:24px;width:640px;height:640px;border-radius:50%;background:${soft}}
.sheet{position:absolute;right:88px;width:400px;height:460px;background:#fff;border-radius:28px;padding:44px 40px;transform:rotate(-4deg);box-shadow:0 24px 50px -24px oklch(25% .03 170/.3)}
.r{display:flex;align-items:center;gap:20px;height:28px;margin-bottom:28px;position:relative}.r em{font-style:normal;font-size:24px;font-weight:500;color:${gr};width:52px;flex:none}.r i{height:14px;border-radius:7px;background:${line}}
.r u{position:absolute;width:32%;height:34px;border:5px solid oklch(58% .15 35);border-radius:50%;top:-3px;transform:rotate(-3deg)}
.wave{position:absolute;right:56px;top:84px;width:464px;height:190px;padding:36px 40px;background:${gr};border-radius:36px;display:flex;align-items:center;justify-content:space-between;z-index:2;box-shadow:0 24px 50px -24px oklch(25% .03 170/.5)}.wave b{width:11px;border-radius:6px;background:#fff}
.pen{position:absolute;right:128px;top:250px;width:62px;transform:rotate(32deg);z-index:2}</style><div class=c></div>${art[k]}<div class=l><h1>${n}</h1><p>Course review</p></div>`;
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:628}});
for(const [f,n,k] of [['ta','Transcribe Anywhere','transcription'],['pa','Proofread Anywhere','proofreading']]){await p.setContent(h(n,k));await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:`shots/fi2_${f}.png`})}await b.close()})()
