import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/dont-starve-together/egg.json',import.meta.url)));
test('dont-starve-together declares the reviewed native Linux application and port group',()=>{
 assert.equal(validateEggV2(egg).valid,true);
 assert.equal(egg.provisioning.appId,343050);
 assert.equal(egg.provisioning.platform,'linux');
 assert.equal(egg.provisioning.login,'anonymous');
 assert.equal(egg.lifecycle.start.executable,"bin64/dontstarve_dedicated_server_nullrenderer_x64");
 assert.deepEqual(egg.network.ports.map(p=>[p.name,p.protocol]),[["game", "udp"], ["authentication", "udp"], ["master", "udp"]]);
});
test('dont-starve-together artwork matches its immutable checksum',async()=>{
 const bytes=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));
 assert.equal(createHash('sha256').update(bytes).digest('hex'),egg.artwork.banner.sha256);
});
test('dont-starve-together rejects unreviewed applications and account-based provisioning',()=>{
 for(const changes of [{appId:1},{login:'account'},{platform:'windows'},{branch:'beta'}]){
  const invalid=structuredClone(egg);Object.assign(invalid.provisioning,changes);
  assert.equal(validateEggV2(invalid).valid,false);
 }
});
