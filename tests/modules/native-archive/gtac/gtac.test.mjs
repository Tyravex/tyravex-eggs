import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/gtac/egg.json',import.meta.url)));
test('GTA Connected pins the official Linux artifact, both transports and supplied artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.artifact.bytes,13446184);assert.deepEqual(egg.network.ports.map(p=>p.protocol),['udp','tcp']);
 const image=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
});
test('GTA Connected rejects alternate binaries, artifact digests and unmanaged ports',()=>{
 for(const change of [v=>v.provisioning.artifact.sha256='0'.repeat(64),v=>v.lifecycle.start.executable='shell',v=>v.lifecycle.start.args.push('-rconport','1'),v=>v.network.ports[0].containerPort=1234]) {const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
