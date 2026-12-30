import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const root=new URL('../../../../',import.meta.url);
const egg=JSON.parse(await readFile(new URL('drafts/games/ddnet/egg.json',root)));
test('The rejected DDNet Steam draft remains invalid while the accepted archive is available',async()=>{
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));
 const entry=registry.eggs.find(e=>e.id===egg.metadata.id);assert.equal(entry.path,'eggs-v2/games/ddnet/egg.json');
 const accepted=JSON.parse(await readFile(new URL(entry.path,root)));assert.equal(accepted.provisioning.kind,'native-archive');
 assert.equal(validateEggV2(egg).valid,false);
});
test('DDNet draft preserves the supplied artwork checksum',async()=>{
 assert.equal(createHash('sha256').update(await readFile(new URL(egg.artwork.banner.path,root))).digest('hex'),egg.artwork.banner.sha256);
});
