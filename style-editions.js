/* Enhancements isolated from registration and simulator. */
(() => {
 const locale=()=>document.documentElement.lang||'ru';
 const words={ru:['Открыть фото','Закрыть','Предыдущее фото','Следующее фото'],en:['Open photo','Close','Previous photo','Next photo'],kk:['Фотосуретті ашу','Жабу','Алдыңғы фото','Келесі фото'],fi:['Avaa kuva','Sulje','Edellinen kuva','Seuraava kuva']};
 const labels=()=>{const e=window.FINDAR_LOCALES?.[locale()];return e?[e.photoOpen,e.photoClose,e.photoPrev,e.photoNext]:(words[locale()]||words.ru)};
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const dlg=document.createElement('dialog');
 if(typeof dlg.showModal==='function'){
  dlg.className='ed-gallery-modal';
  dlg.innerHTML='<div class="ed-modal-head"><strong></strong><button type="button" data-close>×</button></div><img alt=""><div class="ed-modal-controls"><button type="button" data-prev>←</button><span aria-live="polite"></span><button type="button" data-next>→</button></div>';
  document.body.append(dlg);
  const photo=dlg.querySelector('img'), count=dlg.querySelector('.ed-modal-controls span'), close=dlg.querySelector('[data-close]'),prev=dlg.querySelector('[data-prev]'),next=dlg.querySelector('[data-next]'),title=dlg.querySelector('.ed-modal-head strong');let entries=[],index=0,trigger=null;
  function display(){const entry=entries[index];if(!entry)return;photo.src=entry.src;photo.alt=entry.alt;const l=labels();count.textContent=(index+1)+' / '+entries.length;prev.disabled=index===0;next.disabled=index===entries.length-1;close.setAttribute('aria-label',l[1]);prev.setAttribute('aria-label',l[2]);next.setAttribute('aria-label',l[3])}
  function move(delta){index=Math.max(0,Math.min(entries.length-1,index+delta));display()}
  close.addEventListener('click',()=>dlg.close());prev.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  dlg.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}if(e.key==='ArrowRight'){e.preventDefault();move(1)}});
  dlg.addEventListener('close',()=>{photo.removeAttribute('src');trigger?.focus({preventScroll:true})});
  document.querySelectorAll('[data-gallery]').forEach(gallery=>{
   const track=gallery.querySelector('.five-gallery-track');const frames=[...track.querySelectorAll('figure')];const imgs=frames.map(f=>f.querySelector('img'));const controls=gallery.querySelector('.five-gallery-controls');
   const indicator=document.createElement('span');indicator.className='ed-gallery-count';indicator.setAttribute('aria-hidden','true');controls.insertBefore(indicator,controls.firstChild);
   function sync(){const x=track.getBoundingClientRect().left;let current=0;let dist=Infinity;frames.forEach((f,i)=>{const d=Math.abs(f.getBoundingClientRect().left-x);if(d<dist){dist=d;current=i}});indicator.textContent=(current+1)+' / '+frames.length}
   frames.forEach((frame,i)=>{const img=imgs[i];if(!img)return;const button=document.createElement('button');button.type='button';button.className='ed-photo-open';button.setAttribute('aria-label',labels()[0]+' '+(i+1));img.replaceWith(button);button.append(img);button.addEventListener('click',()=>{entries=imgs;index=i;trigger=button;title.textContent=gallery.querySelector('h3').textContent;display();dlg.showModal();close.focus()})});
   track.addEventListener('scroll',sync,{passive:true});if('ResizeObserver' in window)new ResizeObserver(sync).observe(track);else window.addEventListener('resize',sync);sync();
   document.addEventListener('findar:languagechange',()=>frames.forEach((f,i)=>f.querySelector('button')?.setAttribute('aria-label',labels()[0]+' '+(i+1))));
  });
 }
 const route=document.querySelector('.partner-route'),plane=document.querySelector('[data-ed-plane]'),flight=document.querySelector('[data-ed-flight]');
 if(route&&plane&&flight&&typeof flight.beginElement==='function'&&!motion.matches){
  const start=()=>{if(motion.matches)return;plane.removeAttribute('transform');flight.beginElement()};
  if('IntersectionObserver'in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){observer.disconnect();start()}},{threshold:.3});observer.observe(route)}else start();
  motion.addEventListener?.('change',()=>{if(motion.matches){flight.remove();plane.setAttribute('transform','translate(233 95) rotate(-27)')}});
 }
})();