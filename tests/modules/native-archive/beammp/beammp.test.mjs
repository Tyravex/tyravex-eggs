import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/beammp/egg.json',import.meta.url)));
test('BeamMP pins the official ELF64, TCP/UDP and reviewed console shutdown',async()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.artifact.format,'elf');assert.equal(egg.provisioning.stopCommand,'exit');assert.deepEqual(egg.network.ports.map(p=>p.protocol),['tcp','udp']);assert.ok(egg.network.ports.every(p=>p.containerPort===30814));
 const image=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
});
test('BeamMP rejects alternate artifacts, shell arguments and shutdown commands',()=>{
 for(const change of [v=>v.provisioning.artifact.sha256='0'.repeat(64),v=>v.provisioning.artifact.format='zip',v=>v.lifecycle.start.args.push('--unreviewed'),v=>v.provisioning.stopCommand='kill',v=>v.network.ports[0].containerPort=1234]){const bad=structuredClone(egg);change(bad);assert.equal(validateEggV2(bad).valid,false);}
});
