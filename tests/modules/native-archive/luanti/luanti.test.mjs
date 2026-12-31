import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/luanti/egg.json',root)));
test('Luanti pins headless engine, official game, supplied banner and UDP',async()=>{
 assert.equal(validateEggV2(egg).valid,true);
 assert.equal(egg.provisioning.artifact.bytes,2697648);assert.equal(egg.provisioning.supportArtifact.bytes,3333022);
 assert.equal(egg.provisioning.supportArtifact.sha256,'674c682d964f32dd80f44d22493e61aafb4e2dcf6d23c76ad5a8b9838b17cb39');
 assert.deepEqual(egg.network.ports,[{name:'game-udp',protocol:'udp',containerPort:30000}]);
 const image=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
});
test('Luanti rejects substituted engine, game, port and executable arguments',()=>{
 for(const change of [v=>v.provisioning.artifact.bytes++,v=>v.provisioning.supportArtifact.bytes++,v=>v.network.ports[0].containerPort=1,v=>v.lifecycle.start.args.push('--disable-sandbox')]) {
  const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);
 }
});
