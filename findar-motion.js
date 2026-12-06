/* Motion experiments: independent, optional, no scroll hijacking or form changes. */
(() => {
 'use strict';
 const mode=document.documentElement.dataset.motion;if(!['precision','arc','cinematic'].includes(mode))return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const compact=matchMedia('(max-width:760px)');
 if(reduced.matches||!Element.prototype.animate)return;
 const playing=new Set(),observers=[];
 const ease='cubic-bezier(.2,.72,.22,1)';
 function play(el,frames,ms=460,delay=0){
  if(!el||reduced.matches||document.hidden)return;
  const a=el.animate(frames,{duration:ms,delay,easing:ease,fill:'backwards'});playing.add(a);a.finished.then(()=>playing.delete(a),()=>playing.delete(a));return a;
 }
 const observed=new WeakSet();
 function enter(el,fn,threshold=.12){
  if(!el||observed.has(el))return;observed.add(el);
  if(!('IntersectionObserver' in window)){fn(el);return}
  const io=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){io.disconnect();if(!reduced.matches)fn(el)}},{threshold,rootMargin:'0px 0px -4% 0px'});observers.push(io);io.observe(el);
 }
 function rise(el,delay=0){play(el,[{opacity:.48,transform:'translateY('+ (compact.matches?8:14)+'px)'},{opacity:1,transform:'none'}],mode==='cinematic'?580:420,delay)}
 const hero=document.querySelector('.five-hero');
 if(hero){
  const copy=hero.querySelector('.five-hero-copy'),image=hero.querySelector('.five-cover-route img');
  if(mode==='cinematic'){play(image,[{opacity:.38,clipPath:'inset(0 13% 0 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}],740);rise(copy,80)}
  else {rise(copy);play(image,[{opacity:.68},{opacity:1}],560)}
 }
 document.querySelectorAll('.gold-section-title').forEach(el=>enter(el,node=>{node.classList.add('motion-heading-run');rise(node);}));
 document.querySelectorAll('.five-standard-grid,.five-ndt,.five-path,.five-training-grid,.five-criteria>div').forEach(el=>enter(el,node=>{[...node.children].forEach((child,i)=>{if(child.getBoundingClientRect().width>0)rise(child,Math.min(i,4)*(compact.matches?25:55))})}));
 document.querySelectorAll('.five-success,.partner-route,.five-practice-copy,.registration-contact-head').forEach(el=>enter(el,node=>rise(node)));
 document.querySelectorAll('.command-cards').forEach(el=>enter(el,node=>{[...node.children].forEach((card,i)=>rise(card,Math.min(i,4)*40))}));
 if(mode==='cinematic'){
  document.querySelectorAll('.five-gallery-track').forEach(track=>{
   const cards=[...track.querySelectorAll('figure')];if(!cards.length)return;
   let pending=0,active=-1;
   function sync(){
    pending=0;if(reduced.matches)return;
    const rect=track.getBoundingClientRect();let closest=0,best=Infinity;
    cards.forEach((c,i)=>{const r=c.getBoundingClientRect();const d=Math.abs(r.left-rect.left);if(d<best){closest=i;best=d}});
    if(closest===active)return;active=closest;
    cards.forEach((c,i)=>c.classList.toggle('motion-current',i===active));track.classList.add('motion-gallery-ready');
   }
   const schedule=()=>{if(!pending)pending=requestAnimationFrame(sync)};
   track.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});
   enter(track,node=>{sync();const card=cards[active];const im=card?.querySelector('img');play(im,[{opacity:.45,clipPath:'inset(0 12% 0 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}],530)});
  });
 }
 let stopSparks=()=>{};
 if(mode==='arc'){
  const cover=document.querySelector('.five-cover-route'),image=cover?.querySelector('img');
  if(cover&&image){
   const canvas=document.createElement('canvas');canvas.className='motion-sparks';canvas.setAttribute('aria-hidden','true');const ctx=canvas.getContext('2d');
   if(ctx){
    const halo=document.createElement('span');halo.className='motion-arc-halo';halo.setAttribute('aria-hidden','true');cover.append(halo,canvas);
    let width=0,height=0,dpr=1,x=0,y=0,particles=[],raf=0,startAt=0,last=0,emit=0,inView=false,finished=false;
    const sourceX=.145,sourceY=.745; // arc location in the approved hero image
    function size(){
     const r=cover.getBoundingClientRect();width=r.width;height=r.height;if(!width||!height)return;
     dpr=Math.min(devicePixelRatio||1,1.75);canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
     ctx.setTransform(dpr,0,0,dpr,0,0);
     const ir=image.getBoundingClientRect(),style=getComputedStyle(image),nw=image.naturalWidth||1050,nh=image.naturalHeight||959;
     const fit=style.objectFit==='cover'?Math.max(ir.width/nw,ir.height/nh):Math.min(ir.width/nw,ir.height/nh);
     const parts=style.objectPosition.split(' ');const pos=(p,def)=>p?.endsWith('%')?parseFloat(p)/100:def;
     x=ir.left-r.left+(ir.width-nw*fit)*pos(parts[0],.5)+nw*fit*sourceX;
     y=ir.top-r.top+(ir.height-nh*fit)*pos(parts[1],.5)+nh*fit*sourceY;
     x=Math.max(5,Math.min(width-5,x));y=Math.max(5,Math.min(height-5,y));
     halo.style.setProperty('--arc-x',x/width*100+'%');halo.style.setProperty('--arc-y',y/height*100+'%');
    }
    function stop(){if(raf)cancelAnimationFrame(raf);raf=0;particles=[];ctx.clearRect(0,0,width,height);halo.classList.remove('is-live')}
    stopSparks=stop;
    function launch(){
     if(raf||finished||!inView||document.hidden||reduced.matches)return;
     size();if(!width||!height)return;startAt=last=emit=0;particles=[];halo.classList.add('is-live');raf=requestAnimationFrame(draw);
    }
    function spawn(){
     const angle=-Math.PI*(.58+Math.random()*.37),speed=(45+Math.random()*155)*(compact.matches?.7:1);
     const life=.35+Math.random()*.62;
     particles.push({x:x+(Math.random()-.5)*5,y:y+(Math.random()-.5)*5,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,age:0,life,w:Math.random()*.7+.65,hue:26+Math.random()*20});
    }
    function draw(now){
     if(!inView||document.hidden||reduced.matches){stop();return}
     if(!startAt)startAt=last=now;
     const elapsed=(now-startAt)/1000,dt=Math.min((now-last)/1000,.033);last=now;ctx.clearRect(0,0,width,height);
     const burst=(elapsed<1.45)||(elapsed>2.35&&elapsed<3.6);
     if(burst){emit+=dt*(compact.matches?20:34);while(emit>=1){if(particles.length<38)spawn();emit--}}else emit=0;
     particles=particles.filter(p=>p.age<p.life);
     for(const p of particles){p.age+=dt;const oldX=p.x,oldY=p.y;p.vy+=95*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;const alpha=Math.max(0,1-p.age/p.life)*.85;ctx.strokeStyle='hsla('+p.hue+',100%,70%,'+alpha+')';ctx.lineWidth=p.w;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(oldX-p.vx*.026,oldY-p.vy*.026);ctx.lineTo(p.x,p.y);ctx.stroke()}
     if(elapsed>4.8){finished=true;stop();return}raf=requestAnimationFrame(draw);
    }
    if('ResizeObserver' in window){const ro=new ResizeObserver(size);ro.observe(cover)}
    image.addEventListener('load',size,{once:true});
    if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>{inView=entries[0].isIntersecting;if(inView)launch();else{stop();finished=false}},{threshold:.28});observers.push(io);io.observe(cover)}
    else {inView=true;launch()}
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else launch()});
   }
  }
 }
 reduced.addEventListener?.('change',()=>{if(reduced.matches){playing.forEach(a=>a.cancel());playing.clear();observers.forEach(o=>o.disconnect());stopSparks();document.querySelectorAll('.motion-heading-run').forEach(el=>el.classList.remove('motion-heading-run'))}});
})();