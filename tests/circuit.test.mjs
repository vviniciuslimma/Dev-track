import {test} from 'node:test';
import assert from 'node:assert/strict';
import * as m from '../circuit-model.mjs';
test('four stations correspond to valid sections',()=>{assert.deepEqual(m.stations.map(s=>s.href),['#projetos','#lab','#habilidades','#diario']);assert.equal(new Set(m.stations.map(s=>s.id)).size,4)});
test('sector selections never escape the route and wrap in both directions',()=>{assert.equal(m.stationAt('invalid').id,'garagem');assert.equal(m.stepStation('diario',1).id,'garagem');assert.equal(m.stepStation('garagem',-1).id,'diario')});
test('distance progression continues forward around start line and supports full laps',()=>{assert.equal(m.forwardDistance(80,20,100),40);assert.equal(m.forwardDistance(20,80,100),60);assert.equal(m.forwardDistance(40,40,100),0);assert.equal(m.forwardDistance(40,40,100,true),100)});
