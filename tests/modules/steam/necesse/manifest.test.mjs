import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/necesse/egg.json',root)));
test('Necesse is one reviewed Linux Egg with bundled Java and three original banner choices',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.appId,1169370);
 assert.equal(egg.provisioning.stopCommand,'stop');assert.equal(egg.provisioning.terminal,true);
 assert.deepEqual(egg.network.ports,[{name:'game',protocol:'udp',containerPort:14159}]);
 assert.equal(egg.artwork.banners.length,3);assert.equal(new Set(egg.artwork.banners.map(v=>v.id)).size,3);
 for(const {image} of egg.artwork.banners){const bytes=await readFile(new URL(image.path,root));assert.equal(createHash('sha256').update(bytes).digest('hex'),image.sha256);}
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));const matching=registry.eggs.filter(v=>v.id===egg.metadata.id);assert.equal(matching.length,1);assert.equal(matching[0].minPanelVersion,'1.0.0-rc.29');
});
test('Necesse rejects arbitrary programs, owner elevation, port and stop changes',()=>{
 for(const change of [v=>v.provisioning.appId++,v=>v.lifecycle.start.executable='sh',v=>v.lifecycle.start.args.push('-owner'),v=>v.network.ports[0].containerPort=1,v=>v.provisioning.stopCommand='quit']){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
