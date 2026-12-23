/* İndirme ve açılma sayacı (sürüm 2)
   Sitedeki her dosya bağlantısının (PDF, ZIP, Word, Excel, PowerPoint ve "download" işaretli HTML) yanında
   kendi sayısını gösterir: "N indirme" / "N açılma". Tıklanınca o dosyanın sayacı bir artar.
   - Aynı dosyanın hem "Aç" hem "İndir" düğmesi varsa ikisi ayrı sayılır (açılma ayrı, indirme ayrı).
   - Yalnız resimden oluşan bağlantılar sayılır ama yazı eklenmez.
   - Başka sitelere giden bağlantılara dokunulmaz.
   - data-toplam="a.pdf|b.pdf" taşıyan öğeye o dosyaların toplam indirme sayısı yazılır (ör. ünite kartları).
   - Bağlantıya data-sayac="ac" | "indir" | "yok" yazılarak davranış elle seçilebilir.
   - Sayılar yalnız ekranda görünen düğmeler için ve sırayla istenir (servis sınırı: 10 sn'de 30 istek).
   Sayaç servisi: abacus.jasoncameron.dev (ücretsiz, hesapsız). Servis yanıt vermezse sayfa normal çalışır, sayı görünmez.
   Diğer siteler (Ders Özetleri, Çizelgeler, Oyun Atölyesi) bu dosyayı /dkab-etkinlik-setleri/sayac.js adresinden yükler. */
(function(){
if(window.__sayac2)return;window.__sayac2=1;
var NS='mehmetalisukas-dkab',API='https://abacus.jasoncameron.dev/';
var EXT=/\.(pdf|zip|docx?|xlsx?|pptx?)$/i;
function fnv(s){var h=0x811c9dc5;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return ('0000000'+h.toString(16)).slice(-8);}
function dosya(u){return decodeURIComponent(u.pathname).split('/').pop();}
function key(f){f=f.replace(/\.(pdf|zip)$/i,'');
 var a=f.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ı/g,'i').replace(/İ/g,'I').replace(/[^A-Za-z0-9_.-]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'');
 return (a.slice(0,40)+'-'+fnv(f)).replace(/^[-.]+/,'');}
function url(a){try{return new URL(a.getAttribute('href'),location.href);}catch(_){return null;}}
function tur(a){var o=a.getAttribute('data-sayac');if(o)return o;
 var u=url(a);if(!u||u.host!==location.host)return 'yok';var f=dosya(u),dl=a.hasAttribute('download');
 if(!EXT.test(f)&&!(/\.html?$/i.test(f)&&(dl||ikiz(a,u))))return 'yok';
 if(dl)return 'indir';
 return ikiz(a,u)?'ac':'tek';}
function ikiz(a,u){var h=u.href.split('#')[0],L=document.querySelectorAll('a[download]');
 for(var i=0;i<L.length;i++){if(L[i]!==a){var v=url(L[i]);if(v&&v.href.split('#')[0]===h)return true;}}return false;}
var LS='sayac2:',TTL=5*60*1000;
function oku(k){try{var j=JSON.parse(sessionStorage.getItem(LS+k));if(j&&Date.now()-j.t<TTL)return j.v;}catch(_){}return null;}
function yaz(k,v){try{sessionStorage.setItem(LS+k,JSON.stringify({v:v,t:Date.now()}));}catch(_){}}
var cache={},waits={},q=[],asked={},busy=false;
var tekrar={};
function pump(){if(busy||!q.length)return;busy=true;var k=q.shift(),bek=400;
 function hata(){tekrar[k]=(tekrar[k]||0)+1;if(tekrar[k]<5){q.push(k);bek=2500;}}
 fetch(API+'get/'+NS+'/'+k).then(function(r){return r.status==404?{value:0}:(r.ok?r.json():null);})
 .then(function(j){if(j){yaz(k,j.value);set(k,j.value);}else hata();},hata).then(function(){setTimeout(function(){busy=false;pump();},bek);});}
function iste(k){if(asked[k])return;asked[k]=1;var c=oku(k);if(c!==null){set(k,c);return;}q.push(k);pump();}
var dinle={};
function set(k,v){cache[k]=v;(dinle[k]||[]).forEach(function(f){f();});(waits[k]||[]).forEach(function(el){el.textContent=lab(v,el.getAttribute('data-m'));el.style.display='';});}
function lab(v,m){var ac=m==='ac';return v>0?(v.toLocaleString('tr-TR')+(ac?' açılma':' indirme')):(ac?'Henüz açılmadı':'Henüz indirilmedi');}
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);iste(e.target.getAttribute('data-k'));}});},{rootMargin:'300px'}):null;
function deco(a){if(a.dataset.sy)return;var m=tur(a);if(m==='yok')return;
 a.dataset.sy=1;var u=url(a),k=key(dosya(u));if(m==='ac')k='ac-'+k;a.dataset.syk=k;
 if(!(a.textContent||'').trim())return;
 var par=a.parentElement;if(par&&par.querySelector('[data-syl="'+k+'"]'))return;a.dataset.syl=k;
 var el=document.createElement('span');el.className='sy';el.style.display='none';el.setAttribute('data-k',k);el.setAttribute('data-m',m==='ac'?'ac':'indir');
 var sm=a.querySelector('small');if(sm){sm.appendChild(document.createTextNode(' · '));sm.appendChild(el);}else{el.className='sy syb';a.appendChild(el);}
 (waits[k]=waits[k]||[]).push(el);
 if(k in cache)set(k,cache[k]);else if(io){a.setAttribute('data-k',k);io.observe(a);}else iste(k);}
/* Toplam kutusu: <span data-toplam="a.pdf|b.pdf"> -> dosyaların indirme sayılarının toplamını yazar. */
function topla(el){if(el.dataset.syt)return;el.dataset.syt=1;var ks=el.getAttribute('data-toplam').split('|').filter(Boolean).map(key);
 function yenile(){var t=0;for(var i=0;i<ks.length;i++){if(!(ks[i] in cache))return;t+=cache[ks[i]];}
  el.textContent=t>0?(t.toLocaleString('tr-TR')+' indirme'):'Henüz indirilmedi';el.style.display='';}
 ks.forEach(function(k){(dinle[k]=dinle[k]||[]).push(yenile);});
 function basla(){ks.forEach(function(k){if(k in cache)yenile();else iste(k);});}
 if('IntersectionObserver' in window){var o=new IntersectionObserver(function(es){if(es.some(function(e){return e.isIntersecting;})){o.disconnect();basla();}},{rootMargin:'300px'});o.observe(el.parentElement||el);}else basla();}
function scan(){document.querySelectorAll('a[href]').forEach(deco);document.querySelectorAll('[data-toplam]').forEach(topla);}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-syk]');if(!a)return;var k=a.dataset.syk;
 try{fetch(API+'hit/'+NS+'/'+k,{keepalive:true}).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j){yaz(k,j.value);set(k,j.value);}}).catch(function(){});}catch(_){}} ,true);
var st=document.createElement('style');st.textContent='.sy{white-space:nowrap}.syb{display:block;font-size:.72em;font-weight:600;opacity:.8;margin-top:2px;line-height:1.2}';document.head.appendChild(st);
var t=null;function later(){clearTimeout(t);t=setTimeout(scan,150);}
function go(){scan();new MutationObserver(later).observe(document.body,{childList:true,subtree:true});}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',go);else go();
/* Dosya önizleme ve telefonda gerçek indirme: ortak menüsü olmayan sayfalarda (tekil maketler vb.) da çalışsın. */
if(!window.__onizleme){var oj=document.createElement('script');oj.src='/dkab/ortak/onizleme.js';document.head.appendChild(oj);}
})();
