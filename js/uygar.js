(function(){
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function ilk(s,n){var a=String(s||"").split(/(?<=[.!?])\s+/);return a.slice(0,n).join(" ");}
var PL={};(window.QUL&&QUL.planets||[]).forEach(function(p){PL[p.key]=p;});
var HK={};window.HALKLAR.forEach(function(h){HK[h[0]]=h;});
var EIRA=[["Luya","Kadim, Eira kökenli varlıklar. Aira, Akira ve Evren bir Luya taşıyıcısıdır."],["İdio","Plazma bazlı, suyla sönümlenen ateş varlıkları; Dünya'daki “Cin” kavramının Eira karşılığı. Ateş Denizi yurdunda yaşarlar. Azazel bir İdio'dur."],["Solum","Barışçıl, tarımcı halk."],["Eul","Primatlar, şempanze benzeri; insan ilk geldiğinde bunlarla karıştırılmıştır."],["Tobon","Devler."],["Tigme","Orman halkı."],["Shermi","Koala benzeri halk; Shermi Adası'nda yaşar."],["Rosgach","Büyük Savaş'tan kaçan halk; Xhay-Rû yağmurlarıyla dönüşmeden önceki ilk hâl."],["Altar","“Yeni Yetmeler”; Rosgach'ın Xhay-Rû yağmurlarıyla dönüşmüş hâli. Akira'nın kökeni buradadır."],["Su-Hak","Ahenk Mihengi'nde yaşayan, tekil “ahenk”ten çoğul bilince evrilen tür; insani duyum taşımaz."]];
var GIZLI=[["Elçiler Meclisi","Gizli dünya-yönetim hiyerarşisinin en tepesi: 12 kişilik, dairesel oturan bir konsey. Toplantı yeri sabit değildir. Melek Cerudun bu Meclis'te başkanlık ve rehberlik eder."],["Kırklar","Elçiler'e rapor verir. Kimlikleri, milliyetleri ve yerleri bilinmez; spiritüel ve kozmik dengeleri gözetirler."],["Yediler","Yürütücüler. Kırklar'ın kararlarını dünya siyasetine, bürokrasisine ve ekonomisine entegre eder; savaş başlatıp bitirebilir, teknolojiyi yönlendirir."],["Üçler","Ulaklar, saha sorumluları. Yediler'e bağlı saha ajanlarıdır ve olaylara doğrudan müdahale etme yetkisine sahiptir."],["Kapüşonlular","M.S. 678'de Azazel'in Dünya ile etkileşiminden sonra oluşmaya başladı. Önce Azazel'e doğrudan bağlı bir komuta zinciriydi; yüzyıllar içinde dışarıdan kült gibi görünen bir yapıya evrildi. Örgütün iç adı Gölgesizler'dir."]];
var SIS=[["Sistem","Yıl 500–1.200 arasında Yol, Yesur yıldız kümesinin tamamına yayıldı: on yedi gezegen, dört yüz milyon nüfus. Kurum bu dönemde ilk kez resmî bir ad aldı: Sistem. İlkesini tek bir cümleye indirdi: Kalıcı olan, gerçek olandır."],["Yesur","Sistem'in merkezi. Yıl 11.000'de Konfederasyon kayıtlarında Sistem'in sektörü resmî haritalardan çıkarıldı; Yesur ve çevresi genç yıldızlardır."]];
var KONF="~1000 gezegenden oluşan siyasal ve bürokratik yapı; yaklaşık 100 gezegen en etkin olanlarıdır. Yıl 8.400'de kuruldu. Üye gezegenleri arasında ortak anayasa, Aksiyom sistemidir: Anlam İlişkiden Doğar, Gerçeklik Tutarlılıktır, Amaç Değer Yaratmaktır.";
var X={},n=0;
function rows(arr,cls){return'<div class="rw '+(cls||"")+'">'+arr.map(function(a){var id="c"+(n++);X[id]=a;return'<button data-i="'+id+'"><span>'+esc(a.ad)+'</span><i>→</i></button>';}).join("")+'</div>';}
function mk(a){return{ad:a[0],metin:a[1]};}
function dunyaOge(key){var p=PL[key],h=HK[key];if(!p&&!h)return null;return{ad:(h?h[1]:p.title),metin:h?h[3]:ilk(p.desc,2),key:key,halk:h&&h[2]};}
var eiraOgeler=EIRA.map(mk),eh=dunyaOge("eirahoutmoss"),dn=dunyaOge("dunya");
var konf=window.HALKLAR.filter(function(h){return h[0]!=="eirahoutmoss"&&h[0]!=="dunya";}).map(function(h){return{ad:h[1],metin:h[3],key:h[0],halk:h[2]};});
function kur(id,ust,alt,sol){var el=document.getElementById(id);el.querySelector(".ic").innerHTML='<h2>'+ust+'</h2><div class="sub">'+alt+'</div><div class="gv"><div class="ls2">'+sol+'</div><div class="dy"></div></div>';}
kur("ev-e","Eira","Eirahoutmoss'un evreni",
 '<h3>Kadim halklar</h3>'+rows(eiraOgeler)+(eh?'<h3>Yurt</h3>'+rows([eh]):""));
kur("ev-y","Yeremya","Dünya'nın evreni",
 '<h3>Gizli yapılar</h3>'+rows(GIZLI.map(mk))+'<h3>Yesur · Sistem</h3>'+rows(SIS.map(mk))+'<h3>Galaksi Konfederasyonu</h3>'+rows([{ad:"Galaksi Konfederasyonu",metin:KONF}].concat(dn?[dn]:[]))+
 '<button class="ac" id="ac">'+konf.length+' dünya halkı <i>+</i></button><div class="kn" id="kn" hidden><input class="fi" id="fi" type="search" placeholder="dünya ara…" autocomplete="off">'+rows(konf,"kk")+'</div>');
function goster(sec,o,grup){var d=sec.querySelector(".dy");d.innerHTML='<div class="mono">'+esc(o.halk||grup)+'</div><h4>'+esc(o.ad)+'</h4><p>'+esc(o.metin)+'</p>'+(o.key?'<a href="dunyalar.html#'+o.key+'">Dünyayı gör →</a>':"");
 [].forEach.call(sec.querySelectorAll(".rw button"),function(b){b.classList.toggle("on",X[b.dataset.i]===o);});}
["ev-e","ev-y"].forEach(function(id){var sec=document.getElementById(id);
 sec.addEventListener("click",function(e){if(!sec.classList.contains("on")){document.querySelectorAll(".ev").forEach(function(s){s.classList.toggle("on",s===sec);});return;}
  var b=e.target.closest(".rw button");if(b){goster(sec,X[b.dataset.i],id==="ev-e"?"Eira":"Yeremya");}});});
var ac=document.getElementById("ac");ac.addEventListener("click",function(e){e.stopPropagation();var k=document.getElementById("kn");k.hidden=!k.hidden;ac.querySelector("i").textContent=k.hidden?"+":"–";});
document.getElementById("fi").addEventListener("input",function(){var q=this.value.toLocaleLowerCase("tr").trim();[].forEach.call(document.querySelectorAll("#kn .rw button"),function(b){b.style.display=X[b.dataset.i].ad.toLocaleLowerCase("tr").indexOf(q)<0?"none":"";});});
goster(document.getElementById("ev-e"),eiraOgeler[0],"Eira");
goster(document.getElementById("ev-y"),{ad:"Galaksi Konfederasyonu",metin:KONF},"Yeremya");
})();
