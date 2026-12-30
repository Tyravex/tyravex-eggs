import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/cs2d/egg.json',import.meta.url)));
test('CS2D pins both native packages, allocated UDP and unchanged artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.supportArtifact.bytes,29404443);assert.deepEqual(egg.lifecycle.start.args,['-port','{game}']);
 const image=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
});
test('CS2D rejects changed base assets, arbitrary executable and TCP substitution',()=>{
 for(const change of [v=>v.provisioning.supportArtifact.sha256='0'.repeat(64),v=>v.lifecycle.start.executable='CS2D',v=>v.network.ports[0].protocol='tcp']) {const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
