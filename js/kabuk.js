(function(){
var B=[["Evren","giris.html"],["Galaksiler","galaksiler.html"],["Dünyalar","dunyalar.html"],["Uygarlıklar","uygarliklar.html"],["Yaşam","yasam.html"],["Teknolojiler","teknolojiler.html"],["Tarih","tarih.html"],["Eserler","eserler.html"]];
window.QBOL=B;
var H=document.documentElement;
if(top!==self){H.classList.add("cer");return;}
var cur=location.pathname.split("/").pop()||"giris.html";
var n="";B.forEach(function(b,i){var k=("0"+(i+1)).slice(-2);
 n+=b[1]?'<a href="'+b[1]+'"'+(b[1].split("?")[0].split("/").pop()===cur?' class="on"':'')+'><i>'+k+'</i>'+b[0]+'</a>':'<span><i>'+k+'</i>'+b[0]+'</span>';});
if(document.body.classList.contains("shell")){document.getElementById("nv").innerHTML=n+'<button id="arb" type="button" hidden><i>09</i>Araçlar<b>▾</b></button>';}
else document.body.insertAdjacentHTML("afterbegin",'<header class="ust"><a class="ad" href="giris.html">Qul Efsaneleri</a><nav>'+n+'</nav></header>');
})();
