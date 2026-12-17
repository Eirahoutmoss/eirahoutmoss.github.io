(function(){
var E=window.EVREN,cv=document.getElementById("hrt");if(!E||!cv||!window.QFILTRE)return;
var x=cv.getContext("2d"),W,H=210,D=Math.min(devicePixelRatio||1,2),G=E.filter(function(e){return !e[9];}).map(function(e){return{id:e[0],n:e[1].replace(/\s*\(.*\)/,""),x:e[2],z:e[4],R:e[5],t:e[7],w:e[8],lab:e[0]!=="unas"};});
var mx=-1,my=-1,sel="",hov=-1,t0=performance.now();
function boy(){W=cv.clientWidth;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);}boy();addEventListener("resize",boy);
var mnx=1e9,mxx=-1e9,mnz=1e9,mxz=-1e9;G.forEach(function(g){mnx=Math.min(mnx,g.x);mxx=Math.max(mxx,g.x);mnz=Math.min(mnz,g.z);mxz=Math.max(mxz,g.z);});
function P(g){var s=Math.min((W-28)/(mxx-mnx),(H-28)/(mxz-mnz));return[W/2+(g.x-(mnx+mxx)/2)*s,H/2+(g.z-(mnz+mxz)/2)*s];}
cv.addEventListener("pointermove",function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
cv.addEventListener("pointerleave",function(){mx=-1;});
cv.addEventListener("click",function(){if(hov<0){sel="";QFILTRE("");return;}var g=G[hov];if(!g.w)return;sel=(sel===g.id)?"":g.id;QFILTRE(sel);});
function ciz(now){var t=(now-t0)/1000;x.clearRect(0,0,W,H);
 x.strokeStyle="rgba(242,233,216,.12)";x.lineWidth=1;[.3,.62,.95].forEach(function(k){x.beginPath();x.ellipse(W/2,H/2,(W/2-6)*k,(H/2-6)*k,0,0,6.2832);x.stroke();});
 hov=-1;var bd=22;
 G.forEach(function(g,i){var p=P(g);g.p=p;if(mx>=0&&g.w){var d=Math.hypot(p[0]-mx,p[1]-my);if(d<bd){bd=d;hov=i;}}});
 G.forEach(function(g,i){var p=g.p,c="rgba("+(g.t[0]*255|0)+","+(g.t[1]*255|0)+","+(g.t[2]*255|0)+",",on=g.id===sel,h=i===hov,dim=sel&&!on;
  var r=g.w?2.2+Math.min(g.w,5)*.5:1.2;x.fillStyle=c+(dim?.18:g.w?.95:.4)+")";x.beginPath();x.arc(p[0],p[1],r+(h||on?1.5:0),0,6.2832);x.fill();
  if(g.w&&!dim){x.strokeStyle=c+(.25+.2*Math.sin(t*1.5+i))+")";x.beginPath();x.arc(p[0],p[1],r+4+Math.sin(t*1.5+i)*1,0,6.2832);x.stroke();}
  if(on||h){x.strokeStyle="#f2e9d8";x.setLineDash([2,3]);x.beginPath();x.arc(p[0],p[1],r+8,0,6.2832);x.stroke();x.setLineDash([]);}});
 var s=sel?G.filter(function(g){return g.id===sel;})[0]:hov>=0?G[hov]:null;
 x.font="500 10px 'Spline Sans Mono',monospace";x.fillStyle=s?"#f2e9d8":"#a89b86";x.textAlign="left";
 x.fillText(s?(s.n.toUpperCase()+" · "+s.w+" DÜNYA"+(sel?"  ✕":"")):"BİR GALAKSİ SEÇ",2,H-2);
 cv.style.cursor=hov>=0?"pointer":"default";requestAnimationFrame(ciz);}
requestAnimationFrame(ciz);
})();
