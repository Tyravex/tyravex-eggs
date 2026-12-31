import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);const egg=JSON.parse(await readFile(new URL('eggs-v2/games/rimworld-together/egg.json',root)));
test('Together pins Linux, private bootstrap credentials, allocation and original artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.artifact.bytes,31693771);assert.equal(egg.provisioning.stopCommand,'quit');assert.equal(egg.network.ports[0].protocol,'tcp');assert.equal(egg.variables.find(v=>v.name==='JOIN_PASSWORD').type,'secret');
 const banner=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(banner).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.36');
});
test('Together rejects a replaced artifact, executable, management port or password type',()=>{
 for(const change of [v=>v.provisioning.artifact.bytes++,v=>v.lifecycle.start.executable='sh',v=>v.network.ports[0].containerPort=1,v=>v.variables.find(i=>i.name==='JOIN_PASSWORD').type='string']){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
