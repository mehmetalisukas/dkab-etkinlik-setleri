/* Paylaş düğmesi: her materyal kartına "Paylaş" ekler. WhatsApp, Telegram, Kopyala ve (telefonda) Diğer
   seçenekli pencere açılır; yalnız bağlantı gider.
   Paylaşılan bağlantı doğrudan o materyale açılır. Sayfaya <script src="../paylas.js"></script> ile eklenir. */
(function(){
var IC='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7.5 7.5 12 3l4.5 4.5"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
var css='.pyl{display:inline-flex;align-items:center;justify-content:center;gap:7px;font:800 .95rem/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--c,#1f2a44);background:#fff;border:2px solid var(--c,#1f2a44);border-radius:999px;padding:8px 18px;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .15s,color .15s}'+
'.pyl:hover,.pyl:active{background:var(--c,#1f2a44);color:#fff}.pyl svg{flex:none}'+
'.pyr{display:flex;justify-content:center;margin:2px 0 12px}'+
'.pyl.ic{position:absolute;left:8px;bottom:8px;padding:5px 11px;font-size:.85rem;box-shadow:0 2px 6px rgba(0,0,0,.12)}'+
'.top .pyl{color:#fff;background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.55);margin-top:10px}.top .pyl:hover{background:#fff;color:#1f2a44}'+
'.pyv{outline:4px solid var(--c,#c9a24a);outline-offset:4px;animation:pyv 1s ease-in-out 3}@keyframes pyv{50%{outline-color:transparent}}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

var BASE=location.origin+location.pathname,P=location.pathname;
var SEC=/\/pano\//.test(P)?'📌':/\/etkinlik\//.test(P)?'✂️':/\/kandil\//.test(P)?'🪔':/\/ozelgun\//.test(P)?'🥁':/\/degerler\//.test(P)?'🌱':/\/turk-islam\//.test(P)?'🕌':'🧩';
function tx(e){return e?e.textContent.replace(/\s+/g,' ').trim():'';}
function slug(h){return (h||'').split('/').pop().replace(/\.(html|pdf)$/,'');}

/* Pencere ortaktır: /dkab/ortak/paylas-kutu.js (WhatsApp, Telegram, Kopyala, Diğer). */
function paylasAc(t,u){if(window.dkabPaylas){dkabPaylas(t,u);return;}var s=document.createElement('script');s.src='/dkab/ortak/paylas-kutu.js';s.onload=function(){dkabPaylas(t,u);};s.onerror=function(){if(navigator.share)navigator.share({url:u}).catch(function(){});else window.open('https://wa.me/?text='+encodeURIComponent(u),'_blank','noopener');};document.head.appendChild(s);}
function share(d){paylasAc(d.title,d.url);}

function btn(get,cls){var b=document.createElement('button');b.type='button';b.className='pyl'+(cls?' '+cls:'');b.innerHTML=IC+'<span>Paylaş</span>';
 b.setAttribute('aria-label','Bu materyali paylaş');
 b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();share(get());});
 return b;}
function row(b){var r=document.createElement('div');r.className='pyr';r.appendChild(b);return r;}
function after(el,node){el.parentNode.insertBefore(node,el.nextSibling);}

function scan(){
 // Pano, kandil, özel gün kartları (.pc) ve değer sayfası (.vd): adres zaten o materyale açılır.
 document.querySelectorAll('#list .pc, #list .vd').forEach(function(c){if(c.dataset.py)return;c.dataset.py=1;
  var h=c.querySelector('h3');if(!h)return;var url=location.href;
  after(h,row(btn(function(){return {title:tx(h),sub:tx(c.querySelector('.et'))||'Değerler Eğitimi',url:url};})));});
 // Etkinlik setleri: sınıf sayfası + ünite numarası.
 var s=parseInt(location.hash.slice(1),10);
 document.querySelectorAll('#setler > .g').forEach(function(c){if(c.dataset.py)return;c.dataset.py=1;
  var u=tx(c.querySelector('.no')),h=c.querySelector('h4');c.id='u'+u;
  after(h,row(btn(function(){return {title:s+'. Sınıf '+u+'. Ünite: '+tx(h),sub:'Etkinlik ve Maket Seti',url:BASE+'#'+s+'-'+u};})));});
 // Türk-İslam maketleri.
 if(/\/turk-islam\//.test(P))document.querySelectorAll('.pc').forEach(function(c){if(c.dataset.py)return;c.dataset.py=1;
  var a=c.querySelector('a[href*="maket/"]'),h=c.querySelector('h3');if(!a)return;var et=c.querySelector('.et');if(et)c.style.setProperty('--c',getComputedStyle(et).color);c.id=slug(a.getAttribute('href'));
  after(h,row(btn(function(){return {title:tx(h)+' maketi',sub:'Türk-İslam Eserleri Maket Serisi',url:BASE+'#'+c.id};})));});
 // 3D maket listesi: yapılış sayfasının kendisi paylaşılır.
 document.querySelectorAll('a.m').forEach(function(c){if(c.dataset.py)return;c.dataset.py=1;
  var v=c.querySelector('.v');if(!v)return;
  v.appendChild(btn(function(){return {title:tx(c.querySelector('b'))+' maketi',sub:tx(c.querySelector('.t')),url:new URL(c.getAttribute('href'),location.href).href};},'ic'));});
 // Maket yapılış sayfası.
 var top=document.querySelector('.top .w');if(top&&!top.dataset.py&&top.querySelector('h1')){top.dataset.py=1;
  var h1=top.querySelector('h1');top.appendChild(row(btn(function(){return {title:tx(h1)+' maketi',sub:'Adım adım yapılış rehberi',url:BASE};})));}
}

// Paylaşılan bağlantıyla gelince ilgili kartı bul, göster ve kısa süre vurgula.
function focus(){var h=decodeURIComponent(location.hash.slice(1)),m=h.match(/^\d-(\d)$/),id=m?'u'+m[1]:h;
 if(!id||!/^[\w-]+$/.test(id))return;var el=document.getElementById(id);if(!el||el.tagName==='SECTION')return;
 setTimeout(function(){el.scrollIntoView({block:'center'});el.classList.add('pyv');setTimeout(function(){el.classList.remove('pyv');},3200);},250);}

function go(){scan();focus();new MutationObserver(function(){scan();}).observe(document.body,{childList:true,subtree:true});
 window.addEventListener('hashchange',function(){setTimeout(function(){scan();focus();},0);});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
