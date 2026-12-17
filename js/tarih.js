(function(){
var MAX=15000,DT0=2878,K=document.getElementById("kt"),cv=document.getElementById("zc"),x=cv.getContext("2d");
var SRC="2678 · Azazel'in Sistemi, Bölüm 24";
var L=[["SİSTEM","#d9a066"],["ÇATIŞMA VE KEŞİF","#c46a52"],["KONFEDERASYON","#9fc4ff"]];
var E=[
[0,500,1200,"Yol'un yayılışı","Yol, Yesur yıldız kümesinin tamamına yayıldı: on yedi gezegen, dört yüz milyon nüfus. Kurum bu dönemde ilk kez resmî bir ad aldı: Sistem. Azazel halkın önünde neredeyse hiç görünmedi; efsane onun yerini aldı."],
[0,1200,3000,"İlk büyük filo","Sistem kendi yıldız kümesinin sınırlarını aştı. Azazel'in doğrudan yönlendirmesiyle tasarlanan, olağandışı verimli itki sistemleriyle donatılmış ilk büyük yıldızlararası filo inşa edildi."],
[1,3100,3100,"İlk çatışma","Konfederasyon'un erken öncüleri Sistem'in genişleme yöntemini reddetti ve resmî olarak kınadı. Kendi kayıtlarında bu yönteme “değersizleştirme yoluyla ilhak” dediler."],
[1,3400,3400,"Yerel hız keşfedildi","Yerel hız keşfedildi."],
[1,3400,4000,"Töz arayışı","Töz arayışı iki şeyi aynı anda ortaya çıkardı: töz, evrenin ilk anlarından kalma ve üretilemeyen bir maddeydi; ve çok azdı. Bir galaksinin toplam tözü bir dağ kadardı, belki daha az."],
[1,4000,8400,"Savaşlar Çağı","Savaşlar üç türlüydü ve iç içe yaşandı: töz için baskınlar, cevher için işgaller, öz için silmeler. Öz savaşı bir uygarlığın dilini, kaydını, sürekliliğini ve adını bitirmekti; kaç uygarlığın silindiği bilinemez. Konfederasyon kayıtlarında yalnızca “adı olmayanlar” bölümü vardır: içinde bir sayı bulunur, isim yoktur."],
[2,8400,8400,"Galaksi Konfederasyonu kuruldu","Kuruluş belgesi bir barış anlaşması değil, bir savunma tanımıdır: sınırı olmayan bir şey nasıl savunulur? Cevap saldırganı durdurmak değil, gitmesini imkânsız kılmaktı. Saldıran gemi savaşı kazanabilirdi ama dönüş yolu yavaşlatılırdı ve dönüş kabuksuz yapılırdı: iki buçuk milyon yıl. Konfederasyon savaşı kazanmadı; anlamsız kıldı."],
[2,8400,9000,"Aksiyom sistemi","Konfederasyon Aksiyom sistemini resmîleştirdi: Anlam İlişkiden Doğar, Gerçeklik Tutarlılıktır, Amaç Değer Yaratmaktır. Hızla büyüyen üye gezegenleri arasında ortak bir anayasa oldu. Sistem ise ilkesini tek bir cümleye indirdi: Kalıcı olan, gerçek olandır."],
[2,11000,11000,"Sistem haritadan çıkarıldı","Konfederasyon kayıtlarında Sistem'in sektörü resmî haritalardan “sınıflandırılmamış, temas önerilmez” notuyla çıkarıldı. Sebep tek satırdır: Sistem menzilinde töz bulunamamıştır. Sistem çocuklara anlatılan bir uyarı hikâyesine dönüştü."],
[0,11000,14500,"Sessiz büyüme","Sistem sessizce büyümeye devam etti. Artık tek bir yıldız kümesi değil, bir bölgeydi; belki yüzlerce gezegen. Merkezinde hâlâ Yesur ve insan bedenindeki Azazel vardı."],
[2,14700,14700,"Mülteciler Meclis'te","Sınır bölgesinden kaçan bir grup mülteci Konfederasyon Meclisi'ne ulaştı; Sistem'in iç işleyişini ilk kez doğrudan anlatan tanıklardı. Meclis ikiye bölündü. Karar ertelendi."],
[2,14980,14980,"Erteleme sona erdi","Ertelemeyi sona erdiren bir karar metni yoktur; yalnızca bir sıra numarası kayıtlıdır."]];
var DK=[["7 milyon yıl önce","Büyük Yitim Savaşı (Eira)"],["M.S. 678","Azazel'in Dünya ile teması"],["19 Ekim 2022","Kırılma Anı"],["M.S. 2678","Sükun kalkar; ~200 yıllık yolculuk başlar"],["DT 2871 – 2902","İTF kolonilerinin kuruluşları: Gravis 2871, Tenuis 2877, Umbra 2889, Fulgur 2895, Abyssus 2902"]];
document.getElementById("dk").innerHTML=DK.map(function(d){return"<li><b>"+d[0]+"</b><span>"+d[1]+"</span></li>";}).join("");
function f2(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,".");}
var W,H=300,D=Math.min(devicePixelRatio||1,2),c=8400/MAX,tc=c,sel=6,drag=false,t0=performance.now();
function boy(){W=cv.clientWidth;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);}boy();addEventListener("resize",boy);
var A=2,S=.075;function g(u){var z=(u-c)/S;return u+A*(u-c)*Math.exp(-z*z);}
function X(y){var u=y/MAX,a=g(0),b=g(1);return 30+(W-60)*(g(u)-a)/(b-a);}
function yr(px){var lo=0,hi=MAX;for(var i=0;i<28;i++){var m=(lo+hi)/2;if(X(m)<px)lo=m;else hi=m;}return lo;}
function pick(){var y=c*MAX,b=-1,bd=1e9;E.forEach(function(e,i){var m=(e[1]+e[2])/2,d=(y>=e[1]&&y<=e[2])?(e[2]-e[1])*.001+(e[2]===e[1]?0:0):Math.abs(y-m);if(e[1]===e[2])d=Math.abs(y-e[1])*1+ (y===e[1]?0:0);if(y>=e[1]&&y<=e[2]&&e[1]!==e[2])d=Math.abs(y-m)*.02;if(d<bd){bd=d;b=i;}});return b;}
function yaz(i){var e=E[i];sel=i;var a=e[1],b=e[2],yy=a===b?"Yıl "+f2(a):"Yıl "+f2(a)+" – "+f2(b),dd=a===b?"DT ≈ "+f2(DT0+a):"DT ≈ "+f2(DT0+a)+" – "+f2(DT0+b);
 K.innerHTML='<div class="mono">'+L[e[0]][0]+' · '+yy+' · '+dd+' (hesaplanmış)</div><h2>'+e[3]+'</h2><p>'+e[4]+'</p><div class="mono kay">Kaynak: '+SRC+'</div>';}
var son=-1;function oku(){var y=Math.round(c*MAX);document.getElementById("yil").textContent=f2(y);document.getElementById("dt").textContent="Dünya Takvimi ≈ "+f2(DT0+y)+" · hesaplanmış karşılık";var p=pick();if(p!==son){son=p;yaz(p);}}
function ciz(now){var t=(now-t0)/1000;if(!drag)c+=(tc-c)*.1;else c=tc;x.clearRect(0,0,W,H);var by=210;
 x.strokeStyle="rgba(242,233,216,.5)";x.lineWidth=1;x.beginPath();x.moveTo(X(0),by);x.lineTo(X(MAX),by);x.stroke();
 for(var y=0;y<=MAX;y+=100){var px=X(y),big=y%1000===0,mid=y%500===0;x.strokeStyle="rgba(242,233,216,"+(big?.7:.3)+")";x.beginPath();x.moveTo(px,by);x.lineTo(px,by+(big?14:mid?9:5));x.stroke();
  if(big&&(X(y+1000<=MAX?y+1000:MAX)-px>38||y%5000===0)){x.fillStyle="#a89b86";x.font="500 10px 'Spline Sans Mono',monospace";x.textAlign="center";x.fillText(f2(y),px,by+30);}}
 E.forEach(function(e,i){var col=L[e[0]][1],y0=by-34-e[0]*0,ly=by-26-(e[0]===0?0:e[0]===1?38:76),px1=X(e[1]),px2=X(e[2]),on=i===sel;
  x.fillStyle=col;x.globalAlpha=on?1:.55;
  if(e[1]===e[2]){x.beginPath();x.moveTo(px1,ly-10);x.lineTo(px1+7,ly);x.lineTo(px1,ly+10);x.lineTo(px1-7,ly);x.closePath();x.fill();x.strokeStyle=col;x.globalAlpha=.25;x.beginPath();x.moveTo(px1,ly+10);x.lineTo(px1,by);x.stroke();}
  else{x.fillRect(px1,ly-6,Math.max(3,px2-px1),12);}
  x.globalAlpha=1;
  if(on){x.fillStyle="#f2e9d8";x.font="900 15px 'Big Shoulders Display',sans-serif";x.textAlign="left";x.fillText(e[3].toUpperCase(),Math.min(px1,W-200),ly-16);}});
 x.globalAlpha=1;x.fillStyle="#a89b86";x.font="500 10px 'Spline Sans Mono',monospace";x.textAlign="left";L.forEach(function(l,i){x.fillStyle=l[1];x.globalAlpha=.8;x.fillText(l[0],4,by-26-(i===0?0:i===1?38:76)+3-0);});x.globalAlpha=1;
 var cx=X(c*MAX),r=38+Math.sin(t*2)*1;x.strokeStyle="#f2e9d8";x.lineWidth=1;x.beginPath();x.arc(cx,by,r,0,6.2832);x.stroke();
 x.strokeStyle="rgba(242,233,216,.4)";x.beginPath();for(var i=0;i<48;i++){var a=i/48*6.2832+t*.1;x.moveTo(cx+Math.cos(a)*(r+3),by+Math.sin(a)*(r+3));x.lineTo(cx+Math.cos(a)*(r+(i%4?6:11)),by+Math.sin(a)*(r+(i%4?6:11)));}x.stroke();
 x.beginPath();x.moveTo(cx,by-r);x.lineTo(cx,0);x.stroke();
 oku();requestAnimationFrame(ciz);}
function set(e){var r=cv.getBoundingClientRect();tc=Math.max(0,Math.min(1,yr(e.clientX-r.left)/MAX));}
cv.addEventListener("pointerdown",function(e){drag=true;cv.setPointerCapture(e.pointerId);set(e);});
cv.addEventListener("pointermove",function(e){if(drag||e.pointerType==="mouse")set(e);});
cv.addEventListener("pointerup",function(){drag=false;});
addEventListener("keydown",function(e){if(e.key==="ArrowLeft")tc=Math.max(0,tc-.004);if(e.key==="ArrowRight")tc=Math.min(1,tc+.004);});
requestAnimationFrame(ciz);
})();
