import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/left-4-dead/egg.json',root)));
test('Left 4 Dead pins native Steam, Co-op, reviewed maps and original artwork',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.appId,222840);assert.equal(egg.provisioning.platform,'linux');assert.equal(egg.provisioning.stopCommand,'quit');assert.deepEqual(egg.network.ports,[{name:'game',protocol:'udp',containerPort:27015}]);
 const args=egg.lifecycle.start.args;assert.deepEqual(args.slice(args.indexOf('+map')),['+map','{{env:STARTUP_MAP}}','coop']);assert(!args.includes('-insecure'));
 const banner=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(banner).digest('hex'),egg.artwork.banner.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.34');
});
test('Left 4 Dead rejects alternate programs, platforms and managed ports',()=>{
 for(const change of [v=>v.provisioning.appId++,v=>v.provisioning.platform='windows',v=>v.lifecycle.start.executable='sh',v=>v.lifecycle.start.args.push('+rcon_password'),v=>v.network.ports[0].containerPort=1]){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
