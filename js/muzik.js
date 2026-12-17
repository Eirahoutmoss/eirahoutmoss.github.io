(function(){
var L=(window.QUL_MUZIK||[]),a=new Audio(),$=function(i){return document.getElementById(i);};
a.preload="metadata";var vol=.6,ducked=false,i=0,fails=0,on=false,rampT;
try{var v=localStorage.getItem("qyv");if(v!=null)vol=+v;}catch(e){}
$("mvl").value=Math.round(vol*100);
function eff(){return ducked?vol*.06:vol;}
function etk(p){$("mp").classList.toggle("on",p);$("mpp").textContent=p?"⏸":"▶";}
function git(k,cal){i=(k+L.length)%L.length;a.src=L[i].f.split("/").map(function(s,n){return n?encodeURIComponent(s):s;}).join("/");$("mt").textContent=L[i].t;
 [].forEach.call($("ml").children,function(li,n){li.classList.toggle("a",n===i);});
 if(cal){var p=a.play();if(p&&p.catch)p.catch(function(){etk(false);});}}
a.addEventListener("play",function(){etk(true);});a.addEventListener("pause",function(){etk(false);});
a.addEventListener("ended",function(){git(i+1,true);});
a.addEventListener("error",function(){if(++fails<L.length)git(i+1,true);});
a.addEventListener("playing",function(){fails=0;});
function ramp(){clearInterval(rampT);a.volume=0;var t=0;rampT=setInterval(function(){t+=1;a.volume=Math.min(eff(),eff()*t/30);if(t>=30)clearInterval(rampT);},100);}
window.Muzik={baslat:function(){if(!L.length||on)return;on=true;$("mp").hidden=false;
  $("ml").innerHTML=L.map(function(t,k){return'<li data-k="'+k+'"><span>'+(k+1)+'</span>'+t.t.replace(/</g,"&lt;")+'</li>';}).join("");
  git(Math.floor(Math.random()*L.length),true);ramp();}};
$("mpp").onclick=function(){if(a.paused){var p=a.play();if(p&&p.catch)p.catch(function(){});}else a.pause();};
$("mpv").onclick=function(){git(i-1,true);};$("mnx").onclick=function(){git(i+1,true);};
$("mvl").oninput=function(){vol=this.value/100;a.volume=eff();try{localStorage.setItem("qyv",vol);}catch(e){}};
$("mls").onclick=function(e){e.stopPropagation();$("ml").classList.toggle("ac");};
$("ml").onclick=function(e){var li=e.target.closest("li");if(li){git(+li.dataset.k,true);$("ml").classList.remove("ac");}};
document.addEventListener("click",function(e){if(!e.target.closest(".mp"))$("ml").classList.remove("ac");});
addEventListener("message",function(e){var d=e.data;if(d&&typeof d.qulDuck==="boolean"){ducked=d.qulDuck;a.volume=eff();}});
})();
