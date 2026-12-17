(function(){
var E=window.EVREN,g=document.getElementById("gir");if(!E||!g)return;
var cv=document.createElement("canvas");cv.id="mc";g.insertBefore(cv,document.getElementById("cv").nextSibling);
var cv2=document.createElement("canvas");cv2.id="ml";g.appendChild(cv2);var x1=cv.getContext("2d"),x2=cv2.getContext("2d"),x=x1,W,H,D=Math.min(devicePixelRatio||1,1.5),red=matchMedia("(prefers-reduced-motion:reduce)").matches;
function boy(){W=cv.clientWidth;H=cv.clientHeight;[cv,cv2].forEach(function(c){c.width=W*D;c.height=H*D;});x1.setTransform(D,0,0,D,0,0);x2.setTransform(D,0,0,D,0,0);}boy();addEventListener("resize",boy);
var SP={};function spr(t){var k=t.join();if(SP[k])return SP[k];var c=document.createElement("canvas");c.width=c.height=64;var q=c.getContext("2d"),gr=q.createRadialGradient(32,32,0,32,32,32),r=t[0]*255|0,gg=t[1]*255|0,b=t[2]*255|0;
 gr.addColorStop(0,"rgba(255,255,255,.95)");gr.addColorStop(.16,"rgba("+r+","+gg+","+b+",.6)");gr.addColorStop(1,"rgba("+r+","+gg+","+b+",0)");q.fillStyle=gr;q.fillRect(0,0,64,64);return SP[k]=c;}
function rnd(s){s=Math.sin(s*127.1)*43758.5453;return s-Math.floor(s);}
var G=E.map(function(e){var n=e[1].replace(/\s*\(.*\)/,"");return{id:e[0],n:n,lab:(e[0]==="unas"||e[9])?"":n,x:e[2]/4200,y:e[3]/4200,z:e[4]/4200,R:e[5],k:e[6],t:e[7],w:e[8],s:e[10]};});
var A=G.map(function(){return{};});
var lx=0,ly=0,tx=0,ty=0,mx=0,idle=0,aktif=false,t0=performance.now(),last=t0,LR=130;
g.addEventListener("pointermove",function(e){var r=g.getBoundingClientRect();tx=e.clientX-r.left;ty=e.clientY-r.top;mx=tx/W*2-1;aktif=true;idle=0;});
g.addEventListener("pointerleave",function(){idle=9;});
function proj(t,zoom){var a=t*.011+mx*.22,ca=Math.cos(a),sa=Math.sin(a),p=.5,cp=Math.cos(p),sp=Math.sin(p),S=Math.max(W,H)*.8*zoom;
 for(var i=0;i<G.length;i++){var q=G[i],X=q.x*ca-q.z*sa,Z=q.x*sa+q.z*ca,Y=q.y*cp-Z*sp,Z2=q.y*sp+Z*cp,k=2.6/(2.6+Z2),o=A[i];o.sx=W/2+X*k*S;o.sy=H*.5+Y*k*S;o.k=k;o.sz=(7+q.R*.07)*k*Math.max(zoom,.6);}}
function arms(q,cx,cy,sz,t,al,tilt){var n=q.k==="spiral"?2:0,c=q.t,col="rgba("+(c[0]*255|0)+","+(c[1]*255|0)+","+(c[2]*255|0)+",";
 var rot=q.s+t*.15,cr=Math.cos(rot),sr=Math.sin(rot);
 for(var a=0;a<(n||1);a++)for(var j=0;j<24;j++){var u=j/24,th=u*5+a*Math.PI+(n?0:rnd(q.s+j)*6),r=sz*(.08+.5*u)*(n?1:.7+rnd(q.s*3+j)*.6),px=Math.cos(th)*r,py=Math.sin(th)*r*tilt;
  x.fillStyle=col+(al*(1-u*.65)).toFixed(2)+")";var X=cx+px*cr-py*sr,Y=cy+px*sr+py*cr;x.fillRect(X-1,Y-1,2.2,2.2);}}
function ciz(now){var t=Math.max(0,(now-t0)/1000),dt=Math.min(.05,(now-last)/1000);last=now;idle+=dt;
 var zoom=red?1:.45+.55*(1-Math.exp(-t/1.7)),vis=Math.min(1,t/2.2);
 x.clearRect(0,0,W,H);proj(t,zoom);
 x.globalCompositeOperation="lighter";
 for(var i=0;i<G.length;i++){var o=A[i],q=G[i];if(o.sx<-60||o.sx>W+60||o.sy<-60||o.sy>H+60)continue;var sz=o.sz*2;x.globalAlpha=vis*(q.id==="home"?.9:.42)*(.5+o.k*.5);x.drawImage(spr(q.t),o.sx-sz/2,o.sy-sz/2,sz,sz);}

 x.globalAlpha=1;x.globalCompositeOperation="source-over";x=x2;x.clearRect(0,0,W,H);
 if(idle>3||!aktif){var w=t*.23;tx=W*.5+Math.cos(w)*W*.3;ty=H*.5+Math.sin(w*1.31)*H*.22;}
 var mt=tx,my2=ty,md=230;for(var m=0;m<G.length;m++){if(!G[m].lab)continue;var dd=Math.hypot(A[m].sx-tx,A[m].sy-ty);if(dd<md){md=dd;mt=tx+(A[m].sx-tx)*.6;my2=ty+(A[m].sy-ty)*.6;}}
 lx+=(mt-lx)*.07;ly+=(my2-ly)*.07;LR=Math.min(135,Math.max(88,W*.1))*(red?1:Math.min(1,t/1.6));
 var M=2.7,best=-1,bd=1e9;
 x.save();x.beginPath();x.arc(lx,ly,LR,0,6.2832);x.clip();
 x.fillStyle="rgba(10,8,6,.62)";x.fillRect(lx-LR,ly-LR,LR*2,LR*2);
 x.globalCompositeOperation="lighter";
 for(i=0;i<G.length;i++){o=A[i];q=G[i];var dx=(o.sx-lx)*M,dy=(o.sy-ly)*M,d=Math.hypot(dx,dy);if(d>LR+o.sz*M)continue;var cx=lx+dx,cy=ly+dy,s2=o.sz*M;
  x.globalAlpha=.8;x.drawImage(spr(q.t),cx-s2,cy-s2,s2*2,s2*2);x.globalAlpha=1;arms(q,cx,cy,s2*1.5,t,.8,.5);
  if(q.lab&&d<bd){bd=d;best=i;}}
 x.restore();x.globalCompositeOperation="source-over";
 var ac=getComputedStyle(g).getPropertyValue("--ac").trim()||"#d9a066";
 x.strokeStyle="rgba(242,233,216,.55)";x.lineWidth=1;x.beginPath();x.arc(lx,ly,LR,0,6.2832);x.stroke();
 x.strokeStyle="rgba(242,233,216,.35)";x.beginPath();for(i=0;i<72;i++){var a=i/72*6.2832+t*.05,r1=LR+4,r2=LR+(i%6?8:14);x.moveTo(lx+Math.cos(a)*r1,ly+Math.sin(a)*r1);x.lineTo(lx+Math.cos(a)*r2,ly+Math.sin(a)*r2);}x.stroke();
 x.strokeStyle="rgba(242,233,216,.4)";x.beginPath();x.moveTo(lx-8,ly);x.lineTo(lx+8,ly);x.moveTo(lx,ly-8);x.lineTo(lx,ly+8);x.stroke();
 if(best>=0&&bd<LR*.8){q=G[best];x.strokeStyle=ac;x.setLineDash([3,4]);x.beginPath();x.arc(lx,ly,Math.max(14,A[best].sz*M*.9),0,6.2832);x.stroke();x.setLineDash([]);
  var tx2=lx,ty2=ly+LR+34;x.textAlign="center";x.fillStyle="#f2e9d8";x.font="900 20px 'Big Shoulders Display',sans-serif";x.fillText(q.n.toUpperCase(),tx2,ty2);
  x.fillStyle="#a89b86";x.font="500 11px 'Spline Sans Mono',monospace";x.fillText(q.w?q.w+(q.w>1?" DÜNYA":" DÜNYA"):"",tx2,ty2+18);}
x=x1;requestAnimationFrame(ciz);}
requestAnimationFrame(ciz);
})();
