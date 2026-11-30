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
var LA=[],LB=[],SQ=false;
for(c=0;c<C;c++)for(k=0;k<K-1;k++)LA.push([c*K+k,c*K+k+1]);
var ringStart=[],s0=0;for(j=0;j<R;j++){ringStart[j]=s0;s0+=cnt[j]}
for(i=0;i<N;i++){j=ringOf[i];var nx=ringStart[j]+(idxIn[i]+1)%cnt[j];LB.push([i,nx]);if(j<R-1&&idxIn[i]%2===0){var m=Math.round(idxIn[i]/cnt[j]*cnt[j+1])%cnt[j+1];LB.push([i,ringStart[j+1]+m]);}}
/* lehçe: sayfaya göre farklı biçim dili (index: özgün zincir) */
var BD={ana:'agac',suhak:'agac',mo:'agac',ardil:'agac',askerdem:'agac',zaman:'sarmal',as:'sarmal',yb:'sarmal',yitim:'sarmal',anlam:'kristal','2678':'kristal',mimari:'kristal',kaos:'dalga',nefud:'dalga',ao:'dalga'};
var DIAL='zincir';try{var bid0=(location.pathname.split('/').pop()||'').replace(/^kitap-|\.html$/g,'');if(BD[bid0])DIAL=BD[bid0];var qm=/[?&]ard=(\w+)/.exec(location.search);if(qm)DIAL=qm[1]}catch(e){}
if(DIAL!=='zincir'){var DD=ardDialect(DIAL,N,rnd),AX=[1.18,.86];
 L[1]=DD.L1.map(function(p){return[p[0]*AX[0],p[1]*AX[1]]});L[2]=DD.L2.map(function(p){return[p[0]*AX[0],p[1]*AX[1]]});LA=DD.LA;LB=DD.LB;SQ=DD.sq}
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
  if(SQ){var hs=s*1.3;cx.fillRect(X[i]-hs,Yy[i]-hs,hs*2,hs*2)}else{cx.beginPath();cx.arc(X[i],Yy[i],s*1.6,0,6.2832);cx.fill()}}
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

/* hâli sakla: görünen satırı not defterine alıntı olarak ekler (qnot) */
(function(){var pin=sec.querySelector('.ard-pin');if(!pin)return;
 var st=D.createElement('style');st.textContent='#ard-sv{position:absolute;right:18px;top:58px;z-index:6;font:inherit;font-size:.62rem;letter-spacing:.28em;text-transform:uppercase;color:#8f8570;background:none;border:1px solid #6b5d4288;padding:.5rem .8rem;cursor:pointer;transition:.35s}#ard-sv:hover,#ard-sv:focus-visible{color:#e8b84b;border-color:#e8b84b}#ard-sv.ok{color:#e8b84b;border-color:#e8b84b}';D.head.appendChild(st);
 var b=D.createElement('button');b.id='ard-sv';b.type='button';b.textContent=EN?'♡ Keep this line':'♡ Bu satırı sakla';pin.appendChild(b);
 var names=EN?['event','cause','meaning','source']:['olay','ard','hikmet','kaynak'];
 b.onclick=function(){var n=Math.max(0,Math.min(3,last)),ln=lines[n];if(!ln)return;var tx=ln.textContent.replace(/\s+/g,' ').trim();if(!tx)return;
  var A=[];try{A=JSON.parse(localStorage.getItem('qnot')||'[]')||[]}catch(e){}
  var bid=(location.pathname.split('/').pop()||'').replace(/^kitap-|\.html$/g,''),isb=/^kitap-/.test(location.pathname.split('/').pop()||''),h=D.querySelector('main h1,h1'),lab=h?Array.prototype.map.call(h.childNodes,function(x){return x.textContent}).join(' ').replace(/\s+/g,' ').trim():D.title;
  if(A.some(function(z){return z.q===tx&&z.k===(isb?'book:'+bid:'page:index.html')}))return b.classList.add('ok');
  A.unshift({id:Date.now().toString(36)+Math.floor(Math.random()*1e3).toString(36),t:Date.now(),k:isb?'book:'+bid:'page:index.html',a:isb?lab:(EN?'Showcase':'Vitrin'),q:tx,x:'#'+names[n]});
  try{localStorage.setItem('qnot',JSON.stringify(A.slice(0,500)));b.classList.add('ok');b.textContent=EN?'Kept':'Saklandı';setTimeout(function(){b.classList.remove('ok');b.textContent=EN?'♡ Keep this line':'♡ Bu satırı sakla'},1800)}catch(e){}}})();
sp=stageOf(prog());ui();requestAnimationFrame(frame);

/* Ardıl Merdiveni lehçeleri: aynı dört hâl (olay → ard → hikmet → kaynak), farklı biçim dilleri.
   Dönüş: {L1:[[x,y]..], L2:[[x,y]..], LA:[[i,j]..], LB:[[i,j]..], sq:bool}  (birim uzay, x∈[-1,1], y∈[-1,1]; çağıran en-boy ile ölçekler)
   zincir: sarmal zincirler → eş merkezli halkalar (özgün) · sarmal: galaksi kolları → ayçiçeği düzeni
   kristal: katmanlar → altıgen kafes · dalga: dalga çizgileri → Chladni düğüm şekli · ağaç: dallanma → ışınsal tohum */
function ardKnn(P,k,maxd){var E=[],n=P.length,i,j,seen={};
 for(i=0;i<n;i++){var ds=[];for(j=0;j<n;j++)if(j!==i){var dx=P[i][0]-P[j][0],dy=P[i][1]-P[j][1];ds.push([dx*dx+dy*dy,j])}
  ds.sort(function(a,b){return a[0]-b[0]});
  for(j=0;j<k&&j<ds.length;j++){if(ds[j][0]>maxd*maxd)break;var a=Math.min(i,ds[j][1]),b=Math.max(i,ds[j][1]),key=a*100000+b;if(!seen[key]){seen[key]=1;E.push([a,b])}}}
 return E}
function ardFit(P){var i,x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(i=0;i<P.length;i++){x0=Math.min(x0,P[i][0]);x1=Math.max(x1,P[i][0]);y0=Math.min(y0,P[i][1]);y1=Math.max(y1,P[i][1])}
 var cx=(x0+x1)/2,cy=(y0+y1)/2,s=Math.min(2/Math.max(.001,x1-x0),1.9/Math.max(.001,y1-y0));for(i=0;i<P.length;i++){P[i]=[(P[i][0]-cx)*s,(P[i][1]-cy)*s]}}
function ardDialect(name,N,rnd){
 var L1=[],L2=[],LA=[],LB=[],i,j,k,sq=false;
 if(name==='sarmal'){var AR=2,K=Math.floor(N/AR);
  for(i=0;i<N;i++){var arm=Math.min(AR-1,Math.floor(i/K)),kk=i-arm*K,t=(kk+1)/K,an=arm*6.2832/AR+t*4.4,r=.05+.95*Math.pow(t,.75),sp=.02+.1*t;L1.push([Math.cos(an)*r+(rnd()-.5)*sp,Math.sin(an)*r+(rnd()-.5)*sp]);if(kk<K-1&&i<N-1)LA.push([i,i+1])}
  for(i=0;i<N;i++){var r2=Math.sqrt((i+.5)/N),a2=i*2.39996;L2.push([Math.cos(a2)*r2,Math.sin(a2)*r2])}
  LB=ardKnn(L2,2,2.4*Math.sqrt(1/N)*1.3)}
 else if(name==='kristal'){sq=true;var RW=12,per=Math.ceil(N/RW);
  for(i=0;i<N;i++){var row=Math.floor(i/per),c=i-row*per,u=(c+.5)/per*2-1,v=(row+.5)/RW*2-1;L1.push([u*.98,v*.9+Math.sin(u*5+row)*.03]);if(c<per-1&&i<N-1)LA.push([i,i+1])}
  var s=Math.sqrt(3.1416/(N*.866))*.96,H=[],q,rr;for(q=-30;q<=30;q++)for(rr=-30;rr<=30;rr++){var hx=s*(q+rr*.5),hy=s*.866*rr;if(hx*hx+hy*hy<=1.05)H.push([hx,hy])}
  H.sort(function(a,b){return a[0]*a[0]+a[1]*a[1]-b[0]*b[0]-b[1]*b[1]});
  for(i=0;i<N;i++)L2.push(H[i]||[(rnd()-.5)*2,(rnd()-.5)*2]);
  LB=ardKnn(L2,3,s*1.25)}
 else if(name==='dalga'){var WV=9,pw=Math.ceil(N/WV);
  for(i=0;i<N;i++){var w=Math.floor(i/pw),c2=i-w*pw,x=(c2+.5)/pw*2-1,y=(w+.5)/WV*2-1;L1.push([x,y*.8+Math.sin(x*6.2832*1.1+w*.9)*.16]);if(c2<pw-1&&i<N-1)LA.push([i,i+1])}
  /* hikmet: iç içe üç kapalı Lissajous eğrisi (3:2, 3:4, 1:2) — titreşimin düzeni */
  var LS=[[3,2,1],[3,4,.72],[1,2,.45]],cnt3=[Math.round(N*.46),Math.round(N*.34)],q0=0;cnt3[2]=N-cnt3[0]-cnt3[1];
  for(var cc=0;cc<3;cc++){var ab=LS[cc],nn=cnt3[cc],st=q0;for(i=0;i<nn;i++){var tt=i/nn*6.2832;L2.push([Math.sin(ab[0]*tt+1.57)*ab[2],Math.sin(ab[1]*tt)*ab[2]]);LB.push([st+i,st+(i+1)%nn])}q0+=nn}}
 else if(name==='agac'){var DEP=5,cw=[1.7,1.35,1.05,.85,.68,.55],tot1=0;for(j=0;j<=DEP;j++)tot1+=Math.pow(2,j)*cw[j];var sc=N/tot1;
  function br(x,y,an,len,d,par){var m=Math.max(2,Math.round(cw[d]*sc)),prev=par,last=null,q;
   for(q=1;q<=m;q++){var t=q/m;an+=(rnd()-.5)*.05;var px=x+Math.sin(an)*len*t,py=y-Math.cos(an)*len*t,id=L1.length;L1.push([px,py]);if(prev!==null&&prev!==undefined)LA.push([prev,id]);prev=id;last=[px,py,id]}
   if(d<DEP&&last){var sp=.42+rnd()*.14-d*.02;br(last[0],last[1],an-sp,len*.74,d+1,last[2]);br(last[0],last[1],an+sp,len*.74,d+1,last[2])}}
  br(0,1,0,.5,0,null);
  while(L1.length<N)L1.push([(rnd()-.5)*.3,(rnd()-.5)*.3]);
  if(L1.length>N){L1.length=N;LA=LA.filter(function(e){return e[0]<N&&e[1]<N})}
  ardFit(L1);
  var SP=14,ps=Math.ceil(N/SP);
  for(i=0;i<N;i++){var sp2=Math.floor(i/ps),c3=i-sp2*ps,an2=sp2*6.2832/SP+(sp2%2?.1:0),r3=.08+.92*(c3+1)/ps;L2.push([Math.cos(an2)*r3,Math.sin(an2)*r3]);if(c3<ps-1&&i<N-1)LB.push([i,i+1])}}
 return{L1:L1,L2:L2,LA:LA,LB:LB,sq:sq}}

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
