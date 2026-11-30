/* Ardıl Merdiveni — "Her olayın bir ardı vardır. Her ardın bir hikmeti. Her hikmetin bir kaynağı. O kaynak, birdir."
   Dört cümle, dört hâl: dağınık olaylar → onları bağlayan ardlar → ardların düzeni (hikmet) → tek ışık (kaynak).
   Kaydırma sahneyi sürer; bölüm sabit kalır. Canvas2D, bağımlılık yok. Kanon iddiası taşımaz: yalnızca omurga cümlesini gösterir. */
(function(){
'use strict';
var D=document,W=window,EN0=false;try{EN0=localStorage.getItem('qlang')==='en'}catch(e){}
var sec=D.getElementById('ard');
if(!sec){var hero=D.querySelector('.hero'),oz=D.querySelector('.ozet');if(!hero||!oz)return;sec=buildBook(hero,oz);if(!sec)return}
var cv=D.getElementById('ardc'),cx=cv.getContext&&cv.getContext('2d');if(!cx)return;
var ACC=[150,190,255],RM=false,LOW=false,EN=false;
try{var nb=D.querySelector('.neb'),av=nb&&getComputedStyle(nb).getPropertyValue('--a').trim(),am=/^#?([0-9a-f]{6})$/i.exec(av||'');if(am&&D.querySelector('.ard-book')){var an0=parseInt(am[1],16);ACC=[an0>>16&255,an0>>8&255,an0&255].map(function(v){return Math.round(v+(255-v)*.35)})}}catch(e){}
try{RM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
LOW=(navigator.hardwareConcurrency||8)<=2||(navigator.deviceMemory||8)<=2||/Tizen|Web0S|SMART-?TV|Android TV/i.test(navigator.userAgent);
try{EN=localStorage.getItem('qlang')==='en'}catch(e){}
var N=LOW?170:360,C=8,K=Math.floor(N/C);N=C*K;
/* tohumlu rastgele: sahne her açılışta aynı görünsün */
var sd=20261130;function rnd(){sd=(sd*1664525+1013904223)>>>0;return sd/4294967296}
var L=[[],[],[],[]],SZ=[],i,j,k,c;
for(i=0;i<N;i++){SZ.push(.55+rnd()*.9)}
/* 0 · olay: dağınık */
for(i=0;i<N;i++){var a=rnd()*6.2832,r=Math.sqrt(rnd())*1.12;L[0].push([Math.cos(a)*r*1.18,Math.sin(a)*r*.86])}
/* 1 · ard: sekiz zincir, kendi nedenine doğru sarmal */
for(c=0;c<C;c++)for(k=0;k<K;k++){var t=(k+1)/K,an=c*6.2832/C+t*1.7,rr=.07+.98*t;L[1][c*K+k]=[Math.cos(an)*rr*1.18+(rnd()-.5)*.02,Math.sin(an)*rr*.86+(rnd()-.5)*.02]}
/* 2 · hikmet: eş merkezli düzen */
var R=9,w=[],ws=0,rad=[];for(j=0;j<R;j++){rad[j]=.13+j*.108;w[j]=rad[j];ws+=w[j]}
var cnt=[],tot=0;for(j=0;j<R;j++){cnt[j]=Math.floor(N*w[j]/ws);tot+=cnt[j]}cnt[R-1]+=N-tot;
var ringOf=[],idxIn=[];i=0;for(j=0;j<R;j++){for(k=0;k<cnt[j];k++){var an2=k*6.2832/cnt[j]+j*.31;L[2][i]=[Math.cos(an2)*rad[j]*1.18,Math.sin(an2)*rad[j]*.86];ringOf[i]=j;idxIn[i]=k;i++}}
/* 3 · kaynak: tek nokta */
for(i=0;i<N;i++){var a3=rnd()*6.2832,r3=.045*Math.sqrt(rnd());L[3].push([Math.cos(a3)*r3,Math.sin(a3)*r3*.8])}
/* bağlantılar */
var LA=[],LB=[];
for(c=0;c<C;c++)for(k=0;k<K-1;k++)LA.push([c*K+k,c*K+k+1]);
var ringStart=[],s0=0;for(j=0;j<R;j++){ringStart[j]=s0;s0+=cnt[j]}
for(i=0;i<N;i++){j=ringOf[i];var nx=ringStart[j]+(idxIn[i]+1)%cnt[j];LB.push([i,nx]);if(j<R-1&&idxIn[i]%2===0){var m=Math.round(idxIn[i]/cnt[j]*cnt[j+1])%cnt[j+1];LB.push([i,ringStart[j+1]+m]);}}
/* ölçü */
var w0=0,h0=0,dpr=1,U=1,ox=0,oy=0,px=0,py=0,tx=0,ty=0;
function size(){dpr=Math.min(W.devicePixelRatio||1,LOW?1:2);w0=cv.clientWidth;h0=cv.clientHeight;cv.width=Math.round(w0*dpr);cv.height=Math.round(h0*dpr);
 var nar=w0<700;U=Math.min(w0*(nar?.36:.38),h0*(nar?.24:.31));ox=w0/2;oy=h0*(nar?.30:.36);cx.setTransform(dpr,0,0,dpr,0,0)}
size();addEventListener('resize',size);
if(!LOW)addEventListener('mousemove',function(e){tx=(e.clientX/w0-.5);ty=(e.clientY/h0-.5)},{passive:true});
/* kaydırma → sahne konumu s ∈ [0,3] */
var sp=0,target=0,vis=true,last=-1;
function prog(){var r=sec.getBoundingClientRect(),span=sec.offsetHeight-W.innerHeight;if(span<=0)return 0;return Math.max(0,Math.min(1,-r.top/span))}
function sm(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
function stageOf(p){var t=p*3,i0=Math.min(2,Math.floor(t)),f=t-i0;return i0+(RM?(f>.5?1:0):sm((f-.28)/.44))}
var lines=D.querySelectorAll('.ard-l'),dots=D.querySelectorAll('.ard-n button'),doors=D.getElementById('ard-doors');
function ui(){var n=Math.round(sp);if(n===last)return;last=n;
 for(var q=0;q<lines.length;q++){if(q===n)lines[q].classList.add('on');else lines[q].classList.remove('on')}
 for(q=0;q<dots.length;q++){dots[q].className=q===n?'on':'';dots[q].setAttribute('aria-current',q===n?'true':'false')}
 if(doors)doors.className=n===3?'on':'';
 try{var Y=JSON.parse(localStorage.getItem('qyol')||'null')||{};if((Y.ard||0)<n){Y.ard=n;localStorage.setItem('qyol',JSON.stringify(Y))}}catch(e){}}
/* çizim */
var T0=0;
function mix(a,b,t){return a+(b-a)*t}
function frame(ts){
 if(!vis){requestAnimationFrame(frame);return}
 if(LOW&&ts-T0<33){requestAnimationFrame(frame);return}T0=ts;
 if(cv.clientWidth!==w0||cv.clientHeight!==h0)size();
 target=stageOf(prog());sp+=(target-sp)*(RM?1:.12);if(Math.abs(target-sp)<.0005)sp=target;ui();
 px+=(tx-px)*.05;py+=(ty-py)*.05;
 var i0=Math.min(2,Math.floor(sp)),f=sp-i0,A=L[i0],B=L[i0+1],tt=ts*.001;
 cx.clearRect(0,0,w0,h0);
 var calm=1-sp/3,col=[mix(ACC[0],236,sp/3),mix(ACC[1],186,sp/3),mix(ACC[2],82,sp/3)];
 var X=new Array(N),Yy=new Array(N);
 for(i=0;i<N;i++){var x=mix(A[i][0],B[i][0],f),y=mix(A[i][1],B[i][1],f);
  var wob=RM?0:(.012*calm+.0025)*1;x+=Math.sin(tt*.7+i*1.7)*wob;y+=Math.cos(tt*.6+i*2.3)*wob;
  var par=(1-SZ[i]*.3);X[i]=ox+x*U-px*26*par;Yy[i]=oy+y*U-py*18*par}
 /* bağlantılar */
 var wa=Math.max(0,1-Math.abs(sp-1)),wb=Math.max(0,1-Math.abs(sp-2));
 cx.lineWidth=1;
 if(wa>.01){cx.strokeStyle='rgba(235,200,120,'+(wa*.26)+')';cx.beginPath();for(i=0;i<LA.length;i++){cx.moveTo(X[LA[i][0]],Yy[LA[i][0]]);cx.lineTo(X[LA[i][1]],Yy[LA[i][1]])}cx.stroke()}
 if(wb>.01){cx.strokeStyle='rgba(235,200,120,'+(wb*.22)+')';cx.beginPath();for(i=0;i<LB.length;i++){cx.moveTo(X[LB[i][0]],Yy[LB[i][0]]);cx.lineTo(X[LB[i][1]],Yy[LB[i][1]])}cx.stroke()}
 /* kaynak ışıltısı */
 var core=Math.max(0,sp-2);
 if(core>.02){var pul=1+(RM?0:Math.sin(tt*1.3)*.08),gr=U*(.12+.5*core)*pul,g=cx.createRadialGradient(ox-px*26,oy-py*18,0,ox-px*26,oy-py*18,gr);
  g.addColorStop(0,'rgba(255,240,200,'+(.85*core)+')');g.addColorStop(.25,'rgba(232,184,75,'+(.35*core)+')');g.addColorStop(1,'rgba(232,184,75,0)');cx.fillStyle=g;cx.fillRect(ox-gr-30,oy-gr-30,gr*2+60,gr*2+60)}
 /* noktalar */
 for(i=0;i<N;i++){var s=SZ[i]*(1+core*.6)*(sp<.5?1.15:1),a=.55+.45*(RM?1:Math.sin(tt*1.1+i));
  cx.fillStyle='rgba('+(col[0]|0)+','+(col[1]|0)+','+(col[2]|0)+','+(a*(.55+.45*SZ[i]/1.45))+')';
  cx.beginPath();cx.arc(X[i],Yy[i],s*1.6,0,6.2832);cx.fill()}
 requestAnimationFrame(frame)}
new IntersectionObserver(function(es){vis=es[0].isIntersecting},{threshold:0}).observe(sec);
/* gezinti: noktalar → ilgili hâle kaydır */
function go(n){var span=sec.offsetHeight-W.innerHeight,top=sec.getBoundingClientRect().top+W.scrollY;W.scrollTo({top:top+span*(n/3)+(n===0?0:2),behavior:RM?'auto':'smooth'})}
for(i=0;i<dots.length;i++)(function(n){dots[n].addEventListener('click',function(){go(n)})})(i);
D.addEventListener('keydown',function(e){var r=sec.getBoundingClientRect();if(r.top>H()||r.bottom<0)return;
 if(e.key==='ArrowDown'&&last<3&&r.top<=0&&r.bottom>W.innerHeight){e.preventDefault();go(last+1)}else if(e.key==='ArrowUp'&&last>0&&r.top<=0&&r.bottom>W.innerHeight){e.preventDefault();go(last-1)}});
function H(){return W.innerHeight}
/* kapılar: niyet (yolculuk rotası) — satır içi, açılışı bölen pencere yok */
var NIYET=[['okur',EN?'Reader':'Okur',EN?'I want to read the story':'Hikâyeyi okumak istiyorum','#kitaplar'],
 ['gezgin',EN?'Traveller':'Gezgin',EN?'I want to explore the map':'Haritada gezmek istiyorum','../galaksi/index.html'],
 ['bilim',EN?'Science lover':'Bilimsever',EN?'I want to see what lies behind events':'Olayın ardını görmek istiyorum','frekans.html'],
 ['avci',EN?'Story hunter':'Hikâye Avcısı',EN?'I want to follow the concepts':'Kavramların izini sürmek istiyorum','kavramlar.html']];
var dh=D.getElementById('ard-doors-g');
if(dh){dh.innerHTML=NIYET.map(function(n){return'<button data-k="'+n[0]+'" aria-label="'+n[1]+': '+n[2]+'"><b>'+n[1]+'</b><span>'+n[2]+'</span></button>'}).join('');
 dh.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('button');if(!b)return;var k=b.getAttribute('data-k'),n;for(var q=0;q<NIYET.length;q++)if(NIYET[q][0]===k)n=NIYET[q];if(!n)return;
  try{var Y=JSON.parse(localStorage.getItem('qyol')||'null')||{kitap:[]};Y.niyet=k;delete Y.atla;localStorage.setItem('qyol',JSON.stringify(Y))}catch(e2){}
  try{D.dispatchEvent(new CustomEvent('qyol'))}catch(e3){}
  if(n[3].charAt(0)==='#'){var t=D.querySelector(n[3]);if(t)t.scrollIntoView({behavior:RM?'auto':'smooth'})}else location.href=n[3]})}
sp=stageOf(prog());ui();requestAnimationFrame(frame);

/* kitap sayfası: sayfanın kendi metinlerinden (kanon dışı hiçbir şey eklemeden) dört hâllik sahne kurar */
function buildBook(hero,oz){
 var hook=D.querySelector('.hero .hook'),p1=oz.querySelector('p'),ul=D.querySelector('ul.icerik'),ps=oz.querySelectorAll('p');
 if(!hook||!p1)return null;
 if(!D.querySelector('link[href="ard.css"]')){var l=D.createElement('link');l.rel='stylesheet';l.href='ard.css';D.head.appendChild(l)}
 D.documentElement.className+=' ardjs';
 var T=function(a,b){return EN0?b:a};
 var s=D.createElement('section');s.id='ard';s.className='ard-book';s.setAttribute('aria-label',T('Kitabın merdiveni','The book\u2019s ladder'));
 s.innerHTML='<div class="ard-pin"><canvas id="ardc" aria-hidden="true"></canvas><div class="ard-t"></div><nav class="ard-n" aria-label="'+T('Merdiven','Ladder')+'"><button class="on">'+T('Olay','Event')+'</button><button>'+T('Ard','Cause')+'</button><button>'+T('Hikmet','Meaning')+'</button><button>'+T('Kaynak','Source')+'</button></nav><div id="ard-doors"><p>'+T('Hangi kapıdan girersen gir, aynı kaynağa çıkar.','Whichever door you enter, you reach the same source.')+'</p><div class="cta-w"></div></div></div>';
 var t=s.querySelector('.ard-t');
 function plain(n){var c=n.cloneNode(true);c.removeAttribute('class');c.style.margin='0';return c}
 function ln(cls,node){var d=D.createElement('div');d.className='ard-l '+cls;if(node)d.appendChild(node);t.appendChild(d)}
 ln('long hk on',plain(hook));
 ln('long',plain(p1));
 if(ul){var u=ul.cloneNode(true);u.removeAttribute('class');ln('long',u)}else if(ps[1])ln('long',plain(ps[1]));else ln('long',null);
 ln('',null);t.lastChild.innerHTML=T('O kaynak, <b>birdir</b>.','The source is <b>one</b>.');t.lastChild.style.color='var(--g)';
 var cw=D.querySelector('.cta-w'),dc=s.querySelector('#ard-doors .cta-w');
 if(cw){var as=cw.querySelectorAll('a');for(var q=0;q<as.length;q++)dc.appendChild(as[q].cloneNode(true))}
 hero.parentNode.insertBefore(s,hero.nextSibling);return s}
})();
