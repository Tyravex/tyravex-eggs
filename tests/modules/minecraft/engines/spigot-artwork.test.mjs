import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';

const root = new URL('../../../../', import.meta.url);
const egg = JSON.parse(await readFile(new URL('eggs-v2/games/minecraft-java-spigot/egg.json', root)));

test('Spigot artwork release retains its installed engine, runtime and allocation contract', async () => {
  assert.equal(egg.metadata.version, '1.0.1');
  assert.deepEqual(egg.provisioning, {kind: 'minecraft', engine: 'spigot', versions: {channels: ['release'], allowlist: []}});
  assert.equal(egg.runtime.reference, 'docker.io/library/eclipse-temurin@sha256:a23dfdaf46f0fed2a5332565fe504fc02cfe0149ca68f6a58722ab96020cf68d');
  assert.deepEqual(egg.source, {kind: 'none'});
  assert.deepEqual(egg.network.ports, [{name: 'minecraft', protocol: 'tcp', containerPort: 25565}]);
  assert.deepEqual(egg.lifecycle.start, {executable: 'java', args: ['-jar', '/data/server.jar', 'nogui']});
  assert.equal(egg.artwork.icons.length, 20);
  const registry = JSON.parse(await readFile(new URL('registry.v2.json', root)));
  const entry = registry.eggs.find(entry => entry.id === egg.metadata.id);
  assert.equal(entry.version, egg.metadata.version);
  assert.equal(entry.minPanelVersion, '1.0.0-rc.8');
});

test('Spigot supplies a verified PNG banner rather than the Vanilla fallback', async () => {
  assert.equal(egg.artwork.banner.path, 'artwork/minecraft/spigot/banner-1.png');
  const bytes = await readFile(new URL(egg.artwork.banner.path, root));
  assert.deepEqual(bytes.subarray(0, 8), Buffer.from([137,80,78,71,13,10,26,10]));
  assert.equal(createHash('sha256').update(bytes).digest('hex'), egg.artwork.banner.sha256);
});

test('Spigot exposes both original banner choices in one Egg', async () => {
  assert.equal(egg.artwork.banners.length,2);
  assert.deepEqual(egg.artwork.banner,egg.artwork.banners[0].image);
  assert.equal(new Set(egg.artwork.banners.map(item=>item.id)).size,2);
  assert.equal(new Set(egg.artwork.banners.map(item=>item.image.sha256)).size,2);
  for(const entry of egg.artwork.banners){
    const bytes=await readFile(new URL(entry.image.path,root));
    assert.deepEqual(bytes.subarray(0,8),Buffer.from([137,80,78,71,13,10,26,10]));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),entry.image.sha256);
  }
});
