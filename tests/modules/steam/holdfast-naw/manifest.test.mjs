import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/holdfast-naw/egg.json',root)));

test('one Holdfast Egg pins two reviewed profiles, native Steam and game/query UDP',async()=>{
 assert.equal(validateEggV2(egg).valid,true);
 assert.deepEqual(egg.profiles.map(v=>v.id),['nations','frontlines']);
 assert.equal(egg.provisioning.appId,1424230);
 assert.equal(egg.provisioning.stopSignal,'SIGINT');
 assert.equal(egg.lifecycle.start.executable,'Holdfast NaW');
 assert(egg.lifecycle.start.args.includes('configs/tyravex-{{profile:id}}.txt'));
 assert.deepEqual(egg.network.ports.map(v=>[v.protocol,v.containerPort]),[['udp',20100],['udp',20101]]);
 for(const name of ['JOIN_PASSWORD','ADMIN_PASSWORD'])assert.equal(egg.variables.find(v=>v.name===name).type,'secret');
 const bytes=await readFile(new URL(egg.artwork.banner.path,root));
 assert.equal(createHash('sha256').update(bytes).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));
 const entries=registry.eggs.filter(v=>v.id===egg.metadata.id);assert.equal(entries.length,1);assert.equal(entries[0].minPanelVersion,'1.0.0-rc.56');
});

test('Holdfast rejects cross-game profiles, unsafe binary exceptions and remote behavior',()=>{
 for(const change of [
  v=>delete v.profiles,
  v=>v.profiles.reverse(),
  v=>v.profiles[0].id='standard',
  v=>v.profiles[1].automation='rust-wipe',
  v=>v.lifecycle.start.executable='Another Binary',
  v=>v.lifecycle.start.executable='Holdfast NaW;id',
  v=>v.lifecycle.start.args[5]='configs/owner.txt',
  v=>v.provisioning.appId++,
  v=>v.provisioning.platform='windows',
  v=>v.provisioning.stopSignal='SIGTERM',
  v=>v.network.ports[1].containerPort++,
  v=>v.variables.find(x=>x.name==='ADMIN_PASSWORD').type='string',
 ]) {const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
