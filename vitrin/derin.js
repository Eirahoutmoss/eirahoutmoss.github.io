/* Derinlik katmanı — sayfa geçişleri, kaydırma ipi, imleç ışığı, "kaynak" gizi, kısayol yardımı,
   okuma konumu hafızası, kitap↔dünya bağları. Yalnızca görünüm/gezinti; kanon iddiası taşımaz.
   Veri yalnızca bu tarayıcıda (localStorage 'qyol'). reduced-motion ve dokunmatikte sadeleşir. */
(function(){
'use strict';
var D=document,W=window,EN=false,RM=false,FINE=false,path=(location.pathname.split('/').pop()||'index.html');
try{EN=localStorage.getItem('qlang')==='en'}catch(e){}
try{RM=matchMedia('(prefers-reduced-motion: reduce)').matches}catch(e){}
try{FINE=matchMedia('(pointer:fine)').matches}catch(e){}
var T=function(a,b){return EN?b:a};
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(m){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]})}
function get(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
var css='@view-transition{navigation:auto}'
+'::view-transition-old(root){animation:qvo .35s ease both}::view-transition-new(root){animation:qvn .55s ease both}'
+'@keyframes qvo{to{opacity:0;filter:blur(6px)}}@keyframes qvn{from{opacity:0;filter:blur(6px)}}'
+'#qth{position:fixed;left:0;top:0;width:2px;height:100vh;z-index:800;pointer-events:none;background:linear-gradient(#0000,#e8b84b88 20%,#fff1c4);transform-origin:0 0;transform:scaleY(0);opacity:.85}'
+'#qau{position:fixed;left:0;top:0;width:520px;height:520px;margin:-260px 0 0 -260px;z-index:1;pointer-events:none;background:radial-gradient(circle,#e8b84b14,transparent 62%);will-change:transform;transition:opacity .6s}'
+'.cta,.cta-w a{will-change:transform}'
+'#qhp{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:1000;display:flex;align-items:center;justify-content:center;background:#05050af0;backdrop-filter:blur(6px);padding:5vh 6vw;opacity:0;pointer-events:none;transition:opacity .35s;font-family:Georgia,serif;color:#d8c9a8}'
+'#qhp.on{opacity:1;pointer-events:auto}#qhp .b{max-width:520px;width:100%}'
+'#qhp h2{font-weight:400;color:#e8b84b;letter-spacing:.14em;font-size:1.3rem;margin-bottom:1.2rem}'
+'#qhp dl{display:grid;grid-template-columns:auto 1fr;gap:.7rem 1.4rem;margin:0}#qhp dt{color:#e8b84b;letter-spacing:.08em;font-size:.9rem;white-space:nowrap}#qhp dd{margin:0;color:#cfc2a3}'
+'#qhp kbd{font:inherit;border:1px solid #6b5d42;padding:1px 7px;margin-right:4px}#qhp small{display:block;margin-top:1.6rem;color:#8f8570;letter-spacing:.2em;text-transform:uppercase;font-size:.62rem}'
+'#qks{position:fixed;left:0;top:0;z-index:1100;background:#05050a;opacity:0;pointer-events:none;transition:opacity .6s}#qks.on{opacity:1;pointer-events:auto}'
+'#qks{width:100vw;height:100vh}#qks canvas{position:absolute;left:0;top:0;max-width:none}'
+'#qks p{position:absolute;left:0;right:0;top:56%;text-align:center;margin:0;font:clamp(1.3rem,3.6vw,2.4rem) Georgia,serif;letter-spacing:.14em;color:#fff1c4;opacity:0;transition:opacity 1.6s;text-shadow:0 0 40px #e8b84b}#qks.t p{opacity:1}'
+'#qrd{position:fixed;left:16px;top:calc(100vh - 76px);z-index:850;display:flex;gap:.8rem;align-items:center;background:#0e0c14ee;border:1px solid #e8b84b66;padding:.7rem 1rem;font:14px Georgia,serif;color:#d8c9a8;transform:translateY(20px);opacity:0;transition:.6s}'
+'#qrd.on{transform:none;opacity:1}#qrd button{font:inherit;background:none;border:0;color:#e8b84b;cursor:pointer;text-decoration:underline;padding:0}#qrd button.x{color:#8f8570;text-decoration:none}'
+'.dw{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:1rem}.dw a{color:#e8b84b;text-decoration:none;border:1px solid #6b5d4299;padding:.35rem .9rem;font-size:.85rem;letter-spacing:.1em;transition:.3s}.dw a:hover,.dw a:focus-visible{border-color:#e8b84b;background:#1a1610;box-shadow:0 0 22px #e8b84b33}'
+'.dw+small{display:block;color:#8f8570;margin-top:.8rem;font-size:.75rem}';
var st=D.createElement('style');st.textContent=css;D.head.appendChild(st);
/* 1) kaydırma ipi */
var th=D.createElement('div');th.id='qth';th.setAttribute('aria-hidden','true');D.body.appendChild(th);
var tk=0;function prog(){tk=0;var h=D.documentElement.scrollHeight-W.innerHeight;th.style.transform='scaleY('+(h>0?Math.min(1,W.scrollY/h):0).toFixed(4)+')'}
addEventListener('scroll',function(){if(!tk)tk=requestAnimationFrame(prog)},{passive:true});prog();
/* 2) imleç ışığı + mıknatıslı düğmeler */
if(FINE&&!RM){
 var au=D.createElement('div');au.id='qau';au.setAttribute('aria-hidden','true');D.body.appendChild(au);
 var ax=0,ay=0,tx=0,ty=0,on=false;
 addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;if(!on){on=true;ax=tx;ay=ty;requestAnimationFrame(loop)}
  var c=e.target.closest&&e.target.closest('.cta,.cta-w a');if(c){var r=c.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/r.width,dy=(e.clientY-(r.top+r.height/2))/r.height;c.style.transform='translate('+(dx*10).toFixed(1)+'px,'+(dy*8).toFixed(1)+'px)'}},{passive:true});
 D.addEventListener('mouseout',function(e){var c=e.target.closest&&e.target.closest('.cta,.cta-w a');if(c)c.style.transform=''});
 function loop(){ax+=(tx-ax)*.12;ay+=(ty-ay)*.12;au.style.transform='translate('+ax.toFixed(1)+'px,'+ay.toFixed(1)+'px)';if(!D.hidden)requestAnimationFrame(loop);else setTimeout(function(){requestAnimationFrame(loop)},400)}
}
/* 3) kısayol yardımı */
var hp=null;
function help(){if(!hp){hp=D.createElement('div');hp.id='qhp';hp.setAttribute('role','dialog');hp.setAttribute('aria-label',T('Kısayollar','Shortcuts'));
 hp.innerHTML='<div class="b"><h2>'+T('Kısayollar','Shortcuts')+'</h2><dl>'
 +'<dt><kbd>Ctrl</kbd><kbd>K</kbd> · <kbd>/</kbd></dt><dd>'+T('Dünya ve kitap ara','Search worlds and books')+'</dd>'
 +'<dt><kbd>N</kbd></dt><dd>'+T('Not al (seçili metin alıntı olur)','Take a note (selected text becomes a quote)')+'</dd>'
 +'<dt><kbd>L</kbd></dt><dd>'+T('Bu sayfanın paylaşılabilir bağlantısını kopyala','Copy a shareable link to this page')+'</dd>'
 +'<dt><kbd>?</kbd></dt><dd>'+T('Bu yardım','This help')+'</dd>'
 +'<dt><kbd>Esc</kbd></dt><dd>'+T('Kapat','Close')+'</dd>'
 +'<dt>kaynak</dt><dd>'+T('Yaz ve bak. Bir gizli kapı.','Type it and watch. A hidden door.')+'</dd></dl>'
 +'<small>'+T('Kapatmak için herhangi bir yere dokun','Click anywhere to close')+'</small></div>';
 hp.addEventListener('click',function(){hp.classList.remove('on')});D.body.appendChild(hp)}
 hp.classList.toggle('on')}
/* 4) "kaynak" — tüm noktalar tek noktaya */
var ks=null,kraf=0;
function kaynak(){
 if(ks&&ks.classList.contains('on'))return;
 if(!ks){ks=D.createElement('div');ks.id='qks';ks.setAttribute('role','dialog');ks.setAttribute('aria-label',T('O kaynak, birdir.','The source is one.'));
  ks.innerHTML='<canvas aria-hidden="true"></canvas><p>'+T('O kaynak, birdir.','The source is one.')+'</p>';D.body.appendChild(ks);
  ks.addEventListener('click',kclose)}
 ks.classList.remove('t');ks.classList.add('on');
 var cv=ks.querySelector('canvas'),w=cv.width=W.innerWidth,h=cv.height=W.innerHeight;cv.style.width=w+'px';cv.style.height=h+'px';var x=cv.getContext('2d'),P=[],n=170,i;
 for(i=0;i<n;i++)P.push({x:Math.random()*w,y:Math.random()*h,z:.3+Math.random()*.7,d:Math.random()*.25});
 var t0=performance.now(),DUR=RM?10:3800,cx=w/2,cy=h*.46;
 if(kraf)cancelAnimationFrame(kraf);
 (function f(now){var t=Math.min(1,(now-t0)/DUR),i,p,e;x.clearRect(0,0,w,h);
  for(i=0;i<n;i++){p=P[i];e=Math.max(0,Math.min(1,(t-p.d)/(1-p.d)));e=e*e*(3-2*e);
   var px=p.x+(cx-p.x)*e,py=p.y+(cy-p.y)*e;
   if(e>0&&e<1){x.strokeStyle='rgba(232,184,75,'+(.16*(1-e)).toFixed(3)+')';x.beginPath();x.moveTo(p.x,p.y);x.lineTo(px,py);x.stroke()}
   x.fillStyle='rgba(255,241,196,'+(.35+.6*p.z*(1-e*.3)).toFixed(2)+')';x.fillRect(px,py,p.z*2,p.z*2)}
  if(t>.55){var g=x.createRadialGradient(cx,cy,0,cx,cy,40+260*Math.min(1,(t-.55)/.45));g.addColorStop(0,'rgba(255,248,220,'+(.95*Math.min(1,(t-.55)*2.2)).toFixed(2)+')');g.addColorStop(.35,'rgba(232,184,75,.35)');g.addColorStop(1,'rgba(232,184,75,0)');x.fillStyle=g;x.fillRect(0,0,w,h)}
  if(t>.8)ks.classList.add('t');
  if(t<1&&ks.classList.contains('on'))kraf=requestAnimationFrame(f);else if(ks.classList.contains('on'))setTimeout(kclose,4200)})(t0)}
function kclose(){if(ks){ks.classList.remove('on','t');if(kraf)cancelAnimationFrame(kraf)}}
var buf='';
D.addEventListener('keydown',function(e){var tg=e.target&&e.target.tagName,ed=/INPUT|TEXTAREA|SELECT/.test(tg||'')||(e.target&&e.target.isContentEditable);
 if(e.key==='Escape'){if(hp)hp.classList.remove('on');kclose();return}
 if(ed||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='?'){help();return}
 if(e.key.length===1){buf=(buf+e.key.toLowerCase()).slice(-6);if(buf==='kaynak'){buf='';kaynak()}}});
W.qKaynak=kaynak;
/* 5) okuma konumu hafızası (kitap sayfaları) */
var isBook=/^kitap-/.test(path),bid=path.replace(/^kitap-|\.html$/g,'');
if(isBook){
 var pos=(get('qyol')||{}).pos||{},saved=pos[bid]||0,tm=0;
 addEventListener('scroll',function(){clearTimeout(tm);tm=setTimeout(function(){var h=D.documentElement.scrollHeight-W.innerHeight;if(h<=0)return;var f=W.scrollY/h,Y=get('qyol')||{};Y.pos=Y.pos||{};Y.pos[bid]=f>.97?0:+f.toFixed(3);if(!Y.kitap)Y.kitap=[];put('qyol',Y)},400)},{passive:true});
 if(saved>.08&&saved<.97&&W.scrollY<50&&!location.hash){
  setTimeout(function(){var b=D.createElement('div');b.id='qrd';b.setAttribute('role','status');
   b.innerHTML='<span>'+T('Kaldığın yer: ','You stopped at ')+'%'+Math.round(saved*100)+'</span><button type="button" class="g">'+T('Devam et','Resume')+'</button><button type="button" class="x" aria-label="'+T('Kapat','Close')+'">✕</button>';
   D.body.appendChild(b);requestAnimationFrame(function(){b.classList.add('on')});
   var gone=function(){b.classList.remove('on');setTimeout(function(){if(b.parentNode)b.parentNode.removeChild(b)},700)};
   b.querySelector('.g').onclick=function(){var h=D.documentElement.scrollHeight-W.innerHeight;W.scrollTo({top:h*saved,behavior:RM?'auto':'smooth'});gone()};
   b.querySelector('.x').onclick=gone;setTimeout(gone,12000)},1800)}
}
/* 6) kitap ↔ dünya bağları (TV.m: giriş haritasındaki eşleşme) */
if(isBook){
 var s=D.createElement('script');s.src='../tv/veri.js';
 s.onload=function(){var V=W.TV;if(!V||!V.m)return;var names={},k;V.p.forEach(function(p){names[p[0]]=p[1]});
  var list=[];for(k in V.m)if(V.m[k].indexOf(bid)>=0&&names[k])list.push(k);
  if(!list.length)return;
  var sec=D.createElement('section');sec.className='r on';
  sec.innerHTML='<h2>'+T('Bu kitapla bağlantılı dünyalar','Worlds linked to this book')+'</h2><div class="dw">'
   +list.map(function(k){return'<a href="../galaksi/index.html?planet='+encodeURIComponent(k)+'">'+esc(names[k])+'</a>'}).join('')+'</div>'
   +'<small>'+T('Haritada o dünyaya uçar.','Opens the map at that world.')+'</small>';
  var ctas=D.querySelector('main .cta-w'),host=ctas&&ctas.closest('section');
  if(host)host.parentNode.insertBefore(sec,host);else(D.querySelector('main')||D.body).appendChild(sec)};
 D.head.appendChild(s)}

/* 7) not defteri: N tuşu ve seçili metinden alıntı (qnot, yalnızca bu tarayıcı) */
var NC='#qnp{position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:1050;display:flex;align-items:center;justify-content:center;background:#05050af0;backdrop-filter:blur(6px);padding:5vh 6vw;opacity:0;pointer-events:none;transition:opacity .3s;font-family:Georgia,serif;color:#d8c9a8}'
+'#qnp.on{opacity:1;pointer-events:auto}#qnp .b{max-width:560px;width:100%}#qnp h2{font-weight:400;color:#e8b84b;letter-spacing:.14em;font-size:1.2rem;margin:0 0 .4rem}'
+'#qnp .c{color:#8f8570;font-size:.75rem;letter-spacing:.18em;text-transform:uppercase;margin-bottom:1rem}'
+'#qnp q{display:block;font-style:italic;color:#e6dbc2;quotes:none;margin:.2rem 0 1rem;padding-left:12px;border-left:1px solid #e8b84b66;font-size:.95rem;line-height:1.6;max-height:9em;overflow:auto}'
+'#qnp textarea{width:100%;min-height:9em;background:#0e0c14;border:1px solid #6b5d42;color:#e6dbc2;font:inherit;font-size:1rem;line-height:1.6;padding:.8rem;resize:vertical;box-sizing:border-box}'
+'#qnp textarea:focus{outline:0;border-color:#e8b84b}#qnp .r2{display:flex;gap:.8rem;align-items:center;margin-top:.9rem;flex-wrap:wrap}'
+'#qnp button,#qsel{font:inherit;font-size:.74rem;letter-spacing:.2em;text-transform:uppercase;background:none;border:1px solid #e8b84b88;color:#e8b84b;padding:.65rem 1.2rem;cursor:pointer}'
+'#qnp button:hover,#qsel:hover,#qnp button:focus-visible{background:#e8b84b;color:#05050a}#qnp .g{border:0;color:#8f8570;padding:.65rem .4rem}#qnp a{color:#8f8570;font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;margin-left:auto}'
+'#qsel{position:absolute;z-index:900;background:#0e0c14;box-shadow:0 8px 30px #000a;display:none}'
+'#qnt{position:fixed;left:16px;top:calc(100vh - 76px);z-index:1060;background:#0e0c14ee;border:1px solid #e8b84b66;padding:.7rem 1rem;font:14px Georgia,serif;color:#d8c9a8;opacity:0;transform:translateY(20px);transition:.5s;pointer-events:none}#qnt.on{opacity:1;transform:none}#qnt a{color:#e8b84b;margin-left:.8rem}';
var nst=D.createElement('style');nst.textContent=NC;D.head.appendChild(nst);
function nGet(){var a=get('qnot');return a&&a.push?a:[]}
function nCtx(){var h=D.querySelector('main h1,h1'),lab=h?Array.prototype.map.call(h.childNodes,function(n){return n.textContent}).join(' ').replace(/\s+/g,' ').trim():(D.title||path);
 if(isBook)return{k:'book:'+bid,a:lab};return{k:'page:'+path,a:(D.title||path).replace(/\s*[·|—-]\s*Qul Efsaneleri.*$/i,'')}}
var np=null,nq='';
function nOpen(q){nq=q||'';var c=nCtx();
 if(!np){np=D.createElement('div');np.id='qnp';np.setAttribute('role','dialog');np.setAttribute('aria-label',T('Not al','Take a note'));
  np.innerHTML='<div class="b"><h2>'+T('Not al','Take a note')+'</h2><div class="c"></div><q style="display:none"></q><textarea aria-label="'+T('Notun','Your note')+'" placeholder="'+T('Aklından geçeni yaz. #etiket kullanabilirsin.','Write what comes to mind. Use #tags.')+'"></textarea>'
  +'<div class="r2"><button type="button" class="sv">'+T('Kaydet','Save')+'</button><button type="button" class="g cl">'+T('Vazgeç','Cancel')+'</button><a href="notlar.html">'+T('Defter','Notebook')+'</a></div></div>';
  D.body.appendChild(np);
  np.querySelector('.cl').onclick=nClose;np.addEventListener('mousedown',function(e){if(e.target===np)nClose()});
  np.querySelector('.sv').onclick=nSave;
  np.querySelector('textarea').addEventListener('keydown',function(e){if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();nSave()}else if(e.key==='Escape')nClose();e.stopPropagation()})}
 np.querySelector('.c').textContent=c.a;var qe=np.querySelector('q');qe.style.display=nq?'block':'none';qe.textContent=nq;
 np.querySelector('textarea').value='';np.classList.add('on');setTimeout(function(){np.querySelector('textarea').focus()},50)}
function nClose(){if(np){np.classList.remove('on');var t=np.querySelector('textarea');if(t)t.blur()}}
function nSave(){var ta=np.querySelector('textarea'),x=ta.value.trim();if(!x&&!nq){nClose();return}
 var c=nCtx(),A=nGet();A.unshift({id:Date.now().toString(36)+Math.floor(Math.random()*1e3).toString(36),t:Date.now(),k:c.k,a:c.a,q:nq||'',x:x});if(A.length>500)A.length=500;put('qnot',A);nClose();
 var t=D.getElementById('qnt');if(!t){t=D.createElement('div');t.id='qnt';t.setAttribute('role','status');D.body.appendChild(t)}
 t.innerHTML=T('Deftere eklendi','Saved')+'<a href="notlar.html">'+T('Aç','Open')+'</a>';t.classList.add('on');setTimeout(function(){t.classList.remove('on')},3500)}
var sb=D.createElement('button');sb.id='qsel';sb.type='button';sb.textContent=T('❝ Nota al','❝ Note this');D.body.appendChild(sb);
var sq='';
D.addEventListener('mouseup',function(e){if(e.target===sb)return;setTimeout(function(){var sl=W.getSelection&&W.getSelection(),tx=sl?sl.toString().replace(/\s+/g,' ').trim():'';
 if(tx.length<8||tx.length>700||!sl.rangeCount||(np&&np.classList.contains('on'))){sb.style.display='none';return}
 var r=sl.getRangeAt(0).getBoundingClientRect();sq=tx;sb.style.display='block';sb.style.left=Math.max(8,Math.min(W.innerWidth-150,r.left+W.scrollX))+'px';sb.style.top=(r.bottom+W.scrollY+8)+'px'},10)});
sb.addEventListener('mousedown',function(e){e.preventDefault()});
sb.addEventListener('click',function(){sb.style.display='none';nOpen(sq)});
D.addEventListener('keydown',function(e){var tg=e.target&&e.target.tagName,ed=/INPUT|TEXTAREA|SELECT/.test(tg||'')||(e.target&&e.target.isContentEditable);
 if(ed||e.ctrlKey||e.metaKey||e.altKey)return;if((e.key==='n'||e.key==='N')&&!/kayn$/.test(buf)){e.preventDefault();nOpen('')}});
W.qNot=nOpen;

/* 8) derin bağlantı: L tuşu bu sayfanın kabuklu (müzikli) adresini kopyalar */
function rootBase(){return location.origin+location.pathname.replace(/vitrin\/[^\/]*$/,'').replace(/galaksi\/[^\/]*$/,'')}
function shareUrl(){var f=path||'index.html';return rootBase()+'?p='+encodeURIComponent('vitrin/'+f)}
function toast(h){var t=D.getElementById('qnt');if(!t){t=D.createElement('div');t.id='qnt';t.setAttribute('role','status');D.body.appendChild(t)}t.innerHTML=h;t.classList.add('on');setTimeout(function(){t.classList.remove('on')},3000)}
function copyTxt(u,ok){function fb(){var a=D.createElement('textarea');a.value=u;a.style.cssText='position:fixed;left:0;top:0;opacity:0';D.body.appendChild(a);a.select();try{D.execCommand('copy');ok()}catch(e){prompt(T('Bağlantı:','Link:'),u)}a.remove()}
 try{navigator.clipboard.writeText(u).then(ok,fb)}catch(e){fb()}}
W.qShare=function(u){copyTxt(u||shareUrl(),function(){toast(T('Bağlantı kopyalandı','Link copied'))})};
D.addEventListener('keydown',function(e){var tg=e.target&&e.target.tagName,ed=/INPUT|TEXTAREA|SELECT/.test(tg||'')||(e.target&&e.target.isContentEditable);
 if(ed||e.ctrlKey||e.metaKey||e.altKey)return;if(e.key==='l'||e.key==='L'){if(/^(tur|notlar)\.html$/.test(path)&&false)return;W.qShare()}});
})();
