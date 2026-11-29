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
