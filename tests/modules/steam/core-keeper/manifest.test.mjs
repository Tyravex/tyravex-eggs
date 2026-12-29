import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('drafts/games/core-keeper/egg.json',root)));
test('Core Keeper remains unavailable until safe normal shutdown passes',async()=>{
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));
 assert.equal(registry.eggs.some(e=>e.id===egg.metadata.id),false);
 assert.equal(validateEggV2(egg).valid,false);
});
test('Core Keeper draft artwork retains its immutable checksum',async()=>{
 const bytes=await readFile(new URL(egg.artwork.banner.path,root));
 assert.equal(createHash('sha256').update(bytes).digest('hex'),egg.artwork.banner.sha256);
});
