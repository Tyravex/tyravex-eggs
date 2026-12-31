import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/garrys-mod/egg.json',root)));
test('Garrys Mod pins the stable native server, Sandbox and original banner',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.appId,4020);assert.equal(egg.provisioning.branch,'public');assert.equal(egg.provisioning.terminal,true);assert.equal(egg.provisioning.stopCommand,'quit');assert.deepEqual(egg.network.ports,[{name:'game',protocol:'udp',containerPort:27015}]);
 assert.equal(egg.lifecycle.start.args[egg.lifecycle.start.args.indexOf('+gamemode')+1],'sandbox');
 const image=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.32');
});
test('Garrys Mod rejects other installers, beta branches, programs and ports',()=>{
 for(const change of [v=>v.provisioning.appId++,v=>v.provisioning.branch='dev',v=>v.lifecycle.start.executable='sh',v=>v.lifecycle.start.args.push('+rcon_password'),v=>v.network.ports[0].containerPort=1]){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
