(function(){
var P=window.QUL.planets,G={};window.QUL.galaxies.forEach(function(g){G[g.id]=g;});
var TUR={sector:"Sektör dünyaları",itf:"İTF kolonileri",home:"Dünya",eira:"Eirahoutmoss",esik:"Eşik"};
var f={q:"",t:"*",g:""},izg=document.getElementById("izg"),det=document.getElementById("det");
function tem(s){return String(s==null?"":s).replace(/\s*\((?:henüz atanmamış|konum belirsiz)\)/gi,"").replace(/\s*[-–—]{2,}\s*$/,"").trim();}
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function no(i){return"№ "+("00"+(i+1)).slice(-3);}
/* sektör numarası önerisi (tahmini) olan dünyalarda sektör etiketi gösterilmez */
function ey(p){var e=tem(p.eyebrow);if(p.card&&p.card.tahmini)e=e.replace(/^Sektör\s+[IVXLC]+\s*[·\-–]\s*/,"");return e;}
function hsl(r,g,b){r/=255;g/=255;b/=255;var m=Math.max(r,g,b),n=Math.min(r,g,b),l=(m+n)/2,h=0,s=0,d=m-n;
 if(d){s=l>.5?d/(2-m-n):d/(m+n);h=m==r?(g-b)/d+(g<b?6:0):m==g?(b-r)/d+2:(r-g)/d+4;h*=60;}return[h,s,l];}
var AC={};
function renk(p,cb){if(AC[p.key])return cb(AC[p.key]);var im=new Image();im.onload=function(){
 try{var c=document.createElement("canvas");c.width=c.height=24;var x=c.getContext("2d");x.drawImage(im,0,0,24,24);var d=x.getImageData(0,0,24,24).data,R=0,Gn=0,Bn=0,W=0;
 for(var i=0;i<d.length;i+=4){var h=hsl(d[i],d[i+1],d[i+2]),w=h[1]*h[1]*(1-Math.abs(h[2]-.5))+.02;R+=d[i]*w;Gn+=d[i+1]*w;Bn+=d[i+2]*w;W+=w;}
 var a=hsl(R/W,Gn/W,Bn/W);var col="hsl("+Math.round(a[0])+","+Math.round(Math.min(88,Math.max(48,a[1]*100+18)))+"%,62%)";AC[p.key]=col;cb(col);}catch(e){cb("#d8d2c4");}};
 im.onerror=function(){cb("#d8d2c4");};im.src="gorsel/"+p.key+".jpg";}
function ilk(s){s=String(s||"").split(/(?<=[.!?])\s/)[0];return s.length>170?s.slice(0,167)+"…":s;}
function liste(){return P.map(function(p,i){return{p:p,i:i};}).filter(function(o){var p=o.p;
 if(f.t!=="*"&&p.kind!==f.t)return false;
 if(f.g&&p.gal!==f.g)return false;
 if(f.q){var s=((p.title||"")+" "+(p.eyebrow||"")+" "+(p.desc||"")).toLocaleLowerCase("tr");if(s.indexOf(f.q)<0)return false;}return true;});}
var io=window.IntersectionObserver?new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){var b=en.target;b.style.transitionDelay=((Array.prototype.indexOf.call(izg.children,b)%4)*70)+"ms";b.classList.add("v");io.unobserve(b);}});},{threshold:.08}):null;
function ciz(){var L=liste();document.getElementById("say").textContent=L.length;
 izg.innerHTML=L.map(function(o){var p=o.p,w=(o.i%7===3),sh=w?[1,3][o.i%2]:[1,2,3,4,5,3,2,5,1,4][o.i%10];return'<button class="pl s'+sh+(w?' w':'')+'" data-k="'+esc(p.key)+'"><div class="kt"><div class="fr"><div class="im"><img loading="lazy" alt="" src="gorsel/'+(w?'hero/':'')+esc(p.key)+'.jpg"></div></div><div class="tx"><h3>'+esc(p.title)+'</h3><span class="no mono">'+no(o.i)+'</span><div class="ey">'+esc(ey(p))+'</div>'+(w?'<p class="ds">'+esc(ilk(p.desc))+'</p>':'')+'</div></div></button>';}).join("");
 var bs=izg.querySelectorAll(".pl");for(var j=0;j<bs.length;j++){(function(b){var p=P.filter(function(x){return x.key===b.dataset.k;})[0];
  renk(p,function(c){b.style.setProperty("--ac",c);});
  b.addEventListener("click",function(){ac(p,b);});
  var kt=b.querySelector(".kt"),im=b.querySelector(".im");
  b.addEventListener("pointermove",function(e){if(e.pointerType==="touch")return;var r=b.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;kt.style.transform="perspective(900px) rotateY("+((px-.5)*8).toFixed(2)+"deg) rotateX("+((.5-py)*6).toFixed(2)+"deg)";im.style.setProperty("--gx",(px*100)+"%");im.style.setProperty("--gy",(py*100)+"%");});
  b.addEventListener("pointerleave",function(){kt.style.transform="";});
  if(io)io.observe(b);else b.classList.add("v");})(bs[j]);}}
function ac(p,b){try{history.replaceState(null,"","#"+p.key);}catch(e){}var on=izg.querySelector(".pl.on");if(on)on.classList.remove("on");if(b)b.classList.add("on");
 var i=P.indexOf(p),c=p.card||{},h='<button class="kp" id="kp">KAPAT ✕</button><div class="gor"><img alt="" src="gorsel/'+esc(p.key)+(p.key==='eirahoutmoss'?'_harita':'')+'.jpg"></div><div class="ic"><div class="mono" style="color:var(--mute)">'+no(i)+'</div><h2>'+esc(p.title)+'</h2><div class="ey mono">'+esc(ey(p))+'</div><p class="ds">'+esc(p.desc)+'</p>'+(p.kind==="sector"?'<a class="gd" href="gezegen.html#'+esc(p.key)+'"><span class="mono">Tam profil</span><b>Gezgin dosyasını aç</b><i>→</i></a>':'')+'<dl>';
 if(c.kod&&!c.tahmini)h+='<dt>Kayıt kodu</dt><dd>'+esc(tem(c.kod))+'</dd>';
 if(c.durum)h+='<dt>Durum</dt><dd>'+esc(tem(c.durum))+'</dd>';
 if(c.aksiyom)h+='<dt>Aksiyom</dt><dd>'+esc(c.aksiyom)+'</dd>';
 var g=G[p.gal];if(g&&g.name)h+='<dt>Galaksi</dt><dd>'+esc(tem(g.name))+'</dd>';
 h+='</dl>';(c.extra||[]).forEach(function(e){if(e&&e.h&&e.items&&e.items.length)h+='<h4>'+esc(e.h)+'</h4><ul>'+e.items.map(function(x){return'<li>'+esc(x)+'</li>';}).join("")+'</ul>';});
 h+='<a class="git" href="galaksi/index.html?solo=1&planet='+encodeURIComponent(p.key)+'">Haritada gör →</a> <a class="git" href="galaksi/'+esc(p.img)+'" target="_blank">Gezegen kartı ↗</a></div>';
 det.innerHTML=h;det.style.setProperty("--ac",(b&&getComputedStyle(b).getPropertyValue("--ac"))||AC[p.key]||"#d8d2c4");det.scrollTop=0;det.classList.add("ac");
 document.getElementById("kp").onclick=kapat;}
function kapat(){det.classList.remove("ac");var on=izg.querySelector(".pl.on");if(on)on.classList.remove("on");}
document.addEventListener("keydown",function(e){if(e.key==="Escape")kapat();});
var cnt={};P.forEach(function(p){cnt[p.kind]=(cnt[p.kind]||0)+1;});
window.QFILTRE=function(g){f.g=g||"";ciz();};
var T=document.getElementById("tur");function tur(){var h='<button data-t="*" class="'+(f.t==="*"?"on":"")+'">Tümü <b>'+P.length+'</b></button>';
 Object.keys(TUR).forEach(function(k){if(cnt[k])h+='<button data-t="'+k+'" class="'+(f.t===k?"on":"")+'">'+TUR[k]+' <b>'+cnt[k]+'</b></button>';});T.innerHTML=h;}
T.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;f.t=b.dataset.t;tur();ciz();});
document.getElementById("q").addEventListener("input",function(e){f.q=e.target.value.toLocaleLowerCase("tr").trim();ciz();});
tur();ciz();
var hh=decodeURIComponent(location.hash.slice(1));if(hh){var hb=izg.querySelector('.pl[data-k="'+hh+'"]'),hp=P.filter(function(p){return p.key===hh;})[0];if(hb&&hp){hb.scrollIntoView({block:"center"});setTimeout(function(){ac(hp,hb);},500);}}
})();
