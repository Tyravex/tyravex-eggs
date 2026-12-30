import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/impostor/egg.json',import.meta.url)));
test('Impostor pins .NET, native package, paired network and supplied artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.dotnetMajor,10);assert.equal(egg.provisioning.artifact.bytes,649809);assert.deepEqual(egg.network.ports.map(p=>p.protocol),['udp','tcp']);assert.equal(egg.provisioning.consoleInput,undefined);
 const image=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
});
test('Impostor rejects runtime, artifact, network and executable substitutions',()=>{
 for(const change of [v=>v.provisioning.dotnetMajor=8,v=>v.provisioning.artifact.sha256='0'.repeat(64),v=>v.network.ports[0].containerPort=1,v=>v.lifecycle.start.executable='sh']) {const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
