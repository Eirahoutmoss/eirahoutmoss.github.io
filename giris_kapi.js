/* Giriş kapısı sinematiği — harf harf başlık, yıldız alanı, omurga cümleleri, ince altın ilerleme çizgisi, perde.
   #gate / #gm / #gs işlevlerine dokunmaz (muzik.js yönetir); yalnızca görünüm ve zamanlama ekler.
   Herhangi bir tuş/tıklama animasyonu atlar. reduced-motion ve düşük donanımda sadeleşir. Tekrar ziyarette kısa sürer. */
(function(){
'use strict';
var D=document,gate=D.getElementById('gate');if(!gate)return;
var RM=false,LOW=false,EN=false,seen=false;
try{RM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
LOW=(navigator.hardwareConcurrency||8)<=2||(navigator.deviceMemory||8)<=2;
try{EN=localStorage.getItem('qlang')==='en'}catch(e){}
try{seen=sessionStorage.getItem('qgs')==='1'}catch(e){}
var T=function(a,b){return EN?b:a};
var css='#gate{overflow:hidden}'
+'#gate:before{content:"";position:absolute;inset:0;pointer-events:none;z-index:2;background:radial-gradient(ellipse at center,transparent 50%,rgba(0,0,0,.7) 100%)}'
+'#gate:after{content:"";position:absolute;inset:0;pointer-events:none;z-index:3;opacity:.07;mix-blend-mode:overlay;background:url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'220\' height=\'220\'><filter id=\'n\'><feTurbulence type=\'fractalNoise\' baseFrequency=\'.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/></filter><rect width=\'100%\' height=\'100%\' filter=\'url(%23n)\'/></svg>")}'
+'#gate>div{position:relative;z-index:4}'
+'#gcv{position:absolute;inset:0;width:100%;height:100%;z-index:1}'
+'#gate h1 .ch{display:inline-block;opacity:0;transform:translateY(.45em);filter:blur(10px);animation:gch .9s cubic-bezier(.2,.7,.2,1) forwards}'
+'#gate h1 .sp{display:inline-block;width:.35em}'
+'@keyframes gch{to{opacity:1;transform:none;filter:none}}'
+'#gstory{height:2.2em;margin:1.8rem 0 0;position:relative;letter-spacing:.14em;font-size:clamp(.95rem,2.2vw,1.25rem);color:#cfc2a3}'
+'#gstory span{position:absolute;left:0;right:0;opacity:0;transform:translateY(8px);filter:blur(6px);transition:opacity .6s,transform .6s,filter .6s}'
+'#gstory span.on{opacity:1;transform:none;filter:none}#gstory span.last{color:#e8b84b}'
+'#gline{width:min(320px,60vw);height:1px;margin:1.6rem auto 0;background:#6b5d4244;position:relative;overflow:hidden;transition:opacity .8s}'
+'#gline i{position:absolute;inset:0;transform-origin:0 50%;transform:scaleX(0);background:linear-gradient(90deg,transparent,#e8b84b,#fff1c4)}'
+'#gate.gw p,#gate.gw button,#gate.gw a.s{opacity:0;pointer-events:none;transform:translateY(10px)}'
+'#gate p,#gate button,#gate a.s{transition:opacity 1s,transform 1s,background .4s,color .4s,box-shadow .4s,border-color .4s}'
+'#gate.gw.gr p,#gate.gw.gr button,#gate.gw.gr a.s{opacity:1;pointer-events:auto;transform:none}'
+'#gate.gw.gr #gline{opacity:0}'
+'#gskip{position:absolute;right:18px;bottom:16px;z-index:5;font-size:.62rem;letter-spacing:.3em;text-transform:uppercase;color:#6b5d42;background:none;border:0;cursor:pointer;font-family:inherit}'
+'@media(prefers-reduced-motion:reduce){#gate h1 .ch{animation-duration:.01ms}}';
var st=D.createElement('style');st.textContent=css;D.head.appendChild(st);
var h1=gate.querySelector('h1'),inner=gate.firstElementChild,pEl=gate.querySelector('p');
/* 1) başlığı harflere böl (aria-label korunur) */
if(h1){var label=h1.textContent.replace(/\s+/g,' ').trim(),nodes=[].slice.call(h1.childNodes),n=0;h1.setAttribute('aria-label',label);h1.innerHTML='';
 nodes.forEach(function(nd){if(nd.nodeType===3){nd.textContent.split('').forEach(function(c){if(c===' '||c==='\n'){var s=D.createElement('span');s.className='sp';s.setAttribute('aria-hidden','true');h1.appendChild(s)}else{var e=D.createElement('span');e.className='ch';e.setAttribute('aria-hidden','true');e.textContent=c;e.style.animationDelay=(RM?0:.25+n*.065)+'s';n++;h1.appendChild(e)}})}else if(nd.nodeName==='BR')h1.appendChild(D.createElement('br'))})}
/* 2) yıldız alanı */
var cv=D.createElement('canvas');cv.id='gcv';cv.setAttribute('aria-hidden','true');gate.insertBefore(cv,gate.firstChild);
var x=cv.getContext('2d'),w=0,hh=0,S=[],mx=0,my=0,dpr=Math.min(window.devicePixelRatio||1,LOW?1:1.5),run=!RM,t0=0;
function size(){w=gate.clientWidth;hh=gate.clientHeight;cv.width=w*dpr;cv.height=hh*dpr;x.setTransform(dpr,0,0,dpr,0,0);if(RM)paint(0)}
var cols=['200,220,255','255,248,230','255,214,160'],N=LOW?60:150;
for(var i=0;i<N;i++)S.push({x:Math.random(),y:Math.random(),z:.25+Math.random()*.75,p:Math.random()*6,c:cols[i%3]});
function paint(t){x.clearRect(0,0,w,hh);for(var i=0;i<S.length;i++){var s=S[i],px=((s.x+t*.000006*s.z)%1)*w-mx*s.z*18,py=s.y*hh-my*s.z*12,a=.25+.6*s.z*(.6+.4*Math.sin(t*.0012*s.z+s.p));x.fillStyle='rgba('+s.c+','+a+')';x.fillRect(px,py,s.z*1.8,s.z*1.8)}}
size();addEventListener('resize',size);
if(!LOW&&!RM)addEventListener('mousemove',function(e){mx=e.clientX/w-.5;my=e.clientY/hh-.5},{passive:true});
(function f(t){if(!D.getElementById('gate'))return;if(run&&!D.hidden)paint(t);requestAnimationFrame(f)})(0);
/* 3) omurga cümleleri + ilerleme çizgisi */
var lines=[T('Her olayın bir ardı vardır.','Every event has a cause.'),T('Her ardın bir hikmeti.','Every cause, a meaning.'),T('Her hikmetin bir kaynağı.','Every meaning, a source.'),T('O kaynak, birdir.','The source is one.')];
var story=D.createElement('div');story.id='gstory';story.setAttribute('aria-hidden','true');
lines.forEach(function(l,i){var s=D.createElement('span');s.textContent=l;if(i===3)s.className='last';story.appendChild(s)});
var ln=D.createElement('div');ln.id='gline';ln.innerHTML='<i></i>';
if(h1)h1.insertAdjacentElement('afterend',story);story.insertAdjacentElement('afterend',ln);
gate.classList.add('gw');
var fr=D.getElementById('fr'),loaded=!fr;if(fr)fr.addEventListener('load',function(){loaded=true});
var bar=ln.firstChild,t=0,done=false,HOLD=1500,DELAY=500,TOT=RM?0:(seen?1400:DELAY+HOLD*4+700),el=0,lastT=0,idx=-1,cur=0;
function reveal(){if(done)return;done=true;gate.classList.add('gr');bar.style.transform='scaleX(1)';story.querySelectorAll('span').forEach(function(s){s.classList.remove('on')});story.lastChild.classList.add('on');try{sessionStorage.setItem('qgs','1')}catch(e){}if(sk&&sk.parentNode)sk.parentNode.removeChild(sk);var b=D.getElementById('gm');if(b&&b.focus&&!('ontouchstart' in window))try{b.focus({preventScroll:true})}catch(e){}}
function tick(now){if(done||!D.getElementById('gate'))return;try{if(fr&&fr.contentDocument&&fr.contentDocument.readyState==='complete'&&fr.contentDocument.body)loaded=true}catch(e){}var dt=lastT?Math.min(now-lastT,40):0;lastT=now;el+=dt;var p=Math.min(1,el/TOT);if(!loaded)p=Math.min(p,.92);cur+=(p-cur)*.2;bar.style.transform='scaleX('+cur.toFixed(3)+')';
 var k=Math.min(3,Math.floor(Math.max(0,el-DELAY)/HOLD));if(!seen&&k!==idx&&p<1){idx=k;var ss=story.querySelectorAll('span');for(var i=0;i<ss.length;i++)ss[i].classList.toggle('on',i===k)}
 if(p>=1&&loaded)reveal();else requestAnimationFrame(tick)}
if(TOT===0)reveal();else requestAnimationFrame(tick);
setTimeout(reveal,16000);   // güvenlik: ağ yavaşsa da düğmeler gelsin
var sk=D.createElement('button');sk.id='gskip';sk.type='button';sk.textContent=T('Atla','Skip');sk.onclick=reveal;if(!RM&&TOT>0)gate.appendChild(sk);
function any(e){if(!done&&(e.type!=='keydown'||['Shift','Control','Alt','Meta','Tab'].indexOf(e.key)<0))reveal()}
gate.addEventListener('pointerdown',function(e){if(e.target.closest&&e.target.closest('button#gm,button#gs'))return;any(e)});
addEventListener('keydown',any);
})();
