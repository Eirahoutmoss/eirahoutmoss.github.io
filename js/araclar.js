(function(){
var fr=document.getElementById("fr"),ar=document.getElementById("ar"),b=document.getElementById("arb");if(!b)return;
var CSS='#tour,#hush,#atl,#home,#back,#tt{display:none!important}';
function doc(){try{return fr.contentDocument;}catch(e){return null;}}
function gal(){try{return /galaksi\/index\.html$/.test(fr.contentWindow.location.pathname);}catch(e){return false;}}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function kapat(){ar.hidden=true;b.classList.remove("on");}
function kur(){var d=doc();if(!d)return;
 var g=[["Hızlı",["tour","hush","back"]]],o="",tut=[];
 function btn(el){if(!el)return"";tut.push(el);return'<button type="button" data-i="'+(tut.length-1)+'">'+esc((el.textContent||"").trim())+'</button>';}
 o+='<details open><summary>Hızlı</summary><div>'+["tour","hush","back"].map(function(i){return btn(d.getElementById(i));}).join("")+'</div></details>';
 [].forEach.call(d.querySelectorAll("#tools .tp section"),function(s){var bs=[].filter.call(s.querySelectorAll(".tg > button"),function(x){return x.style.display!=="none";});if(!bs.length)return;
  o+='<details><summary>'+esc(s.querySelector("h4").textContent)+'</summary><div>'+bs.map(btn).join("")+'</div></details>';});
 ar.innerHTML=o;ar._t=tut;}
b.addEventListener("click",function(e){e.stopPropagation();if(!ar.hidden){kapat();return;}kur();
 var r=b.getBoundingClientRect();ar.style.left=Math.max(0,Math.min(r.left,innerWidth-ar.offsetWidth-8||r.left))+"px";ar.hidden=false;b.classList.add("on");
 ar.style.left=Math.max(0,Math.min(r.left,innerWidth-ar.offsetWidth-8))+"px";});
ar.addEventListener("click",function(e){var x=e.target.closest("button");if(!x)return;e.stopPropagation();var el=ar._t[+x.dataset.i];if(el){el.click();}kapat();});
document.addEventListener("click",function(e){if(!e.target.closest("#ar"))kapat();});
fr.addEventListener("load",function(){kapat();var g=gal();b.hidden=!g;if(!g)return;var d=doc();if(d&&!d.getElementById("kabukcss")){var s=d.createElement("style");s.id="kabukcss";s.textContent=CSS;d.head.appendChild(s);}});
})();
