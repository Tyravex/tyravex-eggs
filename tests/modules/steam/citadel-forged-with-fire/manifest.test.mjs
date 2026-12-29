import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/citadel-forged-with-fire/egg.json',import.meta.url)));
test('citadel-forged-with-fire declares the reviewed native Linux application and port group',()=>{
 assert.equal(validateEggV2(egg).valid,true);
 assert.equal(egg.provisioning.appId,489650);
 assert.equal(egg.provisioning.platform,'linux');
 assert.equal(egg.provisioning.login,'anonymous');
 assert.equal(egg.lifecycle.start.executable,"Citadel/Binaries/Linux/CitadelServer-Linux-Shipping");
 assert.deepEqual(egg.network.ports.map(p=>[p.name,p.protocol]),[["game", "udp"], ["query", "udp"]]);
});
test('citadel-forged-with-fire artwork matches its immutable checksum',async()=>{
 const bytes=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));
 assert.equal(createHash('sha256').update(bytes).digest('hex'),egg.artwork.banner.sha256);
});
test('citadel-forged-with-fire rejects unreviewed applications and account-based provisioning',()=>{
 for(const changes of [{appId:1},{login:'account'},{platform:'windows'},{branch:'beta'}]){
  const invalid=structuredClone(egg);Object.assign(invalid.provisioning,changes);
  assert.equal(validateEggV2(invalid).valid,false);
 }
});
