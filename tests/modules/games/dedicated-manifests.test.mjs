import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { validateEggV2 } from '../../../src/core/validation/egg-v2.mjs';
const root = new URL('../../../', import.meta.url);
for (const name of ['hytale-vanilla', '7-days-to-die-vanilla']) {
 const egg = JSON.parse(await readFile(new URL(`eggs-v2/games/${name}/egg.json`,root)));
 test(`${name}: fixed installer, pinned runtime and matching artwork`, async () => {
  assert.equal(validateEggV2(egg).valid,true);
  assert.match(egg.runtime.reference,/@sha256:[a-f0-9]{64}$/);
  const image=await readFile(new URL(egg.artwork.banner.path,root));
  assert.equal(createHash('sha256').update(image).digest('hex'),egg.artwork.banner.sha256);
  assert.equal(egg.source.kind,'none');
  assert.equal(egg.variables.some(v=>/TOKEN|CREDENTIAL/.test(v.name)),false);
 });
 test(`${name}: preserves its own protocol and never exposes private controls`, () => {
  if(name==='hytale-vanilla') {
   assert.equal(egg.provisioning.authentication,'owner-device-code');
   assert.deepEqual(egg.network.ports.map(p=>[p.protocol,p.containerPort]),[['udp',5520]]);
  } else {
   assert.equal(egg.provisioning.appId,294420);
   assert.equal(egg.provisioning.login,'anonymous');
   assert.equal(egg.network.ports.length,5);
   assert.equal(egg.network.ports.some(p=>p.containerPort===8081),false);
  }
 });
}
