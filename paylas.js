/* Paylaş düğmesi: her materyal kartına "Paylaş" ekler. iPhone/Android'de telefonun kendi paylaşım menüsü
   (WhatsApp, Mesajlar, Mail…) açılır; bilgisayarda WhatsApp ve "Bağlantıyı kopyala" seçenekleri çıkar.
   Paylaşılan bağlantı doğrudan o materyale açılır. Sayfaya <script src="../paylas.js"></script> ile eklenir. */
(function(){
var IC='<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7.5 7.5 12 3l4.5 4.5"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>';
var WA='<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.2-.3-.2-.5-.3z"/></svg>';
var css='.pyl{display:inline-flex;align-items:center;justify-content:center;gap:7px;font:800 .95rem/1 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--c,#1f2a44);background:#fff;border:2px solid var(--c,#1f2a44);border-radius:999px;padding:8px 18px;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .15s,color .15s}'+
'.pyl:hover,.pyl:active{background:var(--c,#1f2a44);color:#fff}.pyl svg{flex:none}'+
'.pyr{display:flex;justify-content:center;margin:2px 0 12px}'+
'.pyl.ic{position:absolute;left:8px;bottom:8px;padding:5px 11px;font-size:.85rem;box-shadow:0 2px 6px rgba(0,0,0,.12)}'+
'.top .pyl{color:#fff;background:rgba(255,255,255,.18);border-color:rgba(255,255,255,.55);margin-top:10px}.top .pyl:hover{background:#fff;color:#1f2a44}'+
'.pyv{outline:4px solid var(--c,#c9a24a);outline-offset:4px;animation:pyv 1s ease-in-out 3}@keyframes pyv{50%{outline-color:transparent}}'+
'#pys{position:fixed;inset:0;background:rgba(20,20,24,.55);z-index:10000;display:none;align-items:flex-end;justify-content:center}#pys.on{display:flex}'+
'#pys .k{background:#fff;width:100%;max-width:440px;border-radius:20px 20px 0 0;padding:20px 18px 26px;text-align:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;box-shadow:0 -6px 24px rgba(0,0,0,.18)}'+
'@media(min-width:600px){#pys{align-items:center}#pys .k{border-radius:20px}}'+
'#pys h5{margin:0 0 4px;font-size:1.1rem;color:#1d2433}#pys p{margin:0 0 16px;color:#667085;font-size:.88rem;word-break:break-all}'+
'#pys .bs{display:grid;grid-template-columns:1fr 1fr;gap:10px}'+
'#pys .bs a,#pys .bs button{display:flex;align-items:center;justify-content:center;gap:8px;font:800 1rem system-ui,-apple-system,sans-serif;border:0;border-radius:14px;padding:13px 8px;cursor:pointer;text-decoration:none}'+
'#pys .wa{background:#25d366;color:#fff}#pys .cp{background:#1f2a44;color:#fff}#pys .x{grid-column:1/-1;background:#f3f0ea;color:#444}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

var BASE=location.origin+location.pathname,P=location.pathname;
var SEC=/\/pano\//.test(P)?'📌':/\/etkinlik\//.test(P)?'✂️':/\/hikaye\//.test(P)?'📖':/\/kandil\//.test(P)?'🪔':/\/ozelgun\//.test(P)?'🥁':/\/degerler\//.test(P)?'🌱':/\/turk-islam\//.test(P)?'🕌':'🧩';
function tx(e){return e?e.textContent.replace(/\s+/g,' ').trim():'';}
function slug(h){return (h||'').split('/').pop().replace(/\.(html|pdf)$/,'');}

var sh=null;
function sheet(d){
 if(!sh){sh=document.createElement('div');sh.id='pys';
  sh.innerHTML='<div class="k" role="dialog" aria-label="Paylaş"><h5></h5><p></p><div class="bs"><a class="wa" target="_blank" rel="noopener">'+WA+'WhatsApp</a><button class="cp" type="button">🔗 Bağlantıyı kopyala</button><button class="x" type="button">Kapat</button></div></div>';
  document.body.appendChild(sh);
  sh.addEventListener('click',function(e){if(e.target===sh||e.target.classList.contains('x'))sh.classList.remove('on');});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')sh.classList.remove('on');});}
 sh.querySelector('h5').textContent=d.title;sh.querySelector('p').textContent=d.url;
 sh.querySelector('.wa').href='https://wa.me/?text='+encodeURIComponent(d.text+'\n'+d.url);
 var cp=sh.querySelector('.cp');cp.innerHTML='🔗 Bağlantıyı kopyala';
 cp.onclick=function(){function ok(){cp.textContent='✓ Kopyalandı';}
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(d.url).then(ok,function(){prompt('Bağlantı:',d.url);});
  else{var t=document.createElement('textarea');t.value=d.url;document.body.appendChild(t);t.select();try{document.execCommand('copy');ok();}catch(e){}t.remove();}};
 sh.classList.add('on');}

function share(d){
 if(navigator.share){navigator.share({title:d.title,text:d.text,url:d.url}).catch(function(e){if(e&&e.name!=='AbortError')sheet(d);});}
 else sheet(d);}

function btn(get,cls){var b=document.createElement('button');b.type='button';b.className='pyl'+(cls?' '+cls:'');b.innerHTML=IC+'<span>Paylaş</span>';
 b.setAttribute('aria-label','Bu materyali paylaş');
 b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();var d=get();
  d.text=SEC+' '+d.title+(d.sub?' · '+d.sub:'')+'\nDKAB Materyalleri · Mehmet Ali Sukas';share(d);});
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
 // Hikâyeler.
 document.querySelectorAll('.hk').forEach(function(c){if(c.dataset.py)return;c.dataset.py=1;
  var a=c.querySelector('a.ac'),h=c.querySelector('h4');if(!a)return;c.id=slug(a.getAttribute('href'));
  after(h,row(btn(function(){return {title:tx(h),sub:tx(c.querySelector('.sn'))+' Değerler Eğitimi Hikâyesi',url:BASE+'#'+c.id};})));});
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
