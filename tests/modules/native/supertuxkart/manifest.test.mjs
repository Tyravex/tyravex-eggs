import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../../..');
const egg=JSON.parse(fs.readFileSync(path.join(root,'eggs-v2/games/supertuxkart/egg.json')));
test('STK has one fixed source identity, paired UDP and graceful application console',()=>{
  assert.equal(egg.provisioning.consoleInput,true);assert.equal(egg.provisioning.stopCommand,'quit');
  assert.deepEqual(egg.network.ports,[{name:'game',protocol:'udp',containerPort:2759},{name:'discovery',protocol:'udp',containerPort:2760}]);
  assert.equal(egg.provisioning.artifact.sha256,'370270c7dcbecbc46b0e8fe8796ba5a64f63e4a54f1a20bca4bffd640293a596');
  assert.equal(egg.provisioning.supportArtifact.maxEntries,4101);
  assert.equal(egg.variables.find(v=>v.name==='JOIN_PASSWORD').type,'secret');
});
test('STK has a minimum panel version and unchanged provided artwork',()=>{
  const registry=JSON.parse(fs.readFileSync(path.join(root,'registry.v2.json')));
  assert.equal(registry.eggs.find(v=>v.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.74');
  assert.ok(fs.statSync(path.join(root,egg.artwork.banner.path)).size>1000);
});
