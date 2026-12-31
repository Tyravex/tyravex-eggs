import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);const egg=JSON.parse(await readFile(new URL('eggs-v2/games/multi-theft-auto/egg.json',root)));
test('MTA pins three native vendor packages, allocated ports and original artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.artifact.bytes,12777771);assert.equal(egg.provisioning.configurationArtifact.bytes,11372);assert.equal(egg.provisioning.stopCommand,'shutdown');assert.deepEqual(egg.network.ports.map(p=>p.protocol),['udp','tcp','udp']);
 const banner=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(banner).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.37');
});
test('MTA rejects replacement packages, programs, allocation and join-password exposure',()=>{
 for(const change of [v=>v.provisioning.configurationArtifact.bytes++,v=>v.provisioning.supportArtifact.bytes++,v=>v.lifecycle.start.executable='sh',v=>v.network.ports[0].containerPort=1,v=>v.variables.find(i=>i.name==='SERVER_PASSWORD').type='string']){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
