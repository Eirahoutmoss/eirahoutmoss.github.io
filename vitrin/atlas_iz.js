/* Atlas: keşif sisi — ziyaret ettiğin dünyalar parlar, gitmediklerin sisle örtülür (qlog, yalnızca bu tarayıcıda). Kanon eklemez. */
(function(){
'use strict';
var D=document,EN=false;try{EN=localStorage.getItem('qlang')==='en'}catch(e){}
var T=function(a,b){return EN?b:a};
var L={};try{L=JSON.parse(localStorage.getItem('qlog')||'{}')||{}}catch(e){}
var A=[].slice.call(D.querySelectorAll('article.pl')),bar=D.querySelector('.bar>div'),cnt=D.getElementById('cnt');
if(!A.length||!bar)return;
var css='.pl{transition:opacity .7s,filter .7s}.fog .pl:not(.vz){opacity:.34;filter:saturate(.35)}.fog .pl:not(.vz):hover,.fog .pl:not(.vz):focus-within{opacity:1;filter:none}'
+'.vz h3:after{content:"";display:inline-block;width:8px;height:8px;border-radius:50%;background:#e8b84b;box-shadow:0 0 14px #e8b84b;margin-left:.6em;vertical-align:middle}'
+'.nv{display:none!important}.nvg{display:none!important}#izc{font-size:13px;color:#e8b84b;letter-spacing:.12em;white-space:nowrap}'
+'.bar button.on{border-color:#e8b84b;color:#e8b84b;background:#1a1610}';
var st=D.createElement('style');st.textContent=css;D.head.appendChild(st);
var vis=0;A.forEach(function(a){if(L[a.id]){a.classList.add('vz');vis++}});
var tot=A.filter(function(a){return a.id!=='araf'&&a.id!=='cherqa'}).length;
var c=D.createElement('span');c.id='izc';c.textContent=T('Keşfedilen: ','Explored: ')+Math.min(vis,tot)+' / '+tot;
var bf=D.createElement('button');bf.type='button';bf.textContent=T('Sis','Fog');bf.setAttribute('aria-pressed','false');
var bn=D.createElement('button');bn.type='button';bn.textContent=T('Gitmediklerim','Unvisited');bn.setAttribute('aria-pressed','false');
var br=D.createElement('button');br.type='button';br.textContent=T('Beni bir yere götür','Take me somewhere');
bar.insertBefore(br,bar.children[2]);bar.insertBefore(bn,br);bar.insertBefore(bf,bn);bar.insertBefore(c,bf);
bf.onclick=function(){var on=D.body.classList.toggle('fog');bf.classList.toggle('on',on);bf.setAttribute('aria-pressed',on)};
function groups(){[].forEach.call(D.querySelectorAll('.gx'),function(g){g.classList.toggle('nvg',!g.querySelector('.pl:not(.nv)'))})}
bn.onclick=function(){var on=!bn.classList.contains('on');bn.classList.toggle('on',on);bn.setAttribute('aria-pressed',on);A.forEach(function(a){a.classList.toggle('nv',on&&a.classList.contains('vz'))});groups()};
br.onclick=function(){var c=A.filter(function(a){return !a.classList.contains('vz')&&a.id!=='araf'&&a.id!=='cherqa'});if(!c.length)c=A;var a=c[Math.floor(Math.random()*c.length)];
 a.classList.remove('nv');a.classList.remove('hide');var g=a.closest('.gx');if(g){g.classList.remove('nvg');g.classList.remove('hide')}
 a.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});a.style.outline='1px solid #e8b84b';a.style.outlineOffset='8px';setTimeout(function(){a.style.outline='';a.style.outlineOffset=''},2600)};
})();
