import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('eggs-v2/games/openra/egg.json',root)));

test('OpenRA pins three headless mod choices, source build, private secret and original gallery',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.dotnetMajor,10);assert.equal(egg.provisioning.artifact.bytes,36820794);assert.deepEqual(egg.network.ports.map(p=>p.protocol),['tcp']);assert.equal(egg.provisioning.consoleInput,undefined);
 assert.equal(egg.lifecycle.start.args.some(arg=>arg.includes('JOIN_PASSWORD')),false);assert.equal(egg.variables.find(v=>v.name==='JOIN_PASSWORD').type,'secret');
 const images=[egg.artwork.banner,...egg.artwork.banners.map(v=>v.image)];assert.equal(images.length,3);
 for(const image of images)assert.equal(createHash('sha256').update(await readFile(new URL(image.path,root))).digest('hex'),image.sha256);
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));assert.equal(registry.eggs.find(e=>e.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.43');
});
test('OpenRA rejects replaced source, arbitrary build, unmanaged port and exposed password args',()=>{
 for(const change of [e=>e.provisioning.artifact.sha256='0'.repeat(64),e=>e.provisioning.command='sh install.sh',e=>e.network.ports[0].containerPort=1235,e=>e.lifecycle.start.args.push('Server.Password=public')]){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
