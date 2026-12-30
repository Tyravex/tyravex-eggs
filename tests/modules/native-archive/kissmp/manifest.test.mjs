import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/kissmp/egg.json',import.meta.url)));
test('KissMP pins one original reviewed native ZIP and managed game UDP',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.game,'kissmp');assert.equal(egg.provisioning.artifact.bytes,23342449);assert.equal(egg.provisioning.artifact.format,'zip');assert.equal(egg.provisioning.appId,undefined);assert.equal(egg.network.ports[0].protocol,'udp');assert.equal(egg.network.ports.length,1);
 const image=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
});
test('KissMP refuses mutable downloads, artifact replacement and shell commands',()=>{
 for(const mutate of [v=>v.provisioning.artifact.url='https://github.com/TheHellBox/KISS-multiplayer/releases/latest/download/KissMP.zip',v=>v.provisioning.artifact.sha256='0'.repeat(64),v=>v.provisioning.game='ddnet',v=>v.provisioning.script='unreviewed']){const invalid=structuredClone(egg);mutate(invalid);assert.equal(validateEggV2(invalid).valid,false);}
});
