import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as model from '../model.mjs';
test('filter all returns all projects',()=>assert.deepEqual(model.filterProjects('all'),model.projects));
test('apps and sites filter only matching categories',()=>{for(const c of ['app','site']){const list=model.filterProjects(c);assert.ok(list.length>0);assert.ok(list.every(p=>p.category===c));}});
test('invalid filters reset to all',()=>assert.deepEqual(model.filterProjects('unknown'),model.projects));
test('private projects never publish a repo or a live URL',()=>{const privateProjects=model.projects.filter(p=>p.private);assert.ok(privateProjects.length);for(const p of privateProjects){assert.equal(p.repo,undefined);assert.equal(p.url,undefined);}});
test('project ids unique, has required content and real public links',()=>{assert.equal(new Set(model.projects.map(p=>p.id)).size,model.projects.length);for(const p of model.projects){for(const key of ['title','summary','problem','approach','learned','status'])assert.ok(p[key]);if(p.repo)assert.match(p.repo,/^https:\/\/github\.com\/vviniciuslimma\//);}});
test('habit demo toggles immutably and recalculates progress',()=>{const start=model.initialHabits();assert.equal(model.habitProgress(start).done,1);const next=model.toggleHabit(start,'code');assert.equal(model.habitProgress(next).done,2);assert.equal(model.habitProgress(start).done,1);assert.equal(model.habitProgress(model.toggleHabit(next,'code')).done,1);});
test('unknown task preserves state',()=>assert.deepEqual(model.toggleHabit(model.initialHabits(),'unknown'),model.initialHabits()));
test('gallery chooses first visible item when active item is filtered out',()=>{assert.equal(model.gallerySelection('site','habbit').id,'chale');assert.equal(model.gallerySelection('app','treinago').id,'treinago');});
test('gallery previous and next wrap in filtered collection',()=>{assert.equal(model.galleryStep('site','chale',-1).id,'isis');assert.equal(model.galleryStep('site','isis',1).id,'chale');assert.equal(model.galleryStep('app','habbit',1).id,'sorteador');});
test('weekly habit demo changes only the selected day',()=>{
  const before=model.initialWeek();const after=model.toggleWeekHabit(before,'ter','code');
  assert.equal(model.habitProgress(after.ter).done,model.habitProgress(before.ter).done+1);
  assert.deepEqual(after.seg,before.seg);assert.deepEqual(after.qua,before.qua);
  assert.notEqual(after,before);assert.notEqual(after.ter,before.ter);
});
