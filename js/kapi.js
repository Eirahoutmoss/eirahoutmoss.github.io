(function(){
var K=document.getElementById("kapi"),fr=document.getElementById("fr"),NS="http://www.w3.org/2000/svg",H0=40;
/* tik halkası */
var tk=document.getElementById("tk");for(var i=0;i<120;i++){var a=i/120*Math.PI*2,r1=296,r2=i%10===0?276:i%5===0?284:290,l=document.createElementNS(NS,"line");
 l.setAttribute("x1",300+Math.cos(a)*r1);l.setAttribute("y1",300+Math.sin(a)*r1);l.setAttribute("x2",300+Math.cos(a)*r2);l.setAttribute("y2",300+Math.sin(a)*r2);tk.appendChild(l);}
/* yörüngeler (dönmüş elipsler, gezegen noktaları bu yollar üzerinde döner) */
var ob=document.createElementNS(NS,"g");ob.setAttribute("class","ob");document.getElementById("ust1").insertBefore(ob,document.querySelector("#ust1 .pt"));
[["o1",262,92,24],["o2",262,92,-38],["o3",226,64,84]].forEach(function(o){var p=document.createElementNS(NS,"path"),d="";
 for(var k=0;k<=120;k++){var t=k/120*Math.PI*2,x=o[1]*Math.cos(t),y=o[2]*Math.sin(t),c=Math.cos(o[3]*Math.PI/180),s=Math.sin(o[3]*Math.PI/180);d+=(k?"L":"M")+(300+x*c-y*s).toFixed(1)+" "+(300+x*s+y*c).toFixed(1);}
 p.setAttribute("d",d+"Z");p.setAttribute("id",o[0]);p.setAttribute("pathLength","1");ob.appendChild(p);});
/* başlık: harf harf */
var h=document.getElementById("kh"),tx=h.textContent,o="",n=0;tx.split(" ").forEach(function(w){o+='<span class="w">';w.split("").forEach(function(ch){o+='<i style="animation-delay:'+(.5+n*.07).toFixed(2)+'s">'+ch+'</i>';n++;});o+="</span> ";});h.innerHTML=o;
/* yıldızlar */
var cv=document.getElementById("kcv"),x=cv.getContext("2d"),W,Hh,D=Math.min(devicePixelRatio||1,1.5);
function boy(){W=cv.clientWidth;Hh=cv.clientHeight;cv.width=W*D;cv.height=Hh*D;x.setTransform(D,0,0,D,0,0);}boy();addEventListener("resize",boy);
var S=[];for(var q=0;q<420;q++)S.push({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()*.98+.02,c:Math.random()});
var v=.02,vh=.02,son=performance.now(),run=true;
function ciz(t){if(!run)return;var dt=Math.min(.05,(t-son)/1000);son=t;v+=(vh-v)*.05;
 x.fillStyle="rgba(12,10,8,"+(v>.3?.3:.9)+")";x.fillRect(0,0,W,Hh);var cx=W/2,cy=Hh/2,f=Math.max(W,Hh)*.28;
 for(var i=0;i<S.length;i++){var s=S[i],pz=s.z;s.z-=v*dt;if(s.z<.02){s.x=Math.random()*2-1;s.y=Math.random()*2-1;s.z=1;pz=1;}
  var sx=cx+s.x/s.z*f,sy=cy+s.y/s.z*f;if(sx<-20||sx>W+20||sy<-20||sy>Hh+20){s.x=Math.random()*2-1;s.y=Math.random()*2-1;s.z=1;continue;}
  var al=Math.min(1,(1-s.z)*1.5+.15),r=(1-s.z)*1.8+.3;
  if(v>.3){var px=cx+s.x/pz*f,py=cy+s.y/pz*f;x.strokeStyle="rgba(255,236,205,"+al+")";x.lineWidth=r;x.beginPath();x.moveTo(px,py);x.lineTo(sx,sy);x.stroke();}
  else{x.fillStyle=s.c>.85?"rgba(255,200,150,"+al+")":s.c>.7?"rgba(170,200,255,"+al+")":"rgba(255,244,225,"+al+")";x.fillRect(sx,sy,r,r);}}
 requestAnimationFrame(ciz);}
requestAnimationFrame(ciz);
/* giriş */
var SAYFA={"giris":"giris.html","dunyalar":"dunyalar.html"},p0=new URLSearchParams(location.search).get("p"),hedef=SAYFA[(p0||"").replace(".html","")]||"giris.html";
if(p0&&/^galaksi/.test(p0))hedef="galaksi/index.html?solo=1";
var girdi=false;
function gir(muzik){if(girdi)return;girdi=true;if(muzik&&window.Muzik)Muzik.baslat();
 K.classList.add("acil");vh=1.4;
 setTimeout(function(){fr.src=hedef+(location.hash&&hedef==="dunyalar.html"?location.hash:"");},900);
 setTimeout(function(){K.classList.add("out");vh=.02;},1700);
 setTimeout(function(){run=false;K.remove();},3200);}
document.getElementById("km").onclick=function(){gir(true);};document.getElementById("ks").onclick=function(){gir(false);};
/* gezinme: sayfalar çerçevede açılır, müzik kesilmez */
function git(u){fr.src=u;}
document.addEventListener("click",function(e){var a=e.target.closest("#nv a,.ust .ad");if(!a||e.metaKey||e.ctrlKey)return;e.preventDefault();if(!girdi)return;git(a.getAttribute("href"));});
fr.addEventListener("load",function(){try{var pn=fr.contentWindow.location.pathname.replace("gezegen.html","dunyalar.html");[].forEach.call(document.querySelectorAll("#nv a"),function(a){var k=a.getAttribute("href").split("?")[0].replace(/^(\.\.\/)+/,"");a.classList.toggle("on",pn.slice(-k.length)===k);});}catch(e){}});
})();
