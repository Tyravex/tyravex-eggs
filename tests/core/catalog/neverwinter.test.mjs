import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
test('NWN pins the official native environment, supplied banner and minimum host version',async()=>{
 const root=new URL('../../../',import.meta.url);
 const egg=JSON.parse(await readFile(new URL('eggs-v2/games/neverwinter-nights-ee/egg.json',root)));
 const registry=JSON.parse(await readFile(new URL('registry.v2.json',root)));
 assert.equal(egg.provisioning.kind,'native-archive');assert.equal(egg.provisioning.artifact.sha256,'e46444749cbd1f8238802b8c6d603ba8ed9252e6f1f835f2b5bd4933db6b96f3');
 assert.equal(egg.source.kind,'none');assert.equal(egg.network.ports.length,1);assert.equal(egg.network.ports[0].protocol,'udp');
 assert.equal(egg.provisioning.stopCommand,'quit');assert.equal(egg.provisioning.consoleInput,true);
 assert.equal(registry.eggs.find(row=>row.id===egg.metadata.id).minPanelVersion,'1.0.0-rc.61');
 const banner=await readFile(new URL(egg.artwork.banner.path,root));assert.equal(createHash('sha256').update(banner).digest('hex'),egg.artwork.banner.sha256);
});
