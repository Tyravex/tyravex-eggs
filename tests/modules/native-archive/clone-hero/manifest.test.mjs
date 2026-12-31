import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);const egg=JSON.parse(await readFile(new URL('eggs-v2/games/clone-hero/egg.json',root)));
test('Clone Hero pins standalone Linux only, one instance and original artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.artifact.bytes,71728916);assert.equal(egg.provisioning.stopSignal,'SIGINT');assert.equal(egg.network.ports[0].protocol,'udp');assert.equal(egg.lifecycle.start.args.includes('--defaults'),false);assert.equal(egg.provisioning.consoleInput,undefined);
 const banner=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(banner).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.38');
});
test('Clone Hero rejects a replaced archive, executable, management port or prompting startup',()=>{
 for(const change of [v=>v.provisioning.artifact.bytes++,v=>v.lifecycle.start.executable='sh',v=>v.network.ports[0].containerPort=1,v=>v.lifecycle.start.args.push('--defaults')]){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
