import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/limbo/egg.json',import.meta.url)));
test('Limbo retains provider ALPHA, pinned JAR/main class, TCP and supplied artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.match(egg.metadata.name,/ALPHA/);assert.equal(egg.provisioning.artifact.bytes,9051179);
 assert.equal(egg.provisioning.artifact.mainClass,'com.loohp.limbo.Limbo');assert.deepEqual(egg.network.ports.map(p=>p.protocol),['tcp']);assert.equal(egg.provisioning.stopCommand,'stop');
 const image=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
});
test('Limbo rejects runtime, entrypoint, archive, allocation and startup substitutions',()=>{
 for(const change of [v=>v.provisioning.javaMajor=17,v=>v.provisioning.artifact.mainClass='Other.Class',v=>v.provisioning.artifact.sha256='0'.repeat(64),v=>v.lifecycle.start.args.push('--port=1'),v=>v.network.ports[0].containerPort=1]){
  const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);
 }
});
