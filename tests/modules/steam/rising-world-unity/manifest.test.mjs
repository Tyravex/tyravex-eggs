import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/rising-world-unity/egg.json',root)));
test('Rising World pins native Unity, private worlds, game/query ports and unchanged artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.appId,339010);assert.equal(egg.provisioning.branch,'public');assert.equal(egg.provisioning.stopSignal,'SIGTERM');assert.equal(egg.provisioning.stopTimeoutSeconds,60);assert.equal(egg.provisioning.stopCommand,undefined);
 assert.deepEqual(egg.network.ports.map(p=>[p.protocol,p.containerPort]),[['udp',4255],['tcp',4255],['tcp',4254]]);
 assert.equal(egg.variables.find(v=>v.name==='JOIN_PASSWORD').type,'secret');assert(egg.variables.some(v=>v.name==='WORLD_NAME'));assert(egg.variables.some(v=>v.name==='SERVER_MODE'));assert.equal(egg.lifecycle.start.executable,'RisingWorldServer.x64');assert(!egg.lifecycle.start.args.includes('sh'));
 const banner=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(banner).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.55');
});
test('Rising World rejects substituted programs, branch, ports and credential contracts',()=>{
 for(const change of [v=>v.provisioning.appId++,v=>v.provisioning.platform='windows',v=>v.provisioning.branch='legacy',v=>v.lifecycle.start.executable='sh',v=>v.network.ports[2].containerPort++,v=>v.lifecycle.start.args.push('-cc'),v=>v.variables.find(x=>x.name==='JOIN_PASSWORD').type='string']){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
