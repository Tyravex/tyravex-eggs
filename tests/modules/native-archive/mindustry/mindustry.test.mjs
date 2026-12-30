import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/mindustry/egg.json',import.meta.url)));
test('Mindustry pins Java, verified official JAR, TCP/UDP, console and supplied artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.artifact.bytes,19359009);assert.equal(egg.provisioning.javaMajor,21);
 assert.deepEqual(egg.network.ports.map(p=>p.protocol),['tcp','udp']);assert.equal(egg.provisioning.stopCommand,'exit');
 const image=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
});
test('Mindustry rejects runtime, artifact, allocation and startup substitutions',()=>{
 for(const change of [v=>v.provisioning.javaMajor=17,v=>v.provisioning.artifact.sha256='0'.repeat(64),v=>v.lifecycle.start.args.push('exit'),v=>v.network.ports[0].containerPort=1]){
  const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);
 }
});
