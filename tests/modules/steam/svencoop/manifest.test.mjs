import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/svencoop/egg.json',root)));
test('Sven Co-op retains Steam authentication and terminal quit with one assigned UDP port',()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.appId,276060);assert.equal(egg.provisioning.terminal,true);assert.equal(egg.provisioning.stopCommand,'quit');assert.deepEqual(egg.network.ports,[{name:'game',protocol:'udp',containerPort:27015}]);assert.equal(egg.lifecycle.start.executable,'svends_i686');assert(!egg.lifecycle.start.args.includes('-insecure'));assert(!egg.lifecycle.start.args.includes('sv_lan'));
});
test('Sven Co-op requires its first host release and preserves supplied artwork bytes',async()=>{
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.72');assert.equal(createHash('sha256').update(await readFile(new URL(egg.artwork.banner.path,root))).digest('hex'),egg.artwork.banner.sha256);
});
test('Sven Co-op rejects catalog changes to executable, branch, port, authentication or terminal',()=>{
 for(const change of [v=>{v.provisioning.login='account'},v=>{v.provisioning.appId=90},v=>{v.provisioning.branch='beta'},v=>{v.provisioning.terminal=false},v=>{v.lifecycle.start.executable='sh'},v=>{v.lifecycle.start.args.push('-insecure')},v=>{v.network.ports[0].containerPort=22}]){const value=structuredClone(egg);change(value);assert.equal(validateEggV2(value).valid,false);}
});
