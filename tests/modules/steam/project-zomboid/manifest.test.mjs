import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);const egg=JSON.parse(await readFile(new URL('eggs-v2/games/project-zomboid/egg.json',root)));
test('Project Zomboid pins native Steam, two ports, private credentials and original artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.appId,380870);assert.equal(egg.provisioning.branch,'public');assert.equal(egg.provisioning.stopCommand,'quit');assert.equal(egg.provisioning.stopTimeoutSeconds,120);assert.equal(egg.network.ports.length,2);assert.equal(egg.variables.find(v=>v.name==='ADMIN_PASSWORD').type,'secret');
 const banner=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(banner).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.35');
});
test('Project Zomboid rejects changed executable, branch, credential field and managed ports',()=>{
 for(const change of [v=>v.provisioning.appId++,v=>v.provisioning.branch='unstable',v=>v.lifecycle.start.executable='sh',v=>v.variables.find(i=>i.name==='ADMIN_PASSWORD').type='string',v=>v.network.ports[1].containerPort=1]){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
