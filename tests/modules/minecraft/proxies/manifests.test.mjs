import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {validateEggV2} from '../../../../scripts/validate-v2.mjs';
for(const engine of ['velocity','bungeecord'])test(engine+' is an independent proxy recipe with no world installer',async()=>{
 const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/minecraft-proxy-'+engine+'/egg.json',import.meta.url)));
 assert.equal(validateEggV2(egg).valid,true);assert.equal(egg.provisioning.kind,'minecraft-proxy');assert.equal(egg.provisioning.engine,engine);
 assert.deepEqual(egg.lifecycle.start.args,['-jar','/data/server.jar']);assert.deepEqual(egg.network.ports.map(p=>[p.protocol,p.containerPort]),[['tcp',25565]]);
 assert.match(egg.runtime.reference,/@sha256:[a-f0-9]{64}$/);assert.deepEqual(egg.variables,[]);
 const invalid=structuredClone(egg);invalid.provisioning.engine='arbitrary-installer';assert.equal(validateEggV2(invalid).valid,false);
});
