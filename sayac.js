/* İndirme sayacı: her PDF/ZIP indirme bağlantısının yanında "X indirme" gösterir, tıklanınca sayacı bir artırır.
   Sayaç servisi: abacus.jasoncameron.dev (ücretsiz, hesapsız). Servis yanıt vermezse sayfa normal çalışır, sayı görünmez. */
(function(){
var NS='mehmetalisukas-dkab',API='https://abacus.jasoncameron.dev/';
function fnv(s){var h=0x811c9dc5;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0;}return ('0000000'+h.toString(16)).slice(-8);}
function key(href){var f=decodeURIComponent(href.split('#')[0].split('?')[0]).split('/').pop().replace(/\.(pdf|zip)$/i,'');
 var a=f.normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/ı/g,'i').replace(/İ/g,'I').replace(/[^A-Za-z0-9_.-]+/g,'-').replace(/-+/g,'-').replace(/^-|-$/g,'');
 return (a.slice(0,40)+'-'+fnv(f)).replace(/^[-.]+/,'');}
var cache={},waits={},q=[],busy=false;
function pump(){if(busy||!q.length)return;busy=true;var k=q.shift();
 fetch(API+'get/'+NS+'/'+k).then(function(r){return r.status==404?{value:0}:(r.ok?r.json():null);})
 .then(function(j){if(j)set(k,j.value);}).catch(function(){}).then(function(){setTimeout(function(){busy=false;pump();},400);});}
function set(k,v){cache[k]=v;(waits[k]||[]).forEach(function(el){el.textContent=lab(v);el.style.display='';});}
function lab(v){return v>0?(v.toLocaleString('tr-TR')+' indirme'):'Henüz indirilmedi';}
function deco(a){if(a.dataset.sy)return;var h=a.getAttribute('href')||'';if(!/\.(pdf|zip)(\?|#|$)/i.test(h))return;
 a.dataset.sy=1;var k=key(a.href);a.dataset.syk=k;
 var par=a.parentElement;if(par&&par.querySelector('a[data-syl="'+k+'"]'))return;a.dataset.syl=k;
 var el=document.createElement('span');el.className='sy';el.style.display='none';
 var sm=a.querySelector('small');if(sm){sm.appendChild(document.createTextNode(' · '));sm.appendChild(el);}else{el.className='sy syb';a.appendChild(el);}
 (waits[k]=waits[k]||[]).push(el);
 if(k in cache)set(k,cache[k]);else if((waits[k]||[]).length==1){q.push(k);pump();}}
function scan(){document.querySelectorAll('a[href]').forEach(deco);}
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-syk]');if(!a)return;var k=a.dataset.syk;
 try{fetch(API+'hit/'+NS+'/'+k,{keepalive:true}).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j)set(k,j.value);}).catch(function(){});}catch(_){}} ,true);
var st=document.createElement('style');st.textContent='.sy{white-space:nowrap}.syb{display:block;font-size:.78em;font-weight:600;opacity:.75;margin-top:2px}';document.head.appendChild(st);
var t=null;function later(){clearTimeout(t);t=setTimeout(scan,150);}
function go(){scan();new MutationObserver(later).observe(document.body,{childList:true,subtree:true});}
if(document.readyState=='loading')document.addEventListener('DOMContentLoaded',go);else go();
})();
