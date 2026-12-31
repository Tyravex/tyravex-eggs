import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/openmp/egg.json',root)));
test('open.mp pins the official Linux artifact, one UDP port and supplied artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);
 assert.equal(egg.provisioning.artifact.bytes,32109734);
 assert.equal(egg.provisioning.artifact.sha256,'0f7bfe70bb68ea780fe24a910b69412046e53d10feb65a9d4a9de8ff1f7f1329');
 assert.deepEqual(egg.network.ports,[{name:'game-udp',protocol:'udp',containerPort:7777}]);
 assert.equal(egg.provisioning.stopCommand,'exit');
 const image=await readFile(new URL(egg.artwork.banner.path,root));
 assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
});
test('open.mp rejects executable, artifact, network and lifecycle changes',()=>{
 for(const change of [v=>v.provisioning.artifact.bytes++,v=>v.network.ports[0].containerPort=1,v=>v.lifecycle.start.executable='other',v=>v.provisioning.stopCommand='kill',v=>v.provisioning.consoleInput=false]){
  const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);
 }
});
