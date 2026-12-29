import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('drafts/games/craftopia/egg.json',root)));
test('Craftopia remains an explicit draft until persistence acceptance passes',async()=>{
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));
 assert.equal(registry.eggs.some(e=>e.id===egg.metadata.id),false);
 assert.equal(validateEggV2(egg).valid,false);
});
test('both original Craftopia banner variants retain their checksums',async()=>{
 for(const item of [egg.artwork.banner,...egg.artwork.banners.map(e=>e.image)]){
  assert.equal(createHash('sha256').update(await readFile(new URL(item.path,root))).digest('hex'),item.sha256);
 }
});
