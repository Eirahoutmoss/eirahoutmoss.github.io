(function(){
var K=decodeURIComponent(location.hash.slice(1))||new URLSearchParams(location.search).get("k")||"aeris";
var HV=window.HAVUZ||[],hi=-1;HV.forEach(function(h,i){if(h[0]===K)hi=i;});
var gz=document.getElementById("gz"),rt=document.getElementById("rt");
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function mk(s){return esc(s).replace(/\{\{(.+?)\}\}/g,"<b>$1</b>");}
function ps(a,c){return(a||[]).map(function(t){return'<p'+(c?' class="'+c+'"':'')+'>'+mk(t)+'</p>';}).join("");}
function ilk(s){var m=String(s||"").split(/(?<=[.!?])\s+(?=[A-ZÇĞİÖŞÜ“"])/);return m[0];}
function yukle(k,cb){var s=document.createElement("script");s.src="profil/"+k+".js";s.onload=function(){cb((window.PROFIL||{})[k]);};s.onerror=function(){cb(null);};document.head.appendChild(s);}
function ciz(P){
 var ac=hi>=0?HV[hi][3]:"#e0c28a",no=hi>=0?HV[hi][2]:"",pl=(window.QUL.planets||[]).filter(function(p){return p.key===K;})[0]||{},gl=(window.QUL.galaxies||[]).filter(function(g){return g.id===pl.gal;})[0]||{};
 gz.style.setProperty("--ac",ac);
 var durum=(pl.card&&pl.card.durum||"").replace(/\s*\(Kurul önerisi\)/,"");
 var lead=ilk(P.gok[0]);
 var ys=(window.YASAM||[]).filter(function(y){return y[0]===K;});
 var tk=(window.TKD||[]).filter(function(t){return t[0]===K;})[0];
 var S=[["hr","Dosya"]],h="",nn=0,GL=(window.GALERI||{})[K]||[],FL=/^(hedron|neria|pyras|xenon)$/.test(K);
 function sn(){nn++;return'<div class="sn mono">'+("0"+nn).slice(-2)+'</div>';}
 h+='<header class="hr" id="hr"><div class="bg" style="background-image:url(gorsel/hero/'+esc(K)+'.jpg)"></div><div class="vg"></div><figure class="ph"><img alt="" src="gorsel/hero_h/'+esc(K)+'.jpg" onerror="this.onerror=null;this.src=\'gorsel/hero/'+esc(K)+'.jpg\'"><video muted loop playsinline preload="auto" poster="gorsel/hero_h/'+esc(K)+'.jpg" src="gorsel/video/'+esc(K)+'.mp4" hidden></video><i class="fm a"></i><i class="fm b"></i><i class="fm c"></i><i class="fm d"></i></figure>'+
  '<svg class="mh" viewBox="0 0 200 200" aria-hidden="true"><defs><path id="dr" d="M100 100m-78 0a78 78 0 1 1 156 0a78 78 0 1 1 -156 0"/></defs><circle cx="100" cy="100" r="96" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="100" cy="100" r="62" fill="none" stroke="currentColor" stroke-width="1"/><text font-size="11" letter-spacing="3.2" fill="currentColor" font-family="Spline Sans Mono"><textPath href="#dr">GEZGİN DOSYASI · QUL EFSANELERİ · KONFEDERASYON KAYDI · </textPath></text><text x="100" y="112" text-anchor="middle" font-size="34" font-weight="900" fill="currentColor" font-family="Big Shoulders Display">'+esc(no.replace("№ ",""))+'</text></svg>'+
  '<div class="hi"><div class="mono">'+esc(no)+(gl.name?" · "+esc(gl.name):"")+'</div><h1>'+esc(P.ad)+'</h1><p class="ld">'+mk(lead)+'</p>'+(durum?'<div class="du"><span class="mono">Durum</span><b>'+esc(durum)+'</b></div>':'')+'</div></header>';
 if(false)h+='<section class="tm"><div class="mono">Bu dünyayı anlatan sözcükler</div><div class="ch">'+P.terim.map(function(t,i){return'<button type="button" data-i="'+i+'">'+esc(t[0])+'</button>';}).join("")+'</div><p class="pp" id="pp"></p></section>';
 h+='<div class="cn"><div class="mn">';
 S.push(["gok","Gök ve hava"]);
 h+='<section class="sc" id="gok">'+sn()+'<h2>Gök ve hava</h2><div class="g2"><div class="bq">'+mk(P.gok[0])+'</div><div class="gx">'+ps(P.gok.slice(1))+ps(P.atm)+'</div></div></section>';
 S.push(["yas","Yaşam"]);
 h+='<section class="sc" id="yas">'+sn()+'<h2>Yaşam</h2>'+(P.yas.intro.length?'<div class="cl">'+ps(P.yas.intro)+'</div>':'')+
  (ys.length?'<div class="mono sb">Canlılar</div><div class="kr">'+ys.map(function(y){return'<article><div class="ha">'+esc(y[2].charAt(0))+'</div><h3>'+esc(y[2])+'</h3><p>'+esc(y[3])+'</p></article>';}).join("")+'</div>':'')+tabs("ya",P.yas.alt)+'</section>';
 S.push(["halk","Halk"]);
 h+='<section class="sc" id="halk">'+sn()+'<h2>Halk ve medeniyet</h2>'+(P.halk.intro.length?'<div class="cl">'+ps(P.halk.intro)+'</div>':'')+tabs("hk",P.halk.alt)+'</section>';
 if(P.yer.length){S.push(["yer","Yeri"]);
  var b=(P.yer[0].match(/\{\{(.+?)\}\}/)||[])[1];
  h+='<section class="sc yr" id="yer">'+sn()+'<h2>Konfederasyon\'daki yeri</h2>'+(b?'<div class="bd">'+esc(b)+'</div>':'')+'<div class="cl">'+ps(P.yer)+'</div>'+(P.aks.length?'<div class="ak">'+P.aks.map(function(a){return'<div><span class="mono">Aksiyom '+esc(a[0])+'</span><b>'+esc(a[1])+'</b></div>';}).join("")+'</div>':'')+'</section>';}
 var g=P.gez;
 if(g.y.length+g.t.length+g.d.length){S.push(["gez","Gezgin için"]);
  h+='<section class="sc gzn" id="gez">'+sn()+'<h2>Gezgin için</h2><div class="uc">'+
   kol("Yasak","y",g.y,'<path d="M4 4l16 16M20 4L4 20"/>')+kol("Tehlike","t",g.t,'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>')+kol("Bilmeye değer","d",g.d,'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>')+'</div></section>';}
 if(tk){S.push(["ar","Armağan"]);
  h+='<section class="sc ar" id="ar">'+sn()+'<h2>Armağan</h2><div class="mono sb">Konfederasyon\'a bıraktığı teknoloji · 15.000 yıl sonra</div><p class="bg2">'+esc(tk[2])+'</p></section>';}
 if(GL.length){S.push(["rf",FL?"Teknoloji":"Panolar"]);
  h+='<section class="sc rfs" id="rf">'+sn()+'<h2>'+(FL?'Teknoloji dosyası':'Bilgi panoları')+'</h2><div class="mono sb">'+GL.length+' referans görsel · tıklayıp büyüt</div><div class="gl">'+GL.map(function(g,i){return'<button type="button" class="gi" data-g="'+i+'"><img loading="lazy" alt="" src="profil/gorsel/'+K+'/'+g[0]+'t.jpg"><span>'+esc(g[1])+'</span></button>';}).join("")+'</div></section>';}
 h+='</div>'+rail(P,pl,gl,durum,ys,GL,FL,no)+'</div>';
 var pv=hi>0?HV[hi-1]:null,nx=hi>=0&&hi<HV.length-1?HV[hi+1]:null;
 h+='<footer class="ft">'+(pv?'<a href="gezegen.html#'+esc(pv[0])+'" class="pr"><span class="mono">← Önceki</span><b>'+esc(pv[1])+'</b></a>':'<span></span>')+'<a class="ds" href="dunyalar.html#'+esc(K)+'">Tüm dünyalar</a><a class="ds" href="galaksi/index.html?solo=1&planet='+encodeURIComponent(K)+'">Haritada gör</a>'+(nx?'<a href="gezegen.html#'+esc(nx[0])+'" class="nx"><span class="mono">Sonraki →</span><b>'+esc(nx[1])+'</b></a>':'<span></span>')+'</footer>';
 gz.innerHTML=h;document.title=P.ad+" — Gezgin Dosyası";
 rt.innerHTML=S.map(function(s,i){return'<a href="#'+s[0]+'" data-s="'+s[0]+'"><i></i><span>'+esc(s[1])+'</span></a>';}).join("")+'<u id="rf"></u>';
 rt.addEventListener("click",function(e){var a=e.target.closest("a");if(!a)return;e.preventDefault();var t=document.getElementById(a.dataset.s);if(t)t.scrollIntoView({behavior:"smooth",block:"start"});});
 var pp=document.getElementById("pp");gz.querySelectorAll(".ch button").forEach(function(b){b.addEventListener("click",function(){var on=gz.querySelector(".ch button.on");if(on)on.classList.remove("on");if(on===b){pp.textContent="";return;}b.classList.add("on");pp.innerHTML=mk(P.terim[+b.dataset.i][1]);});});
 gz.querySelectorAll(".tb").forEach(function(tb){var bs=tb.querySelectorAll("nav button"),ps2=tb.querySelectorAll(".pq");bs.forEach(function(b,i){b.addEventListener("click",function(){bs.forEach(function(x,j){x.classList.toggle("on",i===j);ps2[j].hidden=i!==j;});});});});
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("v");}});},{threshold:.12});gz.querySelectorAll(".sc").forEach(function(s){io.observe(s);});
 gz.querySelectorAll(".tb2 button").forEach(function(b){b.addEventListener("click",function(){b.parentNode.classList.toggle("on");});});
 gz.querySelectorAll(".hp").forEach(function(a){a.addEventListener("click",function(e){e.preventDefault();var t=document.getElementById("rf");if(t)t.scrollIntoView({behavior:"smooth"});});});
 lightbox(GL);
 var secs=S.map(function(s){return document.getElementById(s[0]);}),links=rt.querySelectorAll("a"),rf=document.getElementById("rf");
 function sc(){var y=innerHeight*.4,cur=0;secs.forEach(function(s,i){if(s&&s.getBoundingClientRect().top<y)cur=i;});links.forEach(function(a,i){a.classList.toggle("on",i===cur);});rf.style.height=(cur/(Math.max(1,secs.length-1))*100)+"%";}
 addEventListener("scroll",sc,{passive:true});sc();
 var bg=gz.querySelector(".bg"),ph=gz.querySelector(".ph");var vd=ph.querySelector("video");if(vd){vd.addEventListener("loadeddata",function(){vd.hidden=false;vd.play().catch(function(){});});vd.addEventListener("error",function(){vd.remove();});}addEventListener("scroll",function(){if(scrollY<innerHeight){bg.style.transform="translateY("+(scrollY*.18)+"px) scale(1.15)";ph.style.transform="translateY("+(scrollY*.1)+"px)";}},{passive:true});
}
function tabs(id,alt){if(!alt||!alt.length)return"";return'<div class="tb"><nav>'+alt.map(function(a,i){return'<button type="button" class="'+(i?'':'on')+'">'+esc(a[0].replace(/\{\{|\}\}/g,""))+'</button>';}).join("")+'</nav><div class="pnl">'+alt.map(function(a,i){return'<div class="pq"'+(i?' hidden':'')+'>'+ps([a[1]])+'</div>';}).join("")+'</div></div>';}
function kol(t,c,a,ic){if(!a.length)return"";return'<div class="k '+c+'"><h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+ic+'</svg>'+t+'</h3><ul>'+a.map(function(x){return'<li>'+mk(x)+'</li>';}).join("")+'</ul></div>';}

function rail(P,pl,gl,durum,ys,GL,FL,no){
 var e=(pl.eyebrow||"");if(pl.card&&pl.card.tahmini)e=e.replace(/^Sektör\s+[IVXLC]+\s*[·\-–]\s*/,"");e=e.replace(/\s*\((?:henüz atanmamış|konum belirsiz)\)/gi,"");
 var R=function(a,b){return b?'<div class="rw"><span class="mono">'+a+'</span><b>'+esc(b)+'</b></div>':"";};
 var h='<aside class="rl" id="rl"><div class="kc"><div class="mono kh">Künye</div>'+R("Kayıt",no)+R("Galaksi",gl.name)+R("Sınıf",e)+R("Durum",durum)+
  (P.aks&&P.aks.length?'<div class="rw"><span class="mono">Aksiyom</span>'+P.aks.map(function(a){return'<b>'+esc(a[0])+" · "+esc(a[1])+'</b>';}).join("")+'</div>':"")+
  (ys.length?R("Canlı türü",ys.length+" tür"):"")+(GL.length?R(FL?"Teknoloji dosyası":"Bilgi panosu",GL.length+" görsel"):"")+'</div>';
 if(P.terim&&P.terim.length)h+='<div class="kc"><div class="mono kh">Sözcükler</div>'+P.terim.map(function(t,i){return'<div class="tb2"><button type="button">'+esc(t[0])+'<i>+</i></button><p>'+mk(t[1])+'</p></div>';}).join("")+'</div>';
 if(GL.length)h+='<div class="kc"><div class="mono kh">'+(FL?"Teknoloji referansı":"Bilgi panoları")+'</div><div class="th">'+GL.slice(0,4).map(function(g,i){return'<button type="button" class="gi" data-g="'+i+'"><img loading="lazy" alt="" src="profil/gorsel/'+K+'/'+g[0]+'t.jpg"></button>';}).join("")+'</div><a class="hp" href="#rf" data-s="rf">Hepsini gör · '+GL.length+' →</a></div>';
 return h+'</aside>';}
function lightbox(GL){
 if(!GL.length)return;var lb=document.createElement("div");lb.className="lb";lb.hidden=true;lb.innerHTML='<button class="x" type="button" aria-label="Kapat">✕</button><button class="pv" type="button" aria-label="Önceki">‹</button><figure><img alt=""><figcaption></figcaption></figure><button class="nx2" type="button" aria-label="Sonraki">›</button>';document.body.appendChild(lb);
 var im=lb.querySelector("img"),cp=lb.querySelector("figcaption"),cur=0;
 function show(i){cur=(i+GL.length)%GL.length;im.src="profil/gorsel/"+K+"/"+GL[cur][0]+".jpg";cp.textContent=GL[cur][1]+"  ·  "+(cur+1)+" / "+GL.length;}
 function ac(i){show(i);lb.hidden=false;document.documentElement.style.overflow="hidden";}
 function kp(){lb.hidden=true;im.src="";document.documentElement.style.overflow="";}
 document.addEventListener("click",function(e){var g=e.target.closest(".gi");if(g&&!lb.contains(g)){ac(+g.dataset.g);return;}if(e.target.closest(".x")||e.target===lb)kp();if(e.target.closest(".pv"))show(cur-1);if(e.target.closest(".nx2"))show(cur+1);});
 document.addEventListener("keydown",function(e){if(lb.hidden)return;if(e.key==="Escape")kp();if(e.key==="ArrowLeft")show(cur-1);if(e.key==="ArrowRight")show(cur+1);});
}
if(hi<0){gz.innerHTML='<p class="yk">Bu dünya için dosya bulunamadı. <a href="dunyalar.html">Dünyalara dön</a></p>';return;}
yukle(K,function(P){if(!P){gz.innerHTML='<p class="yk">Bu dünya için ayrıntılı dosya henüz yok. <a href="dunyalar.html#'+esc(K)+'">Dünya kartına dön</a></p>';return;}ciz(P);});
addEventListener("hashchange",function(){location.reload();});
})();
