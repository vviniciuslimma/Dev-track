import {stations,stationAt,stepStation,forwardDistance} from './circuit-model.mjs';
const $=s=>document.querySelector(s);
const path=$('#route-path'),car=$('#circuit-car');
const length=path.getTotalLength();
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
function nearest(x,y){
 let best=0,bestSquared=Infinity;
 for(let i=0;i<=1000;i++){
   const t=length*i/1000,p=path.getPointAtLength(t);
   const n=(p.x-x)**2+(p.y-y)**2;
   if(n<bestSquared){best=t;bestSquared=n;}
 }
 return best;
}
const positions=new Map(stations.map(s=>[s.id,(nearest(s.x,s.y)-35+length)%length]));
let active='garagem',current=positions.get(active),raf=0;
const norm=t=>((t%length)+length)%length;
function place(t){
 current=norm(t);
 const p=path.getPointAtLength(current),a=path.getPointAtLength(norm(current+3));
 const angle=Math.atan2(a.y-p.y,a.x-p.x)*180/Math.PI;
 car.setAttribute('transform','translate('+p.x.toFixed(2)+' '+p.y.toFixed(2)+') rotate('+angle.toFixed(2)+')');
}
function animate(to,full=false,onDone=null){
 cancelAnimationFrame(raf);
 const from=current,dist=forwardDistance(from,to,length,full),end=full?from:to;
 if(reduced.matches||dist<1){place(end);onDone?.();return;}
 const duration=full?2600:Math.min(1300,Math.max(430,dist/length*1800));const started=performance.now();
 function frame(now){
   const p=Math.min((now-started)/duration,1),e=p*(2-p);
   place(from+dist*e);
   if(p<1)raf=requestAnimationFrame(frame);else {place(end);raf=0;onDone?.();}
 }
 raf=requestAnimationFrame(frame);
}
function select(id){
 const s=stationAt(id);active=s.id;
 document.querySelectorAll('[data-station]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.station===s.id)));
 $('#circuit-counter').textContent=s.number+' / 04';
 $('#circuit-number').textContent=s.number;
 $('#circuit-subtitle').textContent=s.subtitle;
 $('#circuit-station-title').textContent=s.title;
 $('#circuit-description').textContent=s.description;
 const cta=$('#circuit-destination');cta.href=s.href;cta.textContent='Explorar '+s.title;
 $('#circuit-caption').textContent='Setor '+s.number+' de 04';
 animate(positions.get(active));
}
document.querySelectorAll('[data-station]').forEach(b=>b.addEventListener('click',()=>select(b.dataset.station)));
$('#circuit-next').addEventListener('click',()=>select(stepStation(active,1).id));
$('#circuit-prev').addEventListener('click',()=>select(stepStation(active,-1).id));
$('#circuit-lap').addEventListener('click',()=>{
 if(reduced.matches){$('#circuit-caption').textContent='Volta completa (movimento reduzido)';place(positions.get(active));return;}
 cancelAnimationFrame(raf);place(positions.get(active));$('#circuit-caption').textContent='Percorrendo uma volta';animate(current,true,()=>{$('#circuit-caption').textContent='Volta completa. Escolha um setor.'});
});
reduced.addEventListener('change',()=>{if(reduced.matches){cancelAnimationFrame(raf);raf=0;place(positions.get(active));$('#circuit-caption').textContent='Setor '+stationAt(active).number+' de 04';}});
place(current);
