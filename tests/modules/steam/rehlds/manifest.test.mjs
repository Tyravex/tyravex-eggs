import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/counter-strike-1-6-vanilla/egg.json',import.meta.url)));
test('one CS 1.6 Egg keeps Vanilla and reviewed ReHLDS as explicit profiles',()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.appId,90);assert.equal(egg.provisioning.branch,'public');
 assert.deepEqual(egg.profiles.map(p=>p.id),['vanilla','rehlds']);assert.equal(egg.provisioning.stopCommand,'quit');assert.deepEqual(egg.network.ports,[{name:'game',protocol:'udp',containerPort:27015}]);
});
test('ReHLDS uses its supplied profile banner and minimum host without duplicating CS 1.6',async()=>{
 const image=egg.profiles[1].artwork.banner;assert.equal(createHash('sha256').update(await readFile(new URL('../../../../'+image.path,import.meta.url))).digest('hex'),image.sha256);
 const registry=JSON.parse(await readFile(new URL('../../../../registry.v2.json',import.meta.url)));assert.equal(registry.eggs.filter(e=>e.id.startsWith('tyravex.counterstrike16.')).length,1);assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.66');
});
test('ReHLDS rejects catalog-supplied branch, executable, profile and port overrides',()=>{
 for(const change of [v=>{v.provisioning.branch='steam_legacy'},v=>{v.provisioning.login='account'},v=>{v.lifecycle.start.executable='sh'},v=>{v.profiles=v.profiles.slice(1)},v=>{v.profiles[1].id='unreviewed'},v=>{v.network.ports[0].containerPort=22}]){const value=structuredClone(egg);change(value);assert.equal(validateEggV2(value).valid,false);}
});
