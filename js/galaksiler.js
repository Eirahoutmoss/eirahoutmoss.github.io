(function(){
var Q=window.QUL,G=Q.galaxies.filter(function(g){return !g.bg;}),P=Q.planets;
var KIND={spiral:"Sarmal",elliptical:"Eliptik",irregular:"Düzensiz",veil:"Perde",mist:"Sis"};
var f={q:"",k:"*",d:false},izg=document.getElementById("izg"),det=document.getElementById("det");
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];});}
function tem(s){return String(s||"").replace(/\s*\((?:henüz atanmamış|konum belirsiz)\)/gi,"").trim();}
function no(i){return"№ "+("00"+(i+1)).slice(-3);}
var cnt={};P.forEach(function(p){cnt[p.gal]=(cnt[p.gal]||[]);cnt[p.gal].push(p);});
function rnd(s){return function(){s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function renk(g){var t=g.tint||[1,.85,.65],m=Math.max.apply(null,t),c=t.map(function(v){return Math.round(Math.min(255,60+195*v/m*.9+0));});return"rgb("+c.join(",")+")";}
function motif(g){var r=rnd(g.seed||7),h="",i,a,t,x,y;
 if(g.kind==="spiral"){var n=g.arms||2;for(var k=0;k<n;k++){var d="M100 60";for(i=0;i<=40;i++){t=i/40;a=k*Math.PI*2/n+t*5.2;var rr=4+t*54;d+=" L"+(100+Math.cos(a)*rr*1.55).toFixed(1)+" "+(60+Math.sin(a)*rr*.62).toFixed(1);}h+='<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="1.2"/>';}
  for(i=0;i<46;i++){a=r()*6.283;var q=Math.pow(r(),.7)*56;h+='<circle cx="'+(100+Math.cos(a)*q*1.55).toFixed(1)+'" cy="'+(60+Math.sin(a)*q*.62).toFixed(1)+'" r="'+(.5+r()*.9).toFixed(1)+'" fill="currentColor"/>';}
  h+='<circle cx="100" cy="60" r="3.5" fill="currentColor"/>';}
 else if(g.kind==="elliptical"){for(i=1;i<=5;i++)h+='<ellipse cx="100" cy="60" rx="'+(i*17)+'" ry="'+(i*10)+'" fill="none" stroke="currentColor" stroke-width="'+(i>3?.7:1.1)+'"/>';h+='<circle cx="100" cy="60" r="3" fill="currentColor"/>';}
 else if(g.kind==="irregular"){for(i=0;i<34;i++){x=30+r()*140;y=18+r()*84;h+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="'+(.7+r()*2.6).toFixed(1)+'" fill="currentColor"/>';}h+='<path d="M40 70 Q80 30 110 62 T170 48" fill="none" stroke="currentColor" stroke-width=".8"/>';}
 else if(g.kind==="veil"){for(i=0;i<9;i++)h+='<path d="M10 '+(18+i*10)+' Q60 '+(8+i*12)+' 100 '+(18+i*10)+' T190 '+(18+i*10)+'" fill="none" stroke="currentColor" stroke-width=".9"/>';}
 else{for(i=0;i<70;i++){x=20+r()*160;y=15+r()*90;h+='<circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r=".8" fill="currentColor"/>';}h+='<ellipse cx="100" cy="60" rx="70" ry="26" fill="none" stroke="currentColor" stroke-width=".6" stroke-dasharray="2 4"/>';}
 return h;}
function svg(g,c){return'<svg viewBox="0 0 200 120" aria-hidden="true"'+(c?' class="'+c+'"':'')+'>'+motif(g)+'</svg>';}
function ey(g){var a=[];if(g.sector)a.push("Sektör "+g.sector);a.push(KIND[g.kind]||g.kind);var n=(cnt[g.id]||[]).length;if(n)a.push(n+" dünya");return a.join(" · ");}
function liste(){return G.map(function(g,i){return{g:g,i:i};}).filter(function(o){var g=o.g;
 if(f.k!=="*"&&g.kind!==f.k)return false;if(f.d&&!(cnt[g.id]||[]).length)return false;
 if(f.q&&(tem(g.name)+" "+ey(g)).toLocaleLowerCase("tr").indexOf(f.q)<0)return false;return true;});}
function ciz(){var L=liste();document.getElementById("say").textContent=L.length;
 izg.innerHTML=L.map(function(o){var g=o.g;return'<button class="gp" data-i="'+o.i+'" style="--ac:'+renk(g)+'"><div class="no mono"><span>'+no(o.i)+'</span><span>'+(g.sector?"S-"+g.sector:"—")+'</span></div>'+svg(g)+'<h3>'+esc(tem(g.name))+'</h3><div class="ey">'+esc(ey(g))+'</div></button>';}).join("");}
function ac(g,b){var on=izg.querySelector(".gp.on");if(on)on.classList.remove("on");if(b)b.classList.add("on");
 var L=cnt[g.id]||[],h='<button class="kp" id="kp">KAPAT ✕</button>'+svg(g,"big")+'<div class="ic"><div class="mono" style="color:var(--mute)">'+no(G.indexOf(g))+'</div><h2>'+esc(tem(g.name))+'</h2><div class="ey mono">'+esc(ey(g))+'</div>';
 if(L.length){h+='<h4>Dünyalar</h4><div class="gl">'+L.map(function(p){return'<a href="dunyalar.html#'+encodeURIComponent(p.key)+'">'+esc(p.title)+'<span>→</span></a>';}).join("")+'</div>';}
 h+='<a class="git" href="galaksi/index.html?solo=1'+(L.length?'&planet='+encodeURIComponent(L[0].key):'')+'">Haritada gör →</a></div>';
 det.innerHTML=h;det.style.setProperty("--ac",renk(g));det.scrollTop=0;det.classList.add("ac");document.getElementById("kp").onclick=kapat;}
function kapat(){det.classList.remove("ac");var on=izg.querySelector(".gp.on");if(on)on.classList.remove("on");}
izg.addEventListener("click",function(e){var b=e.target.closest(".gp");if(b)ac(G[+b.dataset.i],b);});
document.addEventListener("keydown",function(e){if(e.key==="Escape")kapat();});
var T=document.getElementById("tur"),kc={};G.forEach(function(g){kc[g.kind]=(kc[g.kind]||0)+1;});
function tur(){var h='<button data-t="*" class="'+(f.k==="*"?"on":"")+'">Tümü <b>'+G.length+'</b></button>';Object.keys(kc).forEach(function(k){h+='<button data-t="'+k+'" class="'+(f.k===k?"on":"")+'">'+(KIND[k]||k)+' <b>'+kc[k]+'</b></button>';});T.innerHTML=h;}
T.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;f.k=b.dataset.t;tur();ciz();});
document.getElementById("q").addEventListener("input",function(e){f.q=e.target.value.toLocaleLowerCase("tr").trim();ciz();});
document.getElementById("dn").addEventListener("change",function(e){f.d=e.target.checked;ciz();});
tur();ciz();
})();
