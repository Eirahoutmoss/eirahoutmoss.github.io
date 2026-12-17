(function(){
var g=document.getElementById("gir"),cv=document.getElementById("cv"),x=cv.getContext("2d");
var HV=(window.HAVUZ||[]).filter(function(h){return h[4];});for(var q=HV.length-1;q>0;q--){var r=Math.floor(Math.random()*(q+1)),tmp=HV[q];HV[q]=HV[r];HV[r]=tmp;}
HV.slice(0,5).forEach(function(h,n){var a=document.createElement("a");a.className="pn p"+(n+1)+" s"+[1,2,3,1,4][n];a.href="dunyalar.html#"+h[0];a.style.setProperty("--c",h[3]);a.dataset.k=h[0];
 a.innerHTML='<div class="fl"><div class="fr"><img alt="" src="gorsel/hero/'+h[0]+'.jpg"></div><span><b>'+h[1]+'</b><small class="mono">'+h[2]+'</small></span></div>';g.insertBefore(a,document.querySelector(".alt"));});
var NS="http://www.w3.org/2000/svg",us=document.createElementNS(NS,"svg");us.setAttribute("class","us");us.setAttribute("viewBox","0 0 600 600");
var ug='<g class="ut">';for(var u=0;u<144;u++){var ua=u/144*Math.PI*2,ur=u%12===0?272:u%6===0?280:286;ug+='<line x1="'+(300+Math.cos(ua)*294).toFixed(1)+'" y1="'+(300+Math.sin(ua)*294).toFixed(1)+'" x2="'+(300+Math.cos(ua)*ur).toFixed(1)+'" y2="'+(300+Math.sin(ua)*ur).toFixed(1)+'"/>';}
us.innerHTML=ug+'</g><circle cx="300" cy="300" r="296"/><circle class="u2" cx="300" cy="300" r="238"/><circle class="u3" cx="300" cy="300" r="170"/>';g.insertBefore(us,g.firstChild);
var cn=document.createElementNS(NS,"svg");cn.setAttribute("class","cns");cn.innerHTML='<polyline id="cnl" fill="none"/>';g.insertBefore(cn,document.querySelector(".pn"));
var red=matchMedia("(prefers-reduced-motion:reduce)").matches,W,H,D=Math.min(devicePixelRatio||1,1.5);
function boy(){W=cv.clientWidth;H=cv.clientHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);}
boy();addEventListener("resize",boy);
var N=red?160:520,S=[];for(var i=0;i<N;i++)S.push({x:Math.random()*2-1,y:Math.random()*2-1,z:Math.random()*.98+.02,c:Math.random()});
var v=.035,vh=.035,mx=0,my=0,tx=0,ty=0,warp=0,t0=performance.now(),son=t0,hz=false;
function ac(c){g.style.setProperty("--ac",c);}
function ciz(t){var dt=Math.min(.05,(t-son)/1000);son=t;
 mx+=(tx-mx)*.05;my+=(ty-my)*.05;
 v+=(vh-v)*.06;
 x.fillStyle="rgba(12,10,8,"+(warp?.35:.9)+")";x.fillRect(0,0,W,H);
 var cx=W/2-mx*40,cy=H/2-my*24,f=Math.max(W,H)*.55;
 for(var i=0;i<N;i++){var s=S[i],pz=s.z;s.z-=v*dt;
  if(s.z<.02){s.x=Math.random()*2-1;s.y=Math.random()*2-1;s.z=1;pz=1;}
  var sx=cx+s.x/s.z*f*.5,sy=cy+s.y/s.z*f*.5;
  if(sx<-20||sx>W+20||sy<-20||sy>H+20){s.x=Math.random()*2-1;s.y=Math.random()*2-1;s.z=1;continue;}
  var a=Math.min(1,(1-s.z)*1.5+.15),r=(1-s.z)*1.8+.3;
  if(v>.3){var px=cx+s.x/pz*f*.5,py=cy+s.y/pz*f*.5;x.strokeStyle="rgba(255,236,205,"+a+")";x.lineWidth=r;x.beginPath();x.moveTo(px,py);x.lineTo(sx,sy);x.stroke();}
  else{x.fillStyle=s.c>.85?"rgba(255,200,150,"+a+")":s.c>.7?"rgba(170,200,255,"+a+")":"rgba(255,244,225,"+a+")";x.fillRect(sx,sy,r,r);}}
 var gr=g.getBoundingClientRect(),O=[1,3,0,2,4],pts=[],PP=g.querySelectorAll(".pn");
 for(var z=0;z<O.length;z++){var el=PP[O[z]];if(!el)continue;var rr=el.getBoundingClientRect();pts.push((rr.left-gr.left+rr.width/2).toFixed(0)+","+(rr.top-gr.top+rr.width/4).toFixed(0));}
 var pl=document.getElementById("cnl");if(pl&&pts.length>1)pl.setAttribute("points",pts.join(" "));
 us.style.transform="translate("+(-mx*14).toFixed(1)+"px,"+(-my*9).toFixed(1)+"px)";
 var P=g.querySelectorAll(".pn");for(var k=0;k<P.length;k++){var d=[1,.7,1.2,.5,.35][k]||.6;P[k].style.transform="translate3d("+(-mx*d*34).toFixed(1)+"px,"+(-my*d*22).toFixed(1)+"px,0)";}
 requestAnimationFrame(ciz);}
if(!document.hidden)requestAnimationFrame(ciz);
g.addEventListener("pointermove",function(e){tx=e.clientX/W*2-1;ty=e.clientY/H*2-1;});
function ac2(){if(hz)return;hz=true;g.classList.add("hz");}
var ilk=false;try{ilk=!sessionStorage.qgirdi;sessionStorage.qgirdi=1;}catch(e){}
if(ilk&&!red){vh=.9;setTimeout(function(){vh=.035;},1300);setTimeout(ac2,2300);}else{document.querySelector(".bas").style.display="none";ac2();}
document.getElementById("atla").onclick=function(){document.querySelector(".bas").style.display="none";vh=.035;ac2();};
var P=g.querySelectorAll(".pn");P.forEach(function(p){p.addEventListener("pointerenter",function(){ac(getComputedStyle(p).getPropertyValue("--c"));});
 p.addEventListener("click",function(e){if(e.metaKey||e.ctrlKey)return;e.preventDefault();git(p.href);});});
document.getElementById("gb").addEventListener("click",function(e){e.preventDefault();git(this.href);});
function git(u){if(red){location.href=u;return;}warp=1;vh=1.6;g.style.transition="opacity .9s .15s";g.style.opacity=0;setTimeout(function(){location.href=u;},900);}
addEventListener("pageshow",function(e){if(e.persisted){g.style.opacity=1;warp=0;vh=.035;}});
})();
