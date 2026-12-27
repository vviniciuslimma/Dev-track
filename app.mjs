import {projects,filterProjects,initialHabits,toggleHabit,habitProgress} from './model.mjs';
const $=s=>document.querySelector(s);
const visuals={
habbit:'<div class="app-mock"><div class="mock-sidebar"><div class="mock-logo">h.</div><span></span><span></span><span></span><span></span></div><div class="mock-content"><small>Minha semana</small><h4>Um passo de cada vez.</h4><div class="mock-calendar">'+ '<i></i>'.repeat(21) + '</div><div class="mock-blocks"><div><small>Tempo</small><strong>00:45</strong></div><div><small>Hábitos</small><strong>4 / 6</strong></div></div></div></div>',
chale:'<div class="chale-window"><div class="chale-top"><span>CHALÉ PAVÃO</span><span>O refúgio</span></div><div class="chale-scene"><svg viewBox="0 0 400 170" preserveAspectRatio="xMidYMid slice"><rect width="400" height="170" fill="#b6c7bd"/><circle cx="335" cy="32" r="20" fill="#f8df9b"/><path d="M0 112L107 28 200 102 274 35 400 123V170H0Z" fill="#6c897e"/><path d="M0 137L80 78 148 117 228 64 400 122V170H0Z" fill="#466b5a"/><path d="M0 145Q100 113 200 142T400 134V170H0Z" fill="#254f43"/><g fill="#344e40"><path d="M25 142l14-38 14 38zM350 144l16-43 16 43zM377 144l10-29 10 29z"/></g><path d="M226 153V114L260 87 295 114V153Z" fill="#d9c4a0"/><path d="M216 117L260 82 306 117" fill="none" stroke="#3e3128" stroke-width="7"/><rect x="251" y="121" width="18" height="32" fill="#665044"/><rect x="232" y="122" width="12" height="13" fill="#fff2ce"/><rect x="277" y="122" width="12" height="13" fill="#fff2ce"/></svg><div class="chale-copy"><strong>Entre<br>montanhas.</strong><small>Um lugar para respirar.</small></div></div><div class="chale-bottom"><span>Conecte-se com o lugar.</span><i></i></div></div>',
construtora:'<div class="construction-mock"><small>CONSTRUÇÃO & ENGENHARIA</small><strong>Projetos que<br>ganham forma.</strong><i></i></div>',
isis:'<div class="nutrition-mock"><small>ISIS / NUTRIÇÃO</small><strong>Cuidar de<br>você.</strong><i></i></div>',
sorteador:'<div class="secret-mock"><span class="gift">◈</span><strong>Amigo secreto</strong></div>',
treinago:'<div class="training-mock"><b>treinago.</b><div>'+'<i></i>'.repeat(20)+'</div></div>'
};
let currentFilter='all', lastFocus=null, habits=initialHabits();
function visual(p){return '<div class="project-visual visual-'+p.theme+'" aria-hidden="true"><span class="visual-label">Ilustração do projeto</span>'+visuals[p.theme]+'</div>'}
function tags(p){return '<div class="tags">'+p.stack.map(s=>'<span>'+s+'</span>').join('')+'</div>'}
function projectMeta(p){return '<div class="project-meta"><span>'+p.type+'</span><span class="project-status '+(p.status==='Publicado'?'published':'')+'">'+p.status+'</span></div>'}
function links(p,includeCase){return '<div class="project-links">'+(includeCase?'<button type="button" class="case-button" data-case="'+p.id+'">Ver detalhes</button>':'')+(p.url?'<a href="'+p.url+'" target="_blank" rel="noopener noreferrer">Visitar site</a>':'')+(p.repo?'<a href="'+p.repo+'" target="_blank" rel="noopener noreferrer">GitHub</a>':'')+(p.private?'<span class="private-note">Código privado</span>':'')+'</div>'}
function renderProjects(){
 const list=filterProjects(currentFilter);
 $('#project-grid').dataset.view=currentFilter;
 $('#project-grid').innerHTML=list.map(p=>'<article class="project'+(p.featured?' featured':'')+'" aria-labelledby="title-'+p.id+'">'+visual(p)+'<div class="project-body">'+projectMeta(p)+'<h3 id="title-'+p.id+'">'+p.title+'</h3><p>'+p.summary+'</p>'+tags(p)+links(p,true)+'</div></article>').join('');
 $('#result-count').textContent=list.length+' '+(list.length===1?'projeto':'projetos');
 document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===currentFilter)));
}
function openCase(id, trigger){
 const p=projects.find(x=>x.id===id);if(!p)return;
 lastFocus=trigger||document.activeElement;
 $('#case-content').innerHTML='<div class="dialog-content">'+projectMeta(p)+'<h2 id="case-title">'+p.title+'</h2>'+visual(p)+'<p>'+p.summary+'</p><h3>O problema</h3><p>'+p.problem+'</p><h3>A proposta</h3><p>'+p.approach+'</p><h3>Aprendizados</h3><p>'+p.learned+'</p>'+tags(p)+links(p,false)+'</div>';
 $('#case-dialog').showModal();$('#close-dialog').focus();
}
function closeCase(){if($('#case-dialog').open)$('#case-dialog').close()}
function renderHabits(){
 $('#demo-tasks').innerHTML=habits.map(h=>'<label class="demo-task"><input type="checkbox" data-habit="'+h.id+'" '+(h.done?'checked':'')+'><span>'+h.title+'</span></label>').join('');
 updateHabitProgress();
}
function updateHabitProgress(){
 const {done,total,percent}=habitProgress(habits);
 $('#progress-ring').style.setProperty('--progress',percent+'%');$('#demo-percent').textContent=percent+'%';$('#demo-status').textContent=done+' de '+total+' concluídos';
}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{currentFilter=b.dataset.filter;renderProjects()}));
$('#project-grid').addEventListener('click',e=>{const b=e.target.closest('[data-case]');if(b)openCase(b.dataset.case,b)});
document.querySelectorAll('[data-project-link]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();openCase(a.dataset.projectLink,a)}));
$('#close-dialog').addEventListener('click',closeCase);
$('#case-dialog').addEventListener('click',e=>{if(e.target===$('#case-dialog')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeCase()}});
$('#case-dialog').addEventListener('close',()=>{lastFocus?.focus();lastFocus=null;});
$('#demo-tasks').addEventListener('change',e=>{const input=e.target.closest('[data-habit]');if(!input)return;habits=toggleHabit(habits,input.dataset.habit);updateHabitProgress()});
$('#demo-reset').addEventListener('click',()=>{habits=initialHabits();renderHabits()});
const updateScroll=()=>{const max=document.documentElement.scrollHeight-innerHeight;$('.reading-progress').style.width=(max>0?Math.min(100,scrollY/max*100):0)+'%'};
window.addEventListener('scroll',updateScroll,{passive:true});window.addEventListener('resize',updateScroll,{passive:true});
renderProjects();renderHabits();updateScroll();
