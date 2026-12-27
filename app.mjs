import {projects,filterProjects,habitProgress,gallerySelection,galleryStep,weekDays,initialWeek,toggleWeekHabit} from './model.mjs';
const $=s=>document.querySelector(s);
const visuals={
habbit:'<div class="app-mock"><div class="mock-sidebar"><div class="mock-logo">h.</div><span></span><span></span><span></span><span></span></div><div class="mock-content"><small>Minha semana</small><h4>Um passo de cada vez.</h4><div class="mock-calendar">'+ '<i></i>'.repeat(21) + '</div><div class="mock-blocks"><div><small>Tempo</small><strong>00:45</strong></div><div><small>Hábitos</small><strong>4 / 6</strong></div></div></div></div>',
chale:'<div class="real-preview"><img src="assets/chale.webp" alt="" width="1200" height="730" loading="lazy"></div>',
construtora:'<div class="construction-mock"><small>CONSTRUÇÃO & ENGENHARIA</small><strong>Projetos que<br>ganham forma.</strong><i></i></div>',
isis:'<div class="nutrition-mock"><small>ISIS / NUTRIÇÃO</small><strong>Cuidar de<br>você.</strong><i></i></div>',
sorteador:'<div class="secret-mock"><span class="gift">◈</span><strong>Amigo secreto</strong></div>',
treinago:'<div class="training-mock"><b>treinago.</b><div>'+'<i></i>'.repeat(20)+'</div></div>'
};
let currentFilter='all', selectedId='habbit', lastFocus=null, week=initialWeek(), demoDay='seg';
function visual(p){return '<div class="project-visual visual-'+p.theme+'" aria-hidden="true"><span class="visual-label">'+(p.id==='chale'?'Prévia do site':'Ilustração conceitual')+'</span>'+visuals[p.theme]+'</div>'}
function tags(p){return '<div class="tags">'+p.stack.map(s=>'<span>'+s+'</span>').join('')+'</div>'}
function projectMeta(p){return '<div class="project-meta"><span>'+p.type+'</span><span class="project-status '+(p.status==='Publicado'?'published':'')+'">'+p.status+'</span></div>'}
function links(p,includeCase){return '<div class="project-links">'+(includeCase?'<button type="button" class="case-button" data-case="'+p.id+'">Ver detalhes</button>':'')+(p.url?'<a href="'+p.url+'" target="_blank" rel="noopener noreferrer">Visitar site</a>':'')+(p.repo?'<a href="'+p.repo+'" target="_blank" rel="noopener noreferrer">GitHub</a>':'')+(p.private?'<span class="private-note">Código privado</span>':'')+'</div>'}
function renderProjects(focusTarget){
 const list=filterProjects(currentFilter), p=gallerySelection(currentFilter,selectedId);
 selectedId=p.id;
 const index=list.indexOf(p);
 $('#project-grid').dataset.view=currentFilter;
 $('#project-grid').innerHTML='<div class="garage-console"><div class="garage-index"><header class="garage-index-head"><span>Selecione um projeto</span><span class="index-coord">/ '+String(list.length).padStart(2,'0')+'</span></header><div class="garage-list" role="group" aria-label="Projetos disponíveis">'+list.map((item,i)=>'<button type="button" class="garage-choice" data-select="'+item.id+'" aria-pressed="'+(item.id===p.id)+'"><span class="garage-num">'+String(i+1).padStart(2,'0')+'</span><span><b>'+item.title+'</b><small>'+item.type+'</small></span><span class="garage-indicator" aria-hidden="true">●</span></button>').join('')+'</div><div class="gallery-arrows"><button type="button" data-step="-1" aria-label="Projeto anterior">←</button><span>'+String(index+1).padStart(2,'0')+' / '+String(list.length).padStart(2,'0')+'</span><button type="button" data-step="1" aria-label="Próximo projeto">→</button></div></div><article class="garage-stage" aria-labelledby="title-'+p.id+'"><div class="garage-stage-top"><span>Projeto selecionado</span><span>'+p.status+'</span></div><div class="garage-stage-art"><span class="giant-index" aria-hidden="true">'+String(index+1).padStart(2,'0')+'</span>'+visual(p)+'</div><div class="garage-stage-body">'+projectMeta(p)+'<h3 id="title-'+p.id+'">'+p.title+'</h3><p>'+p.summary+'</p>'+tags(p)+links(p,true)+'</div></article></div>';
 $('#result-count').textContent=list.length+' '+(list.length===1?'projeto':'projetos');
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===currentFilter)));
 if(focusTarget)$('#project-grid').querySelector(focusTarget)?.focus({preventScroll:true});
}
function openCase(id, trigger){
 const p=projects.find(x=>x.id===id);if(!p)return;
 lastFocus=trigger||document.activeElement;
 $('#case-content').innerHTML='<div class="dialog-content">'+projectMeta(p)+'<h2 id="case-title">'+p.title+'</h2>'+visual(p)+'<p>'+p.summary+'</p><h3>O problema</h3><p>'+p.problem+'</p><h3>A proposta</h3><p>'+p.approach+'</p><h3>Aprendizados</h3><p>'+p.learned+'</p>'+tags(p)+links(p,false)+'</div>';
 $('#case-dialog').showModal();$('#close-dialog').focus();
}
function closeCase(){if($('#case-dialog').open)$('#case-dialog').close()}
function renderHabits(){
 $('#demo-tasks').innerHTML=week[demoDay].map(h=>'<label class="demo-task"><input type="checkbox" data-habit="'+h.id+'" '+(h.done?'checked':'')+'><span>'+h.title+'</span></label>').join('');
 updateHabitProgress();
}
function updateHabitProgress(){
 const {done,total,percent}=habitProgress(week[demoDay]);
 $('#demo-day-label').textContent=weekDays.find(([id])=>id===demoDay)[1]+' / exemplo';
 $('#demo-week').innerHTML=weekDays.map(([id,name])=>'<button type="button" aria-label="'+name+'" data-day="'+id+'" aria-pressed="'+(id===demoDay)+'"><span>'+name.slice(0,3)+'</span><div aria-hidden="true">'+week[id].map(h=>'<i class="'+(h.done?'done':'')+'"></i>').join('')+'</div></button>').join('');
 $('#progress-ring').style.setProperty('--progress',percent+'%');$('#demo-percent').textContent=percent+'%';$('#demo-status').textContent=done+' de '+total+' concluídos';
}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{currentFilter=b.dataset.filter;renderProjects()}));
$('#project-grid').addEventListener('click',e=>{
 const choice=e.target.closest('[data-select]');if(choice){selectedId=choice.dataset.select;renderProjects('[data-select="'+selectedId+'"]');return;}
 const step=e.target.closest('[data-step]');if(step){selectedId=galleryStep(currentFilter,selectedId,Number(step.dataset.step)).id;renderProjects('[data-step="'+step.dataset.step+'"]');return;}
 const b=e.target.closest('[data-case]');if(b)openCase(b.dataset.case,b);
});
$('#project-grid').addEventListener('keydown',e=>{
 if(!e.target.closest('[data-select]')||!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key))return;
 e.preventDefault();selectedId=galleryStep(currentFilter,selectedId,['ArrowUp','ArrowLeft'].includes(e.key)?-1:1).id;renderProjects('[data-select="'+selectedId+'"]');
});
document.querySelectorAll('[data-project-link]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openCase(a.dataset.projectLink,a)}));
$('#close-dialog').addEventListener('click',closeCase);
$('#case-dialog').addEventListener('click',e=>{if(e.target===$('#case-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeCase()}});
$('#case-dialog').addEventListener('close',()=>{lastFocus?.focus();lastFocus=null;});
$('#demo-tasks').addEventListener('change',e=>{const input=e.target.closest('[data-habit]');if(!input)return;week=toggleWeekHabit(week,demoDay,input.dataset.habit);updateHabitProgress()});
$('#demo-week').addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(!b)return;demoDay=b.dataset.day;renderHabits();$('#demo-week').querySelector('[data-day="'+demoDay+'"]').focus({preventScroll:true});});
$('#demo-reset').addEventListener('click',()=>{week=initialWeek();demoDay='seg';renderHabits()});
const updateScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;$('.reading-progress').style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%'};
window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll,{passive:true});
renderProjects();renderHabits();updateScroll();
