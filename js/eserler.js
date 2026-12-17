(function(){
var B=[["Qul Efsaneleri · Başlangıç","Başlangıç hikâyesi"],["Zamanın Mimarisi",""],["Su-Hak Ayrık Filiz",""],["2678 · Azazel'in Sistemi","Bölüm 24, Yesur Arşivleri ile bağımsız Konfederasyon kaynaklarının karşılaştırmalı özetidir: “Kayıt, On Dört Bin Altı Yüz Yıl”. Tarih sayfasındaki çizelge bu bölümden alınmıştır."],["Büyük Aşk ve 8. Erdem",""],["Yitimin Kronolojisi",""],["Zaman Penceresi",""],["Simetrik Kaos",""],["Nefud Yolculuğu",""],["Hikmet",""],["Anlam İki Şey Karşılaştığında Doğar",""],["Shimaya · Sonsuzluk Pınarı",""],["Yolculuk · Luya",""]];
var N=[["Musa'nın Asası","Nesne","1,73 m boyunda, 18 cm çapında, sekoya ağacından bir asa. Tutuş yerinin üstünde Aramice bir dua yazılıdır. Tutan iyilerdense hikmet verir ve perdeleri kaldırır; değilse de işlevini yerine getirir ve büyük bir hâkimiyet sağlar. Asa tutan kişiyle kan bağı kurar. Çanakkale'de “Issız Cuma” olarak bilinen bir yerle anılır."],
["Süleyman'ın Mührü","Nesne","İbranice yazılı bir yüzük. Zilhicce ayında, hilal evresinde, misk, amber ve özel mürekkeplerle yazılmıştır. İşareti taşıyan kişinin sözleri hipnoz etkisiyle emir gibi yerine getirilir. Asa gibi, tutanın kendi doğasını açığa çıkarır."],
["Luya Dikiti","Nesne","Büyük Yaratım sırasında Luya'lar tarafından geliştirilen, canlı bilinç ile Bilgi Nehri arasında bağ kuran zerre-enerji temelli meka-organik bir bilgi arayüzü. Amacı bilgi depolamak değil, deneyimsel bilgi aktarımıdır. İlk dikitler Eirahoutmoss'un odak noktalarına ve Kisura'ya yerleştirildi."],
["Aira Günlüğü","Belge","Evren'in Nemrut Dağı'nda Luya Dikiti ile birlikte bulduğu günlük."],
["Külliyat Sigili","İşaret","1998 tarihli özgün taslağa dayanan resmî sigil. Dinsel değil, soyut ve felsefi bir işaret olarak, dinsel çağrışımdan bilinçli olarak uzak tasarlanmıştır."]];
var raf=document.getElementById("raf"),ay=document.getElementById("ayr"),h="";
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;");}
raf.innerHTML=B.map(function(b,i){var hu=[28,22,36,18,42,30,24,14,34,20,40,26,16][i%13];return'<div class="cl" data-i="'+i+'" style="--c:hsl('+hu+' 52% 62%);height:'+Math.max(210+((i*53)%9)*14,80+b[0].length*12.5)+'px"><b>'+esc(b[0])+'</b><i>'+("0"+(i+1)).slice(-2)+'</i></div>';}).join("");
var C=[].slice.call(raf.children);
function sec(i){C.forEach(function(c,k){c.classList.toggle("on",k===i);});var b=B[i];ay.innerHTML='<div class="mono">Kitap '+("0"+(i+1)).slice(-2)+'</div><h3>'+esc(b[0])+'</h3>'+(b[1]?'<p>'+esc(b[1])+'</p>':"");}
raf.addEventListener("pointermove",function(e){C.forEach(function(c){var r=c.getBoundingClientRect(),d=(e.clientX-(r.left+r.width/2))/110,w=46+84*Math.exp(-d*d);c.style.flexBasis=w.toFixed(0)+"px";});});
raf.addEventListener("pointerleave",function(){C.forEach(function(c){c.style.flexBasis="";});});
raf.addEventListener("click",function(e){var c=e.target.closest(".cl");if(c)sec(+c.dataset.i);});
sec(3);
document.getElementById("nes").innerHTML=N.map(function(n){return'<article><div class="mono">'+n[1]+'</div><h3>'+esc(n[0])+'</h3><p>'+esc(n[2])+'</p></article>';}).join("");
})();
