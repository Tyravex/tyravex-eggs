import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/cuberite/egg.json',import.meta.url)));
test('Cuberite pins Linux build 445, native executable and one managed TCP port',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.game,'cuberite');assert.equal(egg.provisioning.artifact.bytes,4964571);assert.equal(egg.provisioning.artifact.format,'tar.gz');assert.equal(egg.network.ports[0].protocol,'tcp');assert.equal(egg.network.ports.length,1);
 const image=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
});
test('Cuberite rejects latest-build redirects, substituted hashes and Java launch code',()=>{
 for(const mutate of [v=>v.provisioning.artifact.url='https://download.cuberite.org/linux-x86_64/Cuberite.tar.gz',v=>v.provisioning.artifact.sha256='0'.repeat(64),v=>v.lifecycle.start.executable='java']){const invalid=structuredClone(egg);mutate(invalid);assert.equal(validateEggV2(invalid).valid,false);}
});
