import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/minecraft-java-arclight/egg.json',root)));
test('Arclight binds one Egg to exactly two reviewed profiles, Java21 and managed TCP',async()=>{
 assert.equal(validateEggV2(egg).valid,true,JSON.stringify(validateEggV2(egg).errors));
 assert.deepEqual(egg.provisioning,{kind:'minecraft',engine:'arclight',versions:{channels:['release'],allowlist:['1.21.1']},profiles:['neoforge','fabric']});
 assert.deepEqual(egg.network.ports,[{name:'minecraft',protocol:'tcp',containerPort:25565}]);
 const image=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(row=>row.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.59');
});
test('Arclight rejects Forge/nightly profiles and catalog-controlled executables, ports and runtimes',()=>{
 for(const change of [v=>v.provisioning.profiles=['forge'],v=>delete v.provisioning.profiles,v=>v.provisioning.profiles.push('nightly'),v=>v.lifecycle.start.executable='sh',v=>v.network.ports[0].protocol='udp',v=>v.runtime.reference='eclipse-temurin:25-jdk',v=>v.source.kind='git']){
  const invalid=structuredClone(egg);change(invalid);assert.equal(validateEggV2(invalid).valid,false);
 }
});
