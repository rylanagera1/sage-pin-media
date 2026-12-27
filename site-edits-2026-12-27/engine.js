/* Block-aware text edits for WordPress raw content. Same file runs in node (tests) and in the editor. */
(function(g){
const norm=s=>s.replace(/[\u2018\u2019\u201b\u2032]/g,"'").replace(/[\u201c\u201d\u2033]/g,'"').replace(/[\u2013\u2014]/g,'-').replace(/\u2026/g,'...').replace(/\*/g,'').replace(/[\s\u00a0\u200b\ufe0f]+/g,'');
const ENT={amp:'&',lt:'<',gt:'>',quot:'"',nbsp:' ',rsquo:"'",lsquo:"'",ldquo:'"',rdquo:'"',ndash:'-',mdash:'-',hellip:'...'};
const dec=e=>{const m=e.match(/^&(#x?)?([\da-z]+);$/i);if(!m)return e;if(m[1])return String.fromCodePoint(parseInt(m[2],m[1].length>1?16:10));return m[2] in ENT?ENT[m[2]]:e;};
function parse(raw){
  const re=/<!--\s+(\/)?wp:([a-z][a-z0-9_-]*(?:\/[a-z][a-z0-9_-]*)?)\s+(?:(\{[\s\S]*?\})\s+)?(\/)?-->/g;
  const root={name:'root',start:0,is:0,ie:raw.length,end:raw.length,kids:[],parent:null};let cur=root,m;const all=[];
  while(m=re.exec(raw)){
    if(m[1]){if(cur.parent){cur.ie=m.index;cur.end=re.lastIndex;cur=cur.parent;}}
    else{const n={name:m[2],start:m.index,is:re.lastIndex,kids:[],parent:cur};cur.kids.push(n);all.push(n);
      if(m[4]){n.ie=n.end=re.lastIndex;}else cur=n;}
  }
  if(cur!==root)throw Error('unbalanced '+cur.name);
  return{root,all};
}
function stream(raw){ // visible characters without spaces, each with its place in raw
  const t=[],p=[],q=[];const re=/<!--[\s\S]*?-->|<(?:script|style)[\s\S]*?<\/(?:script|style)>|<[^>]*>|&#?[\da-z]+;|[\s\S]/gi;let m;
  while(m=re.exec(raw)){const s=m[0];let c;
    if(s.length>1&&s[0]==='<')continue;
    c=s[0]==='&'&&s.length>1?dec(s):s;
    for(const ch of norm(c)){t.push(ch);p.push(m.index);q.push(re.lastIndex);}
  }
  return{t:t.join(''),p,q};
}
const strip=a=>a.replace(/!\[[^\]]*\]\([^)]*\)/g,'').replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/^\s*#+\s+/,'').replace(/^\s*[*-]\s+/,'').replace(/^\s*\d+\.\s+/,'').replace(/^_|_$/g,'').trim();
function il(s){return s.replace(/&(?!#?\w+;)/g,'&amp;').replace(/</g,'&lt;')
  .replace(/\[([^\]]+)\]\(([^)]+)\)/g,(m,t,u)=>{const own=u.includes('thesagemillennial.com')||u[0]==='#';const go=u.includes('/go/');
    return '<a href="'+u+'"'+(go?' target="_blank" rel="noreferrer noopener sponsored nofollow"':own?'':' target="_blank" rel="noreferrer noopener"')+'>'+t+'</a>';})
  .replace(/\*\*\*([^*]+)\*\*\*/g,'<strong><em>$1</em></strong>').replace(/\*\*([^*]+)\*\*/g,'<strong>$1</strong>').replace(/(^|[\s(])\*([^*]+)\*(?=$|[\s).,])/g,'$1<em>$2</em>').replace(/(^|\s)_([^_]+)_(?=$|[\s.,])/g,'$1<em>$2</em>');}
const slug=s=>s.replace(/\*/g,'').toLowerCase().replace(/['\u2019]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
let CTX=null,anc='';
function page(raw,md,html){const T=parse(raw),c=T.all.find(n=>/column$/.test(n.name));CTX={raw,html:html||{}};anc='';try{const b=join(blocks(md));const lead=raw.slice(c.is,c.ie).match(/^[^<]*(?:<style[\s\S]*?<\/style>)?\s*<div[\s\S]*?(?=<!-- wp:)/)[0];const tail=raw.slice(c.ie-40,c.ie).match(/(?:\s*<\/div>)+\s*$/)[0];const out=raw.slice(0,c.is)+lead+b+tail+raw.slice(c.ie);parse(out);return out;}finally{CTX=null;}}
function blocks(md){const out=[];const L=md.trim().split('\n');let i=0;
  const isL=x=>/^\s*[*-] /.test(x),isO=x=>/^\s*\d+\. /.test(x),isH=x=>/^#{2,6} /.test(x),isT=x=>/^\|/.test(x);
  while(i<L.length){const x=L[i];
    if(!x.trim()){i++;continue;}
    const mm=x.match(/^<a id="([^"]+)"><\/a>$/);if(mm){anc=mm[1];i++;continue;}
    const kk=x.match(/^\{\{(\w+)(?::([\w\/-]+))?(?::(\d+))?\}\}$/);
    if(kk){i++;if(!CTX)throw Error('no page for '+x);if(kk[1]==='REF')out.push({k:'x',h:'<!-- wp:block {"ref":'+kk[2]+'} /-->'});
      else if(kk[1]==='KEEP'){const n=parse(CTX.raw).all.filter(n=>n.name===kk[2])[+(kk[3]||0)];if(!n)throw Error('nothing to keep: '+x);out.push({k:'x',h:CTX.raw.slice(n.start,n.end)});}
      else if(kk[1]==='HTML')out.push({k:'x',h:'<!-- wp:html -->\n'+CTX.html[kk[2]]+'\n<!-- /wp:html -->'});else throw Error(x);continue;}
    const cta=CTX&&x.match(/^\[\**((?:Start|Watch)[^\]]*?)\**\]\((https:\/\/thesagemillennial\.com\/go\/[^)]+)\)$/);
    if(cta){i++;out.push({k:'x',h:'<!-- wp:buttons {"className":"sm-sa-cta"} -->\n<div class="wp-block-buttons sm-sa-cta"><!-- wp:button -->\n<div class="wp-block-button"><a class="wp-block-button__link wp-element-button" href="'+cta[2]+'" target="_blank" rel="noopener nofollow sponsored">'+cta[1]+'</a></div>\n<!-- /wp:button --></div>\n<!-- /wp:buttons -->'});continue;}
    if(/^> /.test(x)){const it=[];while(i<L.length&&/^>/.test(L[i])){it.push(L[i].replace(/^> ?/,''));i++;}out.push({k:'x',h:'<!-- wp:quote -->\n<blockquote class="wp-block-quote"><!-- wp:paragraph -->\n<p>'+il(it.join(' '))+'</p>\n<!-- /wp:paragraph --></blockquote>\n<!-- /wp:quote -->'});continue;}
    if(isH(x)){const n=x.match(/^#+/)[0].length,t=x.replace(/^#+ /,'');
      const at=[];if(n!==2)at.push('"level":'+n);const an=anc;anc='';
      out.push({k:'h',h:'<!-- wp:heading'+(at.length?' {'+at.join()+'}':'')+' -->\n<h'+n+' class="wp-block-heading"'+(an?' id="'+an+'"':'')+'>'+il(t)+'</h'+n+'>\n<!-- /wp:heading -->'});i++;}
    else if(isL(x)||isO(x)){const o=isO(x),st=o?+x.match(/\d+/)[0]:0,test=o?isO:isL,it=[];while(i<L.length&&test(L[i])){it.push(L[i].replace(/^\s*([*-]|\d+\.) /,''));i++;}
      const li=it.map(y=>'<!-- wp:list-item -->\n<li>'+il(y)+'</li>\n<!-- /wp:list-item -->');
      out.push({k:'l',li,h:'<!-- wp:list'+(o?(st>1?' {"ordered":true,"start":'+st+'}':' {"ordered":true}'):'')+' -->\n<'+(o?'ol'+(st>1?' start="'+st+'"':''):'ul')+' class="wp-block-list">'+li.join('\n\n')+'</'+(o?'ol':'ul')+'>\n<!-- /wp:list -->'});}
    else if(isT(x)){const r=[];while(i<L.length&&isT(L[i])){r.push(L[i].trim().replace(/^\|\s?|\s?\|$/g,'').split(/\s*\|\s*/).map(c=>c.trim()));i++;}
      const b=r.slice(2);b.forEach(y=>{if(y.length!==r[0].length)throw Error('table row '+y.join('|'));});
      out.push({k:'t',h:'<!-- wp:table {"hasFixedLayout":false} -->\n<figure class="wp-block-table"><table><thead><tr>'+r[0].map(c=>'<th>'+il(c)+'</th>').join('')+'</tr></thead><tbody>'+b.map(y=>'<tr>'+y.map(c=>'<td>'+il(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></figure>\n<!-- /wp:table -->'});}
    else{const it=[];while(i<L.length&&L[i].trim()&&!isH(L[i])&&!isL(L[i])&&!isO(L[i])&&!isT(L[i])){it.push(L[i]);i++;}
      const h=il(it.join(' '));out.push({k:'p',i:h,h:'<!-- wp:paragraph -->\n<p>'+h+'</p>\n<!-- /wp:paragraph -->'});}
  }return out;}
const join=b=>b.map(x=>x.h).join('\n\n');
const path=n=>{const a=[];while(n){a.unshift(n);n=n.parent;}return a;};
function at(tree,pos){let n=tree.root;for(;;){const k=n.kids.find(k=>pos>=k.is&&pos<k.ie);if(!k)return n;n=k;}}
function text(raw,a,b){return stream(raw.slice(a,b)).t;}
function find(raw,S,tree,anchor,from){ // -> [first char, last char] indexes in the stream
  const a=norm(strip(anchor));if(!a)throw Error('empty anchor');const head=/^\s*#+\s/.test(anchor);const hits=[];let i=(from||0)-1;
  while((i=S.t.indexOf(a,i+1))>=0)hits.push(i);
  const ok=head?hits.filter(h=>{const n=at(tree,S.p[h]);return /heading/.test(n.name)&&text(raw,n.is,n.ie).startsWith(a);}):hits;
  return{hits:ok.length?ok:hits,exactHead:!head||ok.length>0,len:a.length};
}
function balanced(h){const st=[];const re=/<(\/)?([a-z0-9]+)[^>]*?(\/)?>/gi;let m;while(m=re.exec(h)){const t=m[2].toLowerCase();if(m[3]||/^(br|img|hr|input)$/.test(t))continue;if(m[1]){if(st.pop()!==t)return false;}else st.push(t);}return !st.length;}
function apply(raw,op){
  const S=stream(raw),T=parse(raw),log=[];const nb=blocks(op.md);
  const get=(a,f)=>{const r=find(raw,S,T,a,f);if(!r.hits.length)throw Error('NOT FOUND: '+a.slice(0,90));if(r.hits.length>1)log.push(r.hits.length+' hits: '+a.slice(0,50));if(!r.exactHead)log.push('not a heading: '+a.slice(0,50));return[r.hits[0],r.hits[0]+r.len];};
  if(op.faqEnd){const f=T.all.find(n=>n.name==='smfaq');if(!f)throw Error('no faq');return{raw:raw.slice(0,f.ie)+'\n\n'+join(nb)+'\n'+raw.slice(f.ie),log:['faq end']};}
  if(op.before||op.after){const [s,e]=get(op.before||op.after);let n=at(T,S.p[op.before?s:e-1]);
    // climb out of lists, details of a box and so on
    while(n.parent&&n.parent.name!=='root'&&!/column$|group$|pane$|accordion|^details$|^smfaq$/.test(n.parent.name))n=n.parent;
    if(op.before&&text(raw,n.start,S.p[s]))log.push('text before anchor inside block');
    if(n.name==='root')throw Error('anchor sits outside blocks');
    log.push('in '+path(n).slice(1).map(x=>x.name).join('>'));
    const out=op.before?raw.slice(0,n.start)+join(nb)+'\n\n'+raw.slice(n.start):raw.slice(0,n.end)+'\n\n'+join(nb)+raw.slice(n.end);
    return{raw:out,log};}
  let s,e;
  if(op.old){[s,e]=get(op.old,op.near?get(op.near)[1]:0);}else{s=get(op.from)[0];if(op.to){e=get(op.to,s)[1];}else if(op.untilNode){const u=T.all.find(n=>n.name===op.untilNode&&n.start>S.p[s]);if(!u)throw Error('no node '+op.untilNode);e=S.p.findIndex(p=>p>=u.start);}else{e=get(op.until,s+1)[0];}}
  const A=at(T,S.p[s]),B=at(T,S.p[e-1]);
  const pre=text(raw,A.is,S.p[s]),post=text(raw,S.q[e-1],B.ie);
  const gone=S.t.slice(s,e).length;
  if(!pre&&!post){ // whole blocks
    const pa=path(A),pb=path(B);let d=0;while(d<pa.length-1&&d<pb.length-1&&pa[d+1]===pb[d+1])d++;
    let par=pa[d],x=pa[d+1],y=pb[d+1];
    if(!x){x=y=A;par=A.parent;}
    while(par&&par.name!=='root'&&/list-item|^list$|quote/.test(par.name)&&!(nb.length===1&&nb[0].k==='l')&&!text(raw,par.is,x.start)&&!text(raw,y.end,par.ie)){x=y=par;par=par.parent;}
    if(text(raw,x.is,S.p[s])||text(raw,S.q[e-1],y.ie)){throw Error('range does not end on block edges: '+x.name+'/'+y.name);}
    let ins;
    if(par.name==='list'){if(nb.length===1&&nb[0].k==='l')ins=nb[0].li.join('\n\n');else if(nb.length===1&&nb[0].k==='p')ins='<!-- wp:list-item -->\n<li>'+nb[0].i+'</li>\n<!-- /wp:list-item -->';else throw Error('blocks inside a list');}
    else if(x===y&&/heading/.test(x.name)&&nb.length===1&&(nb[0].k==='p'||nb[0].k==='h')){const h=nb[0].k==='p'?nb[0].i:nb[0].h.match(/<h\d[^>]*>([\s\S]*)<\/h\d>/)[1];const inner=raw.slice(x.is,x.ie).replace(/(<h\d[^>]*>)[\s\S]*(<\/h\d>)/,(m,a,b)=>a+h+b);ins=raw.slice(x.start,x.is)+inner+raw.slice(x.ie,x.end);}
    else if(x===y&&!/^(paragraph|heading|list|table|quote|html)$/.test(x.name)&&!/heading/.test(x.name)&&nb.length===1&&nb[0].k==='p'){const a=S.p[s],b=S.q[e-1];if(!balanced(raw.slice(a,b)))throw Error('unbalanced in '+x.name);return{raw:raw.slice(0,a)+nb[0].i+raw.slice(b),log:log.concat('inside '+x.name),gone};}
    else ins=join(nb);
    log.push('blocks in '+path(par).slice(1).map(z=>z.name).join('>')+' : '+x.name+(x!==y?'..'+y.name:''));
    return{raw:raw.slice(0,x.start)+ins+raw.slice(y.end),log,gone};
  }
  if(A===B&&nb.length===1&&nb[0].k==='p'){let a=S.p[s],b=S.q[e-1];
    if(!balanced(raw.slice(a,b))){const w=raw.slice(a,b);const lead=raw.slice(0,a).match(/(?:<(?:strong|em|a|b)[^>]*>)+$/);if(lead&&balanced(lead[0]+w)){a-=lead[0].length;}else{const tail=raw.slice(b).match(/^(?:<\/(?:strong|em|a|b)>)+/);if(tail&&balanced(w+tail[0]))b+=tail[0].length;else if(lead&&tail&&balanced(lead[0]+w+tail[0])){a-=lead[0].length;b+=tail[0].length;}else throw Error('unbalanced: '+w.slice(0,160));}}
    let ins=nb[0].i;const sp=/\s/.test(raw[b-1])?' ':'';
    log.push('inline in '+A.name);return{raw:raw.slice(0,a)+ins+sp+raw.slice(b),log,gone};}
  if(/^paragraph$/.test(A.name)&&/^(paragraph)$/.test(B.name)&&A.parent===B.parent){ // starts or ends inside a paragraph
    const wrap=h=>'<!-- wp:paragraph -->\n<p>'+h.trim()+'</p>\n<!-- /wp:paragraph -->';
    const ha=raw.slice(A.is,S.p[s]).replace(/^\s*<p[^>]*>/,''),hb=raw.slice(S.q[e-1],B.ie).replace(/<\/p>\s*$/,'');
    if(!balanced(ha)||!balanced(hb))throw Error('partial unbalanced: '+ha.slice(-80)+' || '+hb.slice(0,80));
    const parts=nb.slice();let first='',last='';
    if(pre){if(parts[0]&&parts[0].k==='p'){parts[0]={k:'p',i:ha.trim()+' '+parts[0].i,h:wrap(ha.trim()+' '+parts[0].i)};}else first=wrap(ha)+'\n\n';}
    if(post)last='\n\n'+wrap(hb);
    log.push('partial paragraphs, kept '+pre.length+'/'+post.length);
    return{raw:raw.slice(0,A.start)+first+join(parts)+last+raw.slice(B.end),log,gone};}
  throw Error('cannot do: '+A.name+'('+pre.length+') to '+B.name+'('+post.length+')');
}
// FAQ block: open it into headings and paragraphs, edit, close it again so its hidden data and its text match
const wpj=o=>JSON.stringify(o).replace(/--/g,'\\u002d\\u002d').replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026').replace(/\\"/g,'\\u0022');
function openFaq(raw){const f=parse(raw).all.filter(n=>n.name==='rank-math/faq-block');for(const n of f.reverse()){const a=JSON.parse(raw.slice(n.start,n.is).match(/faq-block\s+(\{[\s\S]*\})\s+-->/)[1]);const w=raw.slice(n.is,n.ie).match(/^\s*<div[^>]*>/)[0];const {questions,...rest}=a;
  raw=raw.slice(0,n.start)+'<!-- wp:smfaq '+wpj({rest,w})+' -->\n'+questions.map(q=>'<!-- wp:heading '+wpj({q})+' -->\n<h3>'+q.title+'</h3>\n<!-- /wp:heading -->\n\n<!-- wp:paragraph -->\n<p>'+q.content+'</p>\n<!-- /wp:paragraph -->').join('\n\n')+'\n<!-- /wp:smfaq -->'+raw.slice(n.end);}return raw;}
function closeFaq(raw){for(;;){const n=parse(raw).all.find(n=>n.name==='smfaq');if(!n)return raw;const a=JSON.parse(raw.slice(n.start,n.is).match(/smfaq\s+(\{[\s\S]*\})\s+-->/)[1]);const Q=[];
  for(const k of n.kids){const inner=raw.slice(k.is,k.ie).trim();if(k.name==='heading'){const m=raw.slice(k.start,k.is).match(/heading\s+(\{[\s\S]*\})\s+-->/);const q=m&&JSON.parse(m[1]).q;const t=inner.replace(/^<h\d[^>]*>|<\/h\d>$/g,'');Q.push(Object.assign({},q||{id:'faq-question-'+(17983560000000+Math.floor(Math.random()*1e7)),visible:true},{title:t,c:[]}));}
    else if(k.name==='paragraph'){Q[Q.length-1].c.push(inner.replace(/^<p[^>]*>|<\/p>$/g,''));}else throw Error('faq holds '+k.name);}
  const qs=Q.map(({c,...q})=>({id:q.id,title:q.title,content:c.join('<br><br>'),visible:q.visible,...Object.fromEntries(Object.entries(q).filter(([k])=>!['id','title','content','visible'].includes(k)))}));
  raw=raw.slice(0,n.start)+'<!-- wp:rank-math/faq-block '+wpj({questions:qs,...a.rest})+' -->\n'+a.w.trim()+qs.filter(q=>q.visible!==false).map(q=>'<div class="rank-math-faq-item"><h3 class="rank-math-question">'+q.title+'</h3><div class="rank-math-answer">'+q.content+'</div></div>').join('')+'</div>\n<!-- /wp:rank-math/faq-block -->'+raw.slice(n.end);}}
function run(raw,ops){const rep=[];const z=closeFaq(openFaq(raw));if(z!==raw){let i=0;while(raw[i]===z[i])i++;rep.push([-1,'faq round trip','WARN differs at '+i+': '+raw.slice(i-20,i+60)+' >> '+z.slice(i-20,i+60)]);}raw=openFaq(raw);ops.forEach((op,i)=>{if(op.node){const n=parse(raw).all.find(n=>n.name===op.node);if(n)raw=raw.slice(0,n.start)+op.raw+raw.slice(n.end);rep.push([i,op.w,n?'node':'ERR node']);return;}if(op.sub){const c=raw.split(op.sub).length-1;const k=op.n===undefined?null:op.n;if(k===null)raw=raw.split(op.sub).join(op.by);else{const q=raw.split(op.sub);if(q.length>k+1)raw=q.slice(0,k+1).join(op.sub)+op.by+q.slice(k+1).join(op.sub);}rep.push([i,op.w,c?'sub '+c:'ERR sub none']);return;}
    if(op.unlink){const re=new RegExp('<a [^>]*href="'+op.unlink+'"[^>]*>([\\s\\S]*?)<\\/a>','g');let c=0;raw=raw.replace(re,(m,t)=>{c++;return t;});rep.push([i,op.w,c?'unlinked '+c:'ERR unlink none']);return;}
    if(op.all){let c=0;const a=op.all,n=norm(strip(a));for(;;){const S=stream(raw);const h=S.t.indexOf(n);if(h<0||c>9)break;const x=S.p[h],y=S.q[h+n.length-1];raw=raw.slice(0,x)+il(op.md)+raw.slice(y);c++;}rep.push([i,op.w,c?'ALL '+c:'ERR not found']);return;}
    try{const r=apply(raw,op);parse(r.raw);raw=r.raw;rep.push([i,op.w,'ok '+r.log.join('; ')+(r.gone?' -'+r.gone:'')]);}catch(e){rep.push([i,op.w,'ERR '+e.message]);}});return{raw:closeFaq(raw),rep};}
const words=raw=>raw.replace(/<!--[\s\S]*?-->|<style[\s\S]*?<\/style>/g,' ').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').split(/\s+/).filter(x=>/\w/.test(x)).length;
g.SM={page,openFaq,closeFaq,at,find,il,run,apply,parse,stream,norm,strip,blocks,join,il,words,text};
})(typeof window!=='undefined'?window:globalThis);
