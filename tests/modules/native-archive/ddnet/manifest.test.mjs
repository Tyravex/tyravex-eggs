import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/ddnet/egg.json',import.meta.url)));
test('DDNet uses the reviewed native XZ archive with one identity UDP port and both banners', async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.game,'ddnet');assert.equal(egg.provisioning.artifact.format,'tar.xz');assert.equal(egg.provisioning.appId,undefined);assert.equal(egg.network.ports.length,1);
 for(const ref of egg.artwork.banners){const bytes=await readFile(new URL('../../../../'+ref.image.path,import.meta.url));assert.equal(createHash('sha256').update(bytes).digest('hex'),ref.image.sha256);}
});
test('DDNet rejects substituted sources and mixed native archive recipes',()=>{
 for(const mutate of [v=>v.provisioning.artifact.url='https://evil.invalid/x',v=>v.provisioning.artifact.sha256='0'.repeat(64),v=>v.provisioning.game='assaultcube',v=>v.provisioning.artifact.format='zip']){const invalid=structuredClone(egg);mutate(invalid);assert.equal(validateEggV2(invalid).valid,false);}
});
