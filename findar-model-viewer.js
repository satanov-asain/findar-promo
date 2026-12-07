/* Independent SVG viewer. */
(()=>{
'use strict';
const panel=document.querySelector('#lab-panel-model'),stage=document.querySelector('#lab-model'),mesh=document.querySelector('#lab-model-geometry');
if(!panel||!stage||!mesh)return;
const $=s=>panel.querySelector(s),$$=s=>Array.from(panel.querySelectorAll(s));
const yaw=$('#lab-yaw'),pitch=$('#lab-pitch'),zoom=$('#lab-zoom'),auto=$('#lab-model-auto'),caption=$('#lab-model-caption');
let model='bw',drag=null,raf=0,prev=0,running=false,angle=0;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function box(x,y,z,w,h,d,col){const v=[[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z],[x,y,z+d],[x+w,y,z+d],[x+w,y+h,z+d],[x,y+h,z+d]];return [[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[0,3,7,4],[1,5,6,2]].map((a,i)=>({v:a.map(j=>v[j]),c:col[i%col.length]}))}
function tube(x1,x2,outer,inner,col){const faces=[],N=36;const point=(x,r,i)=>[x,r*Math.cos(i*2*Math.PI/N),r*Math.sin(i*2*Math.PI/N)];for(let i=0;i<N;i++){let k=(i+1)%N;const p=[point(x1,outer,i),point(x1,outer,k),point(x2,outer,k),point(x2,outer,i)],q=[point(x1,inner,i),point(x1,inner,k),point(x2,inner,k),point(x2,inner,i)];faces.push({v:p,c:col[i%col.length]},{v:q,c:'#344f65'},{v:[p[0],p[1],q[1],q[0]],c:'#99b2c4'},{v:[p[3],p[2],q[2],q[3]],c:'#7895aa'})}return faces}
function prism(v,col){return [[0,1,2],[3,5,4],[0,3,4,1],[1,4,5,2],[2,5,3,0]].map((a,i)=>({v:a.map(j=>v[j]),c:col[i%col.length]}))}
const modelLabels={bw:'Стыковое соединение пластин — BW',fw:'Тавровое соединение с угловым швом — FW',pipe:'Стыковое соединение труб — кольцевой шов BW',lap:'Нахлёсточное соединение с угловым швом',corner:'Угловое соединение двух пластин — FW'};

function draw(){
const a=Number(yaw.value)*Math.PI/180,b=Number(pitch.value)*Math.PI/180,scale=2.15*Number(zoom.value)/100;
const project=([x,y,z])=>{const X=x*Math.cos(a)+z*Math.sin(a),Z=-x*Math.sin(a)+z*Math.cos(a),Y=y*Math.cos(b)-Z*Math.sin(b),D=y*Math.sin(b)+Z*Math.cos(b);return [350+X*scale,200+Y*scale,D]};
const steel=['#8aa4b8','#536f85','#6d8da3','#b2c9d7'],gold=['#f5cd55','#c39a3e','#e6b951'];
let faces=[];
if(model==='bw'){faces.push(...box(-105,4,-36,100,10,72,steel),...box(5,4,-36,100,10,72,steel),...box(-5,-1,-36,10,15,72,gold))}
else if(model==='pipe'){faces.push(...tube(-105,-5,39,31,steel),...tube(5,105,39,31,steel),...tube(-5,5,42,31,gold))}
else if(model==='lap'){faces.push(...box(-105,14,-36,140,10,72,steel),...box(-35,4,-36,140,10,72,steel));faces.push(...prism([[-35,4,-36],[-35,14,-36],[-49,14,-36],[-35,4,36],[-35,14,36],[-49,14,36]],gold))}
else if(model==='corner'){faces.push(...box(-5,25,-36,110,10,72,steel),...box(-5,-65,-36,10,90,72,steel));faces.push(...prism([[5,25,-36],[22,25,-36],[5,8,-36],[5,25,36],[22,25,36],[5,8,36]],gold))}
else{faces.push(...box(-105,25,-36,210,10,72,steel),...box(-5,-60,-36,10,85,72,steel));faces.push(...prism([[5,25,-36],[22,25,-36],[5,8,-36],[5,25,36],[22,25,36],[5,8,36]],gold))}

faces=faces.map(f=>({...f,p:f.v.map(project)})).sort((a,b)=>b.p.reduce((s,p)=>s+p[2],0)/b.p.length-a.p.reduce((s,p)=>s+p[2],0)/a.p.length);
mesh.innerHTML=faces.map(f=>'<polygon points="'+f.p.map(p=>p[0].toFixed(2)+','+p[1].toFixed(2)).join(' ')+'" fill="'+f.c+'" stroke="#a4bed0" stroke-width="'+(model==='pipe'?0.4:1.2)+'" stroke-linejoin="round"/>').join('');
caption.textContent=modelLabels[model];stage.dataset.model=model;stage.dataset.yaw=yaw.value;stage.dataset.pitch=pitch.value;stage.dataset.zoom=zoom.value;
}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function stop(){running=false;if(raf)cancelAnimationFrame(raf);raf=prev=0;auto.textContent='Автовращение';auto.setAttribute('aria-pressed','false')}
function tick(now){if(!running)return;if(panel.hidden||document.hidden||reduced.matches){stop();return}if(prev){angle+=Math.min(now-prev,50)*.028;if(angle>180)angle-=360;yaw.value=angle;draw()}prev=now;raf=requestAnimationFrame(tick)}
auto.addEventListener('click',()=>{if(running){stop();return}if(reduced.matches)return;running=true;angle=Number(yaw.value);auto.textContent='Остановить';auto.setAttribute('aria-pressed','true');raf=requestAnimationFrame(tick)});
auto.disabled=reduced.matches;reduced.addEventListener?.('change',()=>{auto.disabled=reduced.matches;if(reduced.matches)stop()});
$$('[data-model]').forEach(b=>b.addEventListener('click',()=>{if(!modelLabels[b.dataset.model])return;model=b.dataset.model;$$('[data-model]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));draw()}));
[yaw,pitch,zoom].forEach(x=>x.addEventListener('input',()=>{stop();draw()}));
$('[data-hub-act=reset-model]').addEventListener('click',()=>{stop();yaw.value=-35;pitch.value=28;zoom.value=100;draw()});
stage.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;stop();drag={id:e.pointerId,x:e.clientX,y:e.clientY,a:Number(yaw.value),b:Number(pitch.value)};stage.setPointerCapture?.(e.pointerId);e.preventDefault()});
stage.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;yaw.value=clamp(drag.a+(e.clientX-drag.x)*.85,-180,180);pitch.value=clamp(drag.b+(e.clientY-drag.y)*.65,-85,85);draw()});
['pointerup','pointercancel','lostpointercapture'].forEach(k=>stage.addEventListener(k,e=>{if(drag?.id===e.pointerId)drag=null}));
stage.addEventListener('keydown',e=>{const m={ArrowLeft:[-8,0],ArrowRight:[8,0],ArrowUp:[0,-8],ArrowDown:[0,8]}[e.key];if(!m)return;e.preventDefault();stop();yaw.value=clamp(Number(yaw.value)+m[0],-180,180);pitch.value=clamp(Number(pitch.value)+m[1],-85,85);draw()});
document.addEventListener('findar:model-open',draw);document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});
if('MutationObserver' in window)new MutationObserver(()=>{if(panel.hidden)stop();else draw()}).observe(panel,{attributes:true,attributeFilter:['hidden']});draw();
})();