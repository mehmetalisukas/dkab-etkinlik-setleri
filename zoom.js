/* Pano önizleme büyüteci: önizlemeye tıklayınca yüksek çözünürlüklü görüntü açılır, yakınlaştırılıp kaydırılabilir. */
(function(){
var css='#zv{position:fixed;inset:0;background:rgba(20,20,24,.94);z-index:9999;display:none;flex-direction:column}'+
'#zv.on{display:flex}#zv .zb{display:flex;gap:10px;justify-content:center;align-items:center;padding:10px;flex:none}'+
'#zv button{font:700 18px Nunito,system-ui,sans-serif;border:0;border-radius:999px;padding:10px 20px;background:#fff;color:#333;cursor:pointer}'+
'#zv .zx{background:#c0392b;color:#fff}#zv .zs{flex:1;overflow:auto;-webkit-overflow-scrolling:touch;cursor:grab;text-align:center}'+
'#zv .zs.dr{cursor:grabbing}#zv img{display:inline-block;max-width:none;user-select:none;-webkit-user-drag:none}'+
'#zv .zl{color:#fff;font:600 15px Nunito,system-ui,sans-serif;opacity:.8}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
var d=document.createElement('div');d.id='zv';
d.innerHTML='<div class="zb"><button class="zm">−</button><span class="zl">Yakınlaştırıp kaydırabilirsiniz</span><button class="zp">+</button><button class="zx">✕ Kapat</button></div><div class="zs"><img alt="Pano büyük görünüm"></div>';
document.addEventListener('DOMContentLoaded',function(){document.body.appendChild(d);});
var sc=d.querySelector('.zs'),im=d.querySelector('img'),z=1,lbl=d.querySelector('.zl');
function fit(){return Math.min(sc.clientWidth/(im.naturalWidth||1),1);}
function set(nz,cx,cy){var w0=im.width||1;nz=Math.max(fit(),Math.min(nz,2.5));
 cx=cx==null?sc.clientWidth/2:cx;cy=cy==null?sc.clientHeight/2:cy;
 var px=(sc.scrollLeft+cx)/w0,py=(sc.scrollTop+cy)/(im.height||1);
 z=nz;im.style.width=Math.round(im.naturalWidth*z)+'px';
 sc.scrollLeft=px*im.width-cx;sc.scrollTop=py*im.height-cy;}
function open(src,fb){im.onload=function(){z=fit();im.style.width=Math.round(im.naturalWidth*z)+'px';};
 im.onerror=function(){if(fb&&im.src.indexOf(fb)<0){im.src=fb;}};im.src=src;d.classList.add('on');document.body.style.overflow='hidden';}
function close(){d.classList.remove('on');document.body.style.overflow='';im.removeAttribute('src');}
d.querySelector('.zx').onclick=close;
d.querySelector('.zp').onclick=function(){set(z*1.5);};
d.querySelector('.zm').onclick=function(){set(z/1.5);};
document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
im.addEventListener('dblclick',function(e){var r=sc.getBoundingClientRect();set(z<0.9?1:fit(),e.clientX-r.left,e.clientY-r.top);});
var dr=null;sc.addEventListener('mousedown',function(e){dr={x:e.clientX,y:e.clientY,l:sc.scrollLeft,t:sc.scrollTop};sc.classList.add('dr');e.preventDefault();});
window.addEventListener('mousemove',function(e){if(!dr)return;sc.scrollLeft=dr.l-(e.clientX-dr.x);sc.scrollTop=dr.t-(e.clientY-dr.y);});
window.addEventListener('mouseup',function(){dr=null;sc.classList.remove('dr');});
sc.addEventListener('wheel',function(e){if(!e.ctrlKey)return;e.preventDefault();var r=sc.getBoundingClientRect();set(z*(e.deltaY<0?1.15:1/1.15),e.clientX-r.left,e.clientY-r.top);},{passive:false});
var p0=null;sc.addEventListener('touchstart',function(e){if(e.touches.length==2){var a=e.touches[0],b=e.touches[1];p0={d:Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY),z:z};}},{passive:true});
sc.addEventListener('touchmove',function(e){if(p0&&e.touches.length==2){e.preventDefault();var a=e.touches[0],b=e.touches[1],r=sc.getBoundingClientRect();
 set(p0.z*Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)/p0.d,(a.clientX+b.clientX)/2-r.left,(a.clientY+b.clientY)/2-r.top);}},{passive:false});
sc.addEventListener('touchend',function(e){if(e.touches.length<2)p0=null;});
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a');if(!a||!a.querySelector('img.pv'))return;
 var h=a.getAttribute('href')||'';if(h.indexOf('onizleme/')<0)return;e.preventDefault();
 open(h.replace('onizleme/','onizleme/buyuk/'),h);});
})();
