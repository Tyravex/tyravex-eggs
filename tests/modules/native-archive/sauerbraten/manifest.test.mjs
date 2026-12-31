import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/sauerbraten/egg.json',root)));
test('Sauerbraten pins the official native artifact, allocated UDP pair and original artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);
 assert.equal(egg.provisioning.artifact.bytes,985823440);
 assert.equal(egg.provisioning.artifact.sha256,'cdba7c4a47cefd30d0afdd6a912199a1384319cf1619923cb7189e72e468be70');
 assert.deepEqual(egg.network.ports,[{name:'game',protocol:'udp',containerPort:28785},{name:'query',protocol:'udp',containerPort:28786}]);
 assert.equal(egg.provisioning.terminal,true);
 const image=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));
 assert.equal(registry.eggs.find(v=>v.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.28');
});
test('Sauerbraten rejects altered artifacts, public ports, password arguments and signal policy',()=>{
 for(const change of [v=>v.provisioning.artifact.bytes++,v=>v.provisioning.artifact.url+='?use_mirror=unreviewed',v=>v.network.ports[0].containerPort=1,v=>v.lifecycle.start.args.push('-psecret'),v=>v.provisioning.init=false,v=>v.provisioning.stopSignal='SIGKILL']){
  const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);
 }
});
