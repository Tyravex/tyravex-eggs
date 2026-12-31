import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);const egg=JSON.parse(await readFile(new URL('eggs-v2/games/operation-harsh-doorstop/egg.json',root)));
test('OHD pins the native dedicated depot, original banner and tested native Steam transport',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.appId,950900);assert.equal(egg.provisioning.branch,'public');assert.equal(egg.provisioning.stopSignal,'SIGTERM');assert.equal(egg.provisioning.stopCommand,undefined);assert.deepEqual(egg.network.ports.map(p=>[p.protocol,p.containerPort]),[['udp',7777],['udp',7778]]);assert(!egg.lifecycle.start.args[0].includes('bIsLanMatch=1'));
 const banner=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(banner).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.42');
});
test('OHD rejects game clients, unreviewed ports, platforms and launch flags',()=>{
 for(const change of [v=>v.provisioning.appId=736590,v=>v.provisioning.platform='windows',v=>v.provisioning.branch='beta',v=>v.lifecycle.start.executable='sh',v=>v.network.ports[1].containerPort++,v=>v.lifecycle.start.args.pop()]){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
