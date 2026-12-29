import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {validateEggV2} from '../../../../src/core/validation/egg-v2.mjs';
const egg=JSON.parse(await readFile(new URL('../../../../eggs-v2/games/colony-survival/egg.json',import.meta.url)));
test('Colony Survival declares native Steam installation and managed gameplay/query UDP ports',()=>{
 assert.equal(validateEggV2(egg).valid,true);
 assert.equal(egg.provisioning.appId,748090);
 assert.equal(egg.provisioning.platform,'linux');
 assert.equal(egg.provisioning.login,'anonymous');
 assert.equal(egg.lifecycle.start.executable,'colonyserver.x86_64');
 assert.deepEqual(egg.network.ports.map(p=>[p.name,p.protocol]),[['game','udp'],['query','udp']]);
 assert.ok(egg.lifecycle.start.args.includes('{{port:game}}'));
 assert.ok(egg.lifecycle.start.args.includes('{{port:query}}'));
 assert.deepEqual(egg.variables.map(v=>v.name),['SERVER_NAME','MAX_PLAYERS']);
});
test('Colony Survival includes the original artwork with its checksum',async()=>{
 const bytes=await readFile(new URL('../../../../'+egg.artwork.banner.path,import.meta.url));
 assert.equal(createHash('sha256').update(bytes).digest('hex'),egg.artwork.banner.sha256);
});
test('Colony Survival rejects other applications and implicit account logins',()=>{
 for(const changes of [{appId:1},{login:'account'},{platform:'windows'},{branch:'beta'}]){
  const invalid=structuredClone(egg);Object.assign(invalid.provisioning,changes);
  assert.equal(validateEggV2(invalid).valid,false);
 }
});
