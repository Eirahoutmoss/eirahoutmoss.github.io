(function(){
var G=window.TEKNO,ix=document.getElementById("ix"),dt=document.getElementById("dt"),yv=document.getElementById("yv"),ip=document.getElementById("ip"),cv=document.getElementById("kb"),cx=cv.getContext("2d");
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
var L=[],n=0,TD=window.TKD||[];G=G.concat([["Dünyalardan",[["dunya","88 dünya","15.000 yıl sonra","",""]]]]);
ix.innerHTML=G.map(function(g){return"<h2>"+esc(g[0])+"</h2>"+g[1].map(function(t){L.push(t);n++;return'<button type="button" data-i="'+(n-1)+'"><i>'+("0"+n).slice(-2)+"</i>"+esc(t[1])+"</button>";}).join("");}).join("");
var slow=false,man=false;
function yz(){yv.textContent=slow?"Bölge yavaşlatıldı · kabuk kurulamaz":"Bölgeyi yavaşlat";yv.classList.toggle("on",slow);}
function sec(i){
 var t=L[i];ix.querySelectorAll("button").forEach(function(b,k){b.classList.toggle("on",k==i);});
 if(t[0]=="dunya"){dt.className="dt ls";dt.innerHTML='<div class="mono">Dünyaların Konfederasyon\'a bıraktığı teknolojiler · 15.000 yıl sonra</div><h1>Dünyalardan</h1><input id="tq" type="search" placeholder="dünya veya teknoloji ara" aria-label="Ara"><div class="gr" id="gr">'+TD.map(function(d){return'<article><div class="mono">'+esc(d[1])+"</div><p>"+esc(d[2])+'</p><a href="dunyalar.html#'+d[0]+'">Dünyayı gör →</a></article>';}).join("")+"</div>";
  var q=document.getElementById("tq");q.addEventListener("input",function(){var v=q.value.toLocaleLowerCase("tr").trim();document.querySelectorAll("#gr article").forEach(function(a,k){a.style.display=!v||(TD[k][1]+" "+TD[k][2]).toLocaleLowerCase("tr").indexOf(v)>-1?"":"none";});});
 }else{dt.className="dt";
 dt.innerHTML='<div class="mono">'+esc(t[2])+"</div><h1>"+esc(t[1])+"</h1>"+t[3].split("|").map(function(p){return"<p>"+esc(p)+"</p>";}).join("")+(t[4]?'<a href="dunyalar.html#'+t[4]+'">Dünyayı gör →</a>':"");}
 if(!man){slow=t[0]=="yavas";yz();}
 try{history.replaceState(null,"","#"+t[0]);}catch(e){}
}
ix.addEventListener("click",function(e){var b=e.target.closest("button");if(b){man=false;sec(+b.dataset.i);}});
yv.addEventListener("click",function(){slow=!slow;man=true;yz();});
var h=location.hash.slice(1),s0=0;L.forEach(function(t,i){if(t[0]==h)s0=i;});sec(s0);
/* alan */
var W,H,D=1,P=[],mx=-999,my=-999,cxp=0,cyp=0,last=0,tk=0,R=120;
function rs(){D=Math.min(2,window.devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;cx.setTransform(D,0,0,D,0,0);R=Math.min(150,Math.max(90,W*.1));
 P=[];var c=Math.round(W*H/2600);for(var i=0;i<c;i++){var z=Math.random();P.push({x:Math.random()*W,y:Math.random()*H,z:z,v:6+z*14,b:0,a:.25+z*.6});}}
window.addEventListener("resize",rs);rs();
window.addEventListener("pointermove",function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;tk=performance.now();ip.style.opacity=0;},{passive:true});
document.addEventListener("pointerleave",function(){mx=-999;});
function fr(now){
 var dtm=Math.min(.05,(now-last)/1000||.016);last=now;
 var idle=now-tk>3500||mx<0,tx,ty;
 if(idle){var q=now/1000;tx=W*.62+Math.cos(q*.35)*W*.22;ty=H*.4+Math.sin(q*.5)*H*.18;}else{tx=mx;ty=my;}
 cxp+=(tx-cxp)*Math.min(1,dtm*7);cyp+=(ty-cyp)*Math.min(1,dtm*7);
 cx.clearRect(0,0,W,H);
 for(var i=0;i<P.length;i++){var p=P[i],dx=p.x-cxp,dy=p.y-cyp,ins=dx*dx+dy*dy<R*R,tg=ins?(slow?-1:1):0;
  p.b+=(tg-p.b)*Math.min(1,dtm*(tg?6:2.2));
  var sp=slow&&ins?p.v*.02:p.v*(1+Math.max(0,p.b)*26);
  p.x+=sp*dtm;if(p.x>W+40){p.x=-40;p.y=Math.random()*H;}
  var len=Math.max(1,sp*.11);
  cx.strokeStyle="rgba(242,233,216,"+(p.a*(slow&&ins?.45:1))+")";cx.lineWidth=.6+p.z*.9;
  cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x-len,p.y);cx.stroke();}
 /* kabuk halkası */
 var g=cx.createRadialGradient(cxp,cyp,R*.55,cxp,cyp,R);g.addColorStop(0,"rgba(224,194,138,0)");g.addColorStop(1,slow?"rgba(168,155,134,.10)":"rgba(224,194,138,.12)");
 cx.fillStyle=g;cx.beginPath();cx.arc(cxp,cyp,R,0,6.283);cx.fill();
 cx.strokeStyle=slow?"rgba(168,155,134,.7)":"rgba(224,194,138,.85)";cx.lineWidth=1;cx.setLineDash(slow?[3,6]:[]);cx.beginPath();cx.arc(cxp,cyp,R,0,6.283);cx.stroke();cx.setLineDash([]);
 cx.fillStyle=slow?"#a89b86":"#e0c28a";cx.font="500 10px 'Spline Sans Mono',monospace";cx.textAlign="center";
 cx.fillText(slow?"YAVAŞLATILMIŞ · KABUK YOK":"KABUK · YEREL HIZ",cxp,cyp-R-9);
 requestAnimationFrame(fr);}
requestAnimationFrame(fr);
})();
