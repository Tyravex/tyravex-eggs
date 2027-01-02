import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/minecraft-java-spongevanilla/egg.json',root)));

test('SpongeVanilla declares accepted Java-25 SpongeAPI Minecraft, managed TCP and unchanged supplied artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);
 assert.equal(egg.metadata.id,'tyravex.minecraft.java.spongevanilla');
 assert.deepEqual(egg.provisioning,{kind:'minecraft',engine:'spongevanilla',versions:{channels:['release'],allowlist:['26.4.1']}});
 assert.equal(egg.runtime.reference,'docker.io/library/eclipse-temurin@sha256:daac5882d913911e9e6a8636545b89fa774963a97a2f18f57825d288246ff15a');
 assert.deepEqual(egg.source,{kind:'none'});
 assert.deepEqual(egg.lifecycle.start,{executable:'java',args:['-jar','/data/server.jar','nogui']});
 assert.deepEqual(egg.network.ports,[{name:'minecraft',protocol:'tcp',containerPort:25565}]);
 const image=await readFile(new URL(egg.artwork.banner.path,root));
 assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));
 assert.equal(registry.eggs.find(row=>row.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.70');
});
test('SpongeVanilla rejects arbitrary lifecycle programs, source kinds and unknown engine values',()=>{
 for(const change of [v=>v.lifecycle.start.executable='sh',v=>v.source.kind='git',v=>v.provisioning.engine='unreviewed',v=>v.provisioning.installer='remote-shell']){
  const invalid=structuredClone(egg);change(invalid);assert.equal(validateEggV2(invalid).valid,false,JSON.stringify(invalid.provisioning));
 }
});
