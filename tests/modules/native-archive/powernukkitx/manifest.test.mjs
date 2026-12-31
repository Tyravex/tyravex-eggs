import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);const egg=JSON.parse(await readFile(new URL('eggs-v2/games/powernukkitx/egg.json',root)));
test('PowerNukkitX pins server-only JAR, Java21, dual protocol and explicit license',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.artifact.bytes,94186993);assert.equal(egg.provisioning.javaMajor,21);assert.deepEqual(egg.network.ports.map(p=>p.protocol),['tcp','udp']);assert.equal(egg.provisioning.stopCommand,'stop');assert.equal(egg.variables.find(v=>v.name==='ACCEPT_LICENSE').required,true);
 const data=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(data).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.40');
});
test('PowerNukkitX rejects alternate executable/network/acceptance contracts',()=>{
 for(const change of [e=>e.provisioning.artifact.bytes++,e=>e.lifecycle.start.args.push('--port=1'),e=>e.network.ports[1].containerPort=1,e=>e.variables[2].required=false]){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
