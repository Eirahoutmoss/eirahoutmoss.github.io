(function(){
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
var AC={};(window.HAVUZ||[]).forEach(function(h){AC[h[0]]=h[3];});
var Y=window.YASAM.slice().sort(function(a,b){return a[2].localeCompare(b[2],"tr");}),sr=document.getElementById("sr");
document.getElementById("sy").textContent=Y.length+" tür · "+new Set(Y.map(function(y){return y[0];})).size+" dünya";
sr.innerHTML=Y.map(function(y,i){return'<article class="kd" data-i="'+i+'" style="--c:'+(AC[y[0]]||"#d9a066")+'"><div class="im"><img loading="lazy" alt="" src="gorsel/'+y[0]+'.jpg"></div><div class="nm">'+esc(y[2])+'</div><div class="no">'+esc(y[1])+'</div><div class="tx"><div class="mono">'+esc(y[1])+'</div><h3>'+esc(y[2])+'</h3><p>'+esc(y[3])+'</p><a href="dunyalar.html#'+y[0]+'">Dünyayı gör →</a></div></article>';}).join("");
sr.addEventListener("click",function(e){var k=e.target.closest(".kd");if(!k||e.target.closest("a"))return;var on=sr.querySelector(".kd.on");if(on&&on!==k)on.classList.remove("on");k.classList.toggle("on");setTimeout(function(){k.scrollIntoView({inline:"center",block:"nearest",behavior:"smooth"});},60);});
var q=document.getElementById("q");q.addEventListener("input",function(){var t=q.value.toLocaleLowerCase("tr").trim(),n=0;sr.querySelectorAll(".kd").forEach(function(k,i){var y=Y[i],ok=!t||(y[2]+" "+y[1]).toLocaleLowerCase("tr").indexOf(t)>-1;k.classList.toggle("gz",!ok);if(ok)n++;if(!ok)k.classList.remove("on");});document.getElementById("sy").textContent=t?n+" tür bulundu":Y.length+" tür · "+new Set(Y.map(function(y){return y[0];})).size+" dünya";sr.scrollLeft=0;});
sr.addEventListener("wheel",function(e){if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){sr.scrollLeft+=e.deltaY;e.preventDefault();}},{passive:false});
})();
