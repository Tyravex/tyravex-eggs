import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/americas-army-proving-grounds/egg.json',import.meta.url)));
test('AAPG declares a native anonymous Steam recipe and all three UDP ports',()=>{
 assert.equal(validateEggV2(egg).valid,true);
 assert.equal(egg.provisioning.appId,203300);
 assert.equal(egg.provisioning.platform,'linux');
 assert.equal(egg.provisioning.login,'anonymous');
 assert.equal(egg.lifecycle.start.executable,'Binaries/Linux/AAPG');
 assert.deepEqual(egg.network.ports.map(p=>[p.name,p.protocol]),[['game','udp'],['auth','udp'],['query','udp']]);
 assert.equal(egg.provisioning.stopSignal,'SIGINT');
 assert.equal(egg.provisioning.stopTimeoutSeconds,120);
});
test('AAPG includes the original artwork with an immutable digest',async()=>{
 const bytes=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));
 assert.equal(createHash('sha256').update(bytes).digest('hex'),egg.artwork.banner.sha256);
 assert.match(egg.runtime.reference,/@sha256:[a-f0-9]{64}$/);
});
test('AAPG rejects unreviewed App IDs, credentials and Windows provisioning',()=>{
 for(const changes of [{appId:1},{login:'account'},{platform:'windows'},{branch:'beta'}]){
  const invalid=structuredClone(egg);Object.assign(invalid.provisioning,changes);
  assert.equal(validateEggV2(invalid).valid,false);
 }
});
