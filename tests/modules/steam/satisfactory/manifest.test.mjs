import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/satisfactory/egg.json',root)));
test('Satisfactory pins native Linux, local API control and paired TCP/UDP allocations',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.appId,1690800);
 assert.equal(egg.provisioning.stopSignal,'SIGTERM');assert.equal(egg.lifecycle.start.executable,'Engine/Binaries/Linux/FactoryServer-Linux-Shipping');
 assert.deepEqual(egg.network.ports.map(v=>[v.protocol,v.containerPort]),[['udp',7777],['tcp',7777],['tcp',7778]]);
 assert.equal(egg.variables.find(v=>v.name==='ADMIN_PASSWORD').required,true);
 for(const name of ['JOIN_PASSWORD','ADMIN_PASSWORD'])assert.equal(egg.variables.find(v=>v.name===name).type,'secret');
 const bytes=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(bytes).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));const entries=registry.eggs.filter(v=>v.id===egg.metadata.id);assert.equal(entries.length,1);assert.equal(entries[0].minPanelVersion,'1.0.0-rc.57');
});
test('Satisfactory rejects remote behavior, client apps and weakened secret requirements',()=>{
 for(const change of [v=>v.provisioning.appId++,v=>v.provisioning.platform='windows',v=>v.provisioning.stopSignal='SIGINT',v=>v.lifecycle.start.args.push('-ExecCmds=quit'),v=>v.network.ports[2].containerPort++,v=>v.variables.find(x=>x.name==='ADMIN_PASSWORD').type='string',v=>v.variables.find(x=>x.name==='ADMIN_PASSWORD').required=false,v=>v.profiles=[{id:'custom',name:'Custom'}]]){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
