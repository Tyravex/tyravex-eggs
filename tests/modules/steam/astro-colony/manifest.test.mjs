import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('drafts/games/astro-colony/egg.json',root)));
test('Astro Colony remains unavailable until game networking is accepted',async()=>{
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));
 assert.equal(registry.eggs.some(e=>e.id===egg.metadata.id),false);
 assert.equal(validateEggV2(egg).valid,false);
});
test('Astro Colony draft preserves the supplied artwork checksum',async()=>{
 assert.equal(createHash('sha256').update(await readFile(new URL(egg.artwork.banner.path,root))).digest('hex'),egg.artwork.banner.sha256);
});
