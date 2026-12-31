import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {loadCatalog} from '../../../src/core/catalog/catalog.mjs';
test('a provider-blocked Banana Shooter draft is not advertised as installable',async()=>{
 const catalog=await loadCatalog();
 assert.equal(catalog.some(entry=>entry.id==='tyravex.bananashooter.vanilla'),false);
 const draft=JSON.parse(await readFile(new URL('../../../drafts/games/banana-shooter/unverified-egg.json',import.meta.url)));
 const banner=await readFile(new URL('../../../drafts/games/banana-shooter/banner.png',import.meta.url));
 assert.equal(createHash('sha256').update(banner).digest('hex'),draft.artwork.banner.sha256);
 const note=await readFile(new URL('../../../drafts/games/banana-shooter/README.md',import.meta.url),'utf8');
 assert.match(note,/No subscription/);
});

test('the historical Sauerbraten draft remains distinct from the accepted Egg',async()=>{
 const catalog=await loadCatalog();assert.equal(catalog.some(e=>e.id==='tyravex.sauerbraten.vanilla'),true);
 const draft=JSON.parse(await readFile(new URL('../../../drafts/games/sauerbraten/egg.json',import.meta.url)));
 const banner=await readFile(new URL('../../../drafts/games/sauerbraten/artwork/banner.png',import.meta.url));
 assert.equal(createHash('sha256').update(banner).digest('hex'),draft.artwork.banner.sha256);
 const note=await readFile(new URL('../../../drafts/games/sauerbraten/README.md',import.meta.url),'utf8');
 assert.match(note,/100 GB total batch budget/);assert.match(note,/not a supported installation/);
});
