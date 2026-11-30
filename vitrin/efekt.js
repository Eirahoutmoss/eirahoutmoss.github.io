/* Vitrin efekt katmanı — sayfa geçişi, ilerleme çizgisi, imleç ışığı, yazı silmesi, eğim, altın toz, klavye, rastgele keşif.
   Yalnızca görsel; içerik/kanon iddiası taşımaz. prefers-reduced-motion ve düşük donanımda sadeleşir. */
(function(){
'use strict';
var D=document,W=window,RM=false,LOW=false;
try{RM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
LOW=(navigator.hardwareConcurrency||8)<=2||(navigator.deviceMemory||8)<=2;
var LIGHT=!!D.getElementById('sky')||/atlas/.test(location.pathname);   // ana sayfa/atlas: kendi gökyüzü var, ağır katmanlar kapalı
var lang=function(){try{return localStorage.getItem('qlang')||'tr'}catch(e){return 'tr'}};
var css='\
html.qout body{opacity:0;filter:blur(5px);transform:scale(.988);transition:opacity .36s ease,filter .36s ease,transform .36s ease}\
body{animation:qin .9s cubic-bezier(.16,1,.3,1) both}\
@keyframes qin{from{opacity:0;filter:blur(8px)}to{opacity:1;filter:none}}\
#qprog{position:fixed;left:0;top:0;height:2px;width:100%;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,transparent,#e8b84b,#fff1c4);box-shadow:0 0 12px #e8b84b99;z-index:9999;pointer-events:none}\
#qglow{position:fixed;left:0;top:0;width:520px;height:520px;margin:-260px 0 0 -260px;border-radius:50%;pointer-events:none;z-index:3;opacity:0;transition:opacity .6s;background:radial-gradient(closest-side,#e8b84b1c,#e8b84b08 55%,transparent);mix-blend-mode:screen;will-change:transform}\
#qdust{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;opacity:.7}\
.qw{clip-path:inset(0 100% 0 0)}.qw.qwgo{animation:qwipe 1.5s cubic-bezier(.6,0,.2,1) forwards}\
@keyframes qwipe{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 -2% 0 0)}}\
main h1{animation:qin .9s both,qpulse 7s 1s ease-in-out infinite}\
@keyframes qpulse{50%{text-shadow:0 0 90px #e8b84b88,0 0 18px #e8b84b44}}\
.cover,.bk{transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .5s,border-color .5s}\
a.cta{position:relative;overflow:hidden}a.cta:before{content:"";position:absolute;top:0;left:-60%;width:40%;height:100%;background:linear-gradient(100deg,transparent,#ffffff30,transparent);transform:skewX(-18deg);transition:left .8s}a.cta:hover:before{left:130%}\
#qrnd{cursor:pointer;background:none;font-family:inherit}\
:focus-visible{outline:2px solid #e8b84b;outline-offset:3px;border-radius:2px}\
@media(prefers-reduced-motion:reduce){*{animation-duration:.01ms!important;transition-duration:.01ms!important}}';
var st=D.createElement('style');st.textContent=css;D.head.appendChild(st);

/* 1) ilerleme çizgisi */
var pg=D.createElement('div');pg.id='qprog';D.body.appendChild(pg);
function prog(){var h=D.documentElement,m=h.scrollHeight-h.clientHeight;pg.style.transform='scaleX('+(m>0?Math.min(1,W.scrollY/m):0)+')'}
addEventListener('scroll',prog,{passive:true});addEventListener('resize',prog);prog();

/* 2) sayfa çıkış geçişi */
function out(href){if(RM){location.href=href;return}D.documentElement.classList.add('qout');setTimeout(function(){location.href=href},380)}
addEventListener('pageshow',function(){D.documentElement.classList.remove('qout')});
D.addEventListener('click',function(e){
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;
  var h=a.getAttribute('href');
  if(!h||h.charAt(0)==='#'||/^(javascript|mailto|tel):/i.test(h)||a.target&&a.target!=='_self'||a.hasAttribute('download'))return;
  var u;try{u=new URL(a.href,location.href)}catch(x){return}
  if(u.origin!==location.origin||/\.(pdf|epub|mp4|mp3|zip|jpg|png)$/i.test(u.pathname))return;
  if(u.pathname===location.pathname&&u.search===location.search)return;   // aynı sayfa (çapa)
  e.preventDefault();out(u.href);
});

/* 3) yazı silmesi (yazı efekti): alt başlık, giriş, kanca cümle, durum satırları */
if(!RM){
  var wio=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('qwgo');wio.unobserve(en.target)}})},{threshold:.2});
  D.querySelectorAll('.eye,.hook,.sub,.durum,.step').forEach(function(el,i){el.classList.add('qw');el.style.animationDelay=(i%4*.12)+'s';wio.observe(el)});
}

/* 4) imleç ışığı + kart eğimi (yalnız ince imleç) */
var fine=false;try{fine=matchMedia('(pointer:fine)').matches}catch(e){}
if(fine&&!RM&&!LOW){
  var gl=D.createElement('div');gl.id='qglow';D.body.appendChild(gl);var gx=0,gy=0,raf=0;
  addEventListener('mousemove',function(e){gx=e.clientX;gy=e.clientY;gl.style.opacity=1;if(!raf)raf=requestAnimationFrame(function(){raf=0;gl.style.transform='translate('+gx+'px,'+gy+'px)'})},{passive:true});
  D.addEventListener('mouseleave',function(){gl.style.opacity=0});
  var tilt=function(el,base){
    el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      el.style.transform='perspective(900px) rotateX('+(-y*9).toFixed(2)+'deg) rotateY('+(x*11).toFixed(2)+'deg) '+base});
    el.addEventListener('mouseleave',function(){el.style.transform=''});};
  D.querySelectorAll('.cover').forEach(function(el){tilt(el,'')});
  D.querySelectorAll('.bk').forEach(function(el){tilt(el,'translateY(-14px) scale(1.03)')});
}

/* 5) altın toz — kendi gökyüzü olmayan sayfalarda */
if(!LIGHT&&!RM&&!LOW){
  var c=D.createElement('canvas');c.id='qdust';D.body.insertBefore(c,D.body.firstChild);
  var x=c.getContext('2d'),w,h,P=[],N=46;
  var rs=function(){w=c.width=innerWidth;h=c.height=innerHeight};rs();addEventListener('resize',rs);
  for(var i=0;i<N;i++)P.push({x:Math.random(),y:Math.random(),r:.4+Math.random()*1.3,s:.00004+Math.random()*.00012,p:Math.random()*6.28});
  var on=true;D.addEventListener('visibilitychange',function(){on=!D.hidden;if(on)loop()});
  var t0=0;(function loop(t){if(!on)return;x.clearRect(0,0,w,h);
    for(var i=0;i<N;i++){var q=P[i];q.y-=q.s*16;if(q.y<-.02){q.y=1.02;q.x=Math.random()}
      var px=(q.x+Math.sin(t/3000+q.p)*.012)*w,py=q.y*h,a=.12+.28*Math.abs(Math.sin(t/1800+q.p));
      x.beginPath();x.fillStyle='rgba(232,184,75,'+a.toFixed(3)+')';x.arc(px,py,q.r,0,6.283);x.fill()}
    requestAnimationFrame(loop)})(0);
}

/* 6) klavye: ← geri, → sıradaki kitap */
D.addEventListener('keydown',function(e){
  if(e.metaKey||e.ctrlKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||''))return;
  var sel=e.key==='ArrowRight'?'a[data-i18n$="ui.sonraki"]':e.key==='ArrowLeft'?'a.back':null;
  var a=sel&&D.querySelector(sel);if(a){var u=new URL(a.href,location.href);out(u.href)}
});

/* 7) rastgele keşif: ana sayfada "Rastgele bir dünyaya git" */
var cta=D.querySelector('a.cta[href*="galaksi"]');
if(cta&&D.getElementById('sky')){
  var b=D.createElement('a');b.className='cta s';b.id='qrnd';b.href='#';
  b.textContent=lang()==='en'?'Surprise me — a random world':'Rastgele bir dünyaya git';
  cta.parentNode.insertBefore(b,cta.nextSibling);
  b.onclick=function(e){e.preventDefault();e.stopPropagation();
    var go=function(){var P=(W.QUL&&W.QUL.planets||[]).filter(function(p){return p.kind!=='esik'&&p.key});if(!P.length)return;out('../galaksi/index.html?planet='+encodeURIComponent(P[Math.floor(Math.random()*P.length)].key))};
    if(W.QUL)go();else{var s=D.createElement('script');s.src='../galaksi/data.js';s.onload=go;D.head.appendChild(s)}};
}
})();

/* Yolculuk katmanı — niyet kapısı, "Devam et" şeridi, ilerleme (iz) göstergesi. Yalnızca bu tarayıcıda (localStorage 'qyol'); sunucuya hiçbir şey gitmez.
   Kanon iddiası taşımaz: yalnızca mevcut sayfalara yol gösterir. */
(function(){
'use strict';
var D=document,EN=false,path=(location.pathname.split('/').pop()||'index.html');
try{EN=localStorage.getItem('qlang')==='en'}catch(e){}
var T=function(a,b){return EN?b:a};
function get(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var Y=get('qyol')||{};if(!Y.kitap||!Y.kitap.push)Y.kitap=[];
/* kayıt: kitap ve konu sayfaları */
var isBook=/^kitap-/.test(path),isTopic=/^(frekans|kavramlar|zaman)\.html$/.test(path);
if(isBook||isTopic){
  var id=path.replace(/^kitap-|\.html$/g,'');if(isBook&&Y.kitap.indexOf(id)<0)Y.kitap.push(id);
  Y.son={u:path,t:(D.title||path).replace(/\s*[·|—-]\s*Qul Efsaneleri.*$/i,''),at:Date.now()};put('qyol',Y);
}
if(path!=='index.html'||!D.getElementById('kitaplar'))return;
/* ---- ana sayfa ---- */
var NIYET=[
 {k:'okur',a:T('Okur','Reader'),d:T('Hikâyeyi okumak istiyorum','I want to read the story'),u:'#kitaplar'},
 {k:'gezgin',a:T('Gezgin','Traveller'),d:T('Haritada gezmek istiyorum','I want to explore the map'),u:'../galaksi/index.html'},
 {k:'bilim',a:T('Bilimsever','Science lover'),d:T('Olayın ardını görmek istiyorum','I want to see what lies behind events'),u:'frekans.html'},
 {k:'avci',a:T('Hikâye Avcısı','Story hunter'),d:T('Kavramların izini sürmek istiyorum','I want to follow the concepts'),u:'kavramlar.html'}
];
var css='#qyg{position:fixed;inset:0;z-index:900;display:flex;align-items:center;justify-content:center;background:#05050aee;backdrop-filter:blur(6px);padding:5vh 6vw;overflow:auto}'
+'#qyg .b{max-width:760px;width:100%;text-align:center;color:#d8c9a8;font-family:Georgia,serif}'
+'#qyg h2{font-weight:400;font-size:clamp(1.4rem,3.4vw,2.1rem);color:#e8b84b;letter-spacing:.06em;margin-bottom:.6rem}'
+'#qyg p{color:#8f8570;margin-bottom:2rem}'
+'#qyg .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:1rem}'
+'#qyg button.n{font:inherit;color:#e6dbc2;background:#0e0c14;border:1px solid #6b5d4288;padding:1.1rem 1rem;cursor:pointer;text-align:left}'
+'#qyg button.n b{display:block;color:#e8b84b;font-weight:400;letter-spacing:.14em;text-transform:uppercase;font-size:.78rem;margin-bottom:.4rem}'
+'#qyg button.n:hover,#qyg button.n:focus-visible{border-color:#e8b84b;background:#1a1610}'
+'#qyg button.s{margin-top:1.8rem;background:none;border:0;color:#8f8570;font:inherit;font-size:.8rem;letter-spacing:.2em;text-transform:uppercase;cursor:pointer;text-decoration:underline}'
+'#yolculuk{position:relative;z-index:2;max-width:880px;margin:14vh auto 0;padding:0 6vw;font-family:Georgia,serif;color:#d8c9a8}'
+'#yolculuk .k{font-size:.7rem;letter-spacing:.42em;text-transform:uppercase;color:#e8b84b;margin-bottom:1.4rem}'
+'#yolculuk .r1{margin:.5rem 0;color:#cfc2a3}#yolculuk a{color:#e8b84b}'
+'#yolculuk .pb{height:6px;background:#1b1812;border:1px solid #6b5d4244;margin:1rem 0 .4rem}#yolculuk .pb i{display:block;height:100%;background:linear-gradient(90deg,#8a6a22,#e8b84b)}'
+'#yolculuk small{color:#8f8570;display:block;margin-top:.4rem}#yolculuk button{font:inherit;background:none;border:0;color:#8f8570;text-decoration:underline;cursor:pointer;padding:0}'
+'.bk.qok{box-shadow:inset 0 -4px 0 #e8b84b}';
var st=D.createElement('style');st.textContent=css;D.head.appendChild(st);
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
function nfind(k){for(var i=0;i<NIYET.length;i++)if(NIYET[i].k===k)return NIYET[i]}
function gate(){
  var g=D.createElement('div');g.id='qyg';g.setAttribute('role','dialog');g.setAttribute('aria-modal','true');g.setAttribute('aria-label',T('Yolculuğa başla','Begin the journey'));
  g.innerHTML='<div class="b"><h2>'+T('Hangi kapıdan gireceksin?','Which door will you take?')+'</h2><p>'+T('Seçimin yalnızca bu tarayıcıda saklanır; istediğin an değiştirebilirsin.','Your choice stays in this browser only; change it any time.')+'</p><div class="g">'
   +NIYET.map(function(n){return'<button class="n" data-k="'+n.k+'"><b>'+esc(n.a)+'</b>'+esc(n.d)+'</button>'}).join('')+'</div><button class="s" data-k="">'+T('Şimdilik atla','Skip for now')+'</button></div>';
  D.body.appendChild(g);
  function close(){if(g.parentNode)g.parentNode.removeChild(g)}
  g.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;var k=b.getAttribute('data-k');
    if(k){Y.niyet=k;delete Y.atla}else Y.atla=1;put('qyol',Y);close();panel();
    var n=k&&nfind(k);if(n){if(n.u.charAt(0)==='#'){var t=D.querySelector(n.u);if(t)t.scrollIntoView({behavior:'smooth'})}else location.href=n.u}});
  g.addEventListener('keydown',function(e){if(e.key==='Escape'){Y.atla=1;put('qyol',Y);close()}});
  var f=g.querySelector('button.n');if(f)f.focus();
}
function panel(){
  var old=D.getElementById('yolculuk');if(old)old.parentNode.removeChild(old);
  var books=D.querySelectorAll('.books a.bk'),tot=books.length,ok=0,i;
  for(i=0;i<books.length;i++){var h=books[i].getAttribute('href')||'',id=h.replace(/^kitap-|\.html$/g,'');if(Y.kitap.indexOf(id)>=0){books[i].className+=' qok';ok++}}
  var W=get('qlog')||{},w=0,k;for(k in W)if(W.hasOwnProperty(k))w++;if(w>95)w=95;
  var n=Y.niyet&&nfind(Y.niyet),has=Y.son||w||ok;
  var sec=D.createElement('section');sec.id='yolculuk';
  var h='<div class="k">'+T('Yolculuğun','Your journey')+'</div>';
  if(n)h+='<div class="r1">'+T('Rotan: ','Your route: ')+'<b>'+esc(n.a)+'</b> · <a href="#" id="qyn">'+T('değiştir','change')+'</a></div>';
  else h+='<div class="r1"><a href="#" id="qyn">'+T('Hangi kapıdan gireceğini seç','Choose your door')+'</a></div>';
  if(Y.son)h+='<div class="r1">'+T('Devam et: ','Continue: ')+'<a href="'+esc(Y.son.u)+'">'+esc(Y.son.t)+'</a></div>';
  var base=1,sum=base+ok+w,all=base+tot+95;   // ilk adım ("yolculuğa başladın") baştan sayılır
  h+='<div class="pb" role="progressbar" aria-valuemin="0" aria-valuemax="'+all+'" aria-valuenow="'+sum+'"><i style="width:'+Math.round(sum/all*100)+'%"></i></div>'
   +'<div class="r1">'+T('Bıraktığın iz: ','Your trace: ')+'<b>'+sum+' / '+all+'</b> · '+ok+' / '+tot+T(' kitap kapısı',' book doors')+' · '+w+' / 95'+T(' dünya',' worlds')+'</div>'
   +'<div class="r1"><a href="zaman.html">'+T('Evren Zaman Çizgisi','Universe timeline')+'</a></div>'
   +'<small>'+T('Bu iz yalnızca bu tarayıcıda saklanır; çerez ve izleme yoktur.','This trace stays in this browser only; no cookies, no tracking.')+(has?' <button id="qyr">'+T('Sıfırla','Reset')+'</button>':'')+'</small>';
  sec.innerHTML=h;var ref=D.getElementById('kitaplar');ref.parentNode.insertBefore(sec,ref);
  var a=D.getElementById('qyn');if(a)a.addEventListener('click',function(e){e.preventDefault();gate()});
  var r=D.getElementById('qyr');if(r)r.addEventListener('click',function(){Y={kitap:[]};put('qyol',Y);location.reload()});
}
panel();
if(!Y.niyet&&!Y.atla&&!/#/.test(location.hash)&&!/[?&]nogate/.test(location.search))setTimeout(gate,900);
})();
