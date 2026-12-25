(function(){document.querySelectorAll('.single-post .kb-table-of-content-list').forEach(function(l){
var it=[].filter.call(l.children,function(x){return x.tagName==='LI'}),re=/^\s*(\d{1,3})[.)]\s+/,own=it.some(function(x){var a=x.querySelector('a');return a&&re.test(a.textContent)});
it.forEach(function(x,i){var a=x.firstElementChild,m=a&&a.textContent.match(re);if(m){a.textContent=a.textContent.replace(re,'')}
x.setAttribute('data-n',m?m[1]:own?'–':i+1)});
var t=l.parentNode.querySelector('.kb-table-of-contents-title-wrap'),b=t&&t.querySelector('button');if(b)t.addEventListener('click',function(e){if(!b.contains(e.target))b.click()});
if(l.querySelector('ul'))l.classList.add('tsm-nest');if(l.querySelectorAll('li').length>9)l.classList.add('tsm-two')})})();
