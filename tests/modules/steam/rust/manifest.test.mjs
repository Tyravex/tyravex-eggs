import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/rust/egg.json',import.meta.url)));
test('one Rust Egg owns reviewed public and staging profiles and only game/query public ports',()=>{
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.appId,258550);
 assert.deepEqual(egg.profiles.map(p=>p.id),['standard','auto-wipe','staging']);
 assert.deepEqual(egg.network.ports.map(p=>[p.name,p.protocol]),[['game','udp'],['query','udp']]);
 assert.equal(egg.profiles[1].automation,'rust-wipe');assert.equal(egg.profiles[1].enabled,undefined);
 assert.ok(!JSON.stringify(egg).includes('rcon.password'));
});
test('Rust profile banner preserves original bytes and has no separate duplicate Egg',async()=>{
 const image=egg.profiles[1].artwork.banner;const bytes=await readFile(new URL('../../../../'+image.path,import.meta.url));
 assert.equal(createHash('sha256').update(bytes).digest('hex'),image.sha256);
 const registry=JSON.parse(await readFile(new URL('../../../../registry.v2.json',import.meta.url)));
 assert.equal(registry.eggs.filter(e=>e.id.startsWith('tyravex.rust.')).length,1);
});
test('Rust rejects remote executable/automation overrides and account installation',()=>{
 for(const change of [{appId:1},{branch:'staging'},{login:'account'},{platform:'windows'}]){const bad=structuredClone(egg);Object.assign(bad.provisioning,change);assert.equal(validateEggV2(bad).valid,false);}
 const bad=structuredClone(egg);bad.profiles[1].command='rm -rf /';assert.equal(validateEggV2(bad).valid,false);
});
