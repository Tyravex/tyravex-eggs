import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validateEggV2} from '../../../../scripts/validate-v2.mjs';
const registry=JSON.parse(await readFile(new URL('../../../../registry.v2.json',import.meta.url)));
for(const engine of ['paper','folia','spigot','purpur','fabric','quilt','forge','neoforge']) test(engine+' declares a named installer and verified engine artwork',async()=>{
 const entry=registry.eggs.find(row=>row.id==='tyravex.minecraft.java.'+engine);
 assert.ok(entry);const egg=JSON.parse(await readFile(new URL('../../../../'+entry.path,import.meta.url)));
 assert.equal(validateEggV2(egg).valid,true);
 assert.equal(egg.provisioning.engine,engine);assert.equal(egg.provisioning.kind,'minecraft');
 assert.equal(egg.metadata.version,entry.version);assert.equal(egg.metadata.name,entry.name);
 assert.equal(egg.artwork.banner.path,engine==='spigot'?'artwork/minecraft/spigot/banner-1.png':['fabric','quilt','neoforge','paper','purpur','folia'].includes(engine)?`artwork/minecraft/${engine}/banner.png`:'artwork/minecraft/vanilla/banner.png');
 assert.equal(egg.artwork.icons.length,20);assert.deepEqual(egg.source,{kind:'none'});
 const invalid=structuredClone(egg);invalid.provisioning.engine='arbitrary-shell';
 assert.equal(validateEggV2(invalid).valid,false);
});
