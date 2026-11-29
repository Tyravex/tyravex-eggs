import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parseArtwork, validateArtworkFile } from '../../../src/core/artwork/artwork-v1.mjs';
const image = { path: 'artwork/icon.png', sha256: 'a'.repeat(64) };
const icon = { id: 'grass', name: 'Grass', image };
test('icon gallery remains bounded and rejects duplicate IDs and unsafe references', () => {
  assert.equal(parseArtwork({ icons: [icon] }).length, 1);
  for (const icons of [[], Array(33).fill(icon), [icon, icon], [{ ...icon, script: true }], [{ ...icon, image: { ...image, path: '../private.png' } }]]) assert.throws(() => parseArtwork({ icons }));
});
test('Minecraft icon pack contains 20 distinct verified 64x64 PNG images and a default', async () => {
  const root = new URL('../../../', import.meta.url);
  const egg = JSON.parse(await readFile(new URL('eggs-v2/games/minecraft-java-vanilla/egg.json', root), 'utf8'));
  assert.equal(egg.artwork.icons.length, 20);
  assert.equal(egg.artwork.icon.sha256, egg.artwork.icons[0].image.sha256);
  assert.equal(new Set(egg.artwork.icons.map(icon => icon.image.sha256)).size, 20);
  for (const icon of egg.artwork.icons) {
    await validateArtworkFile(fileURLToPath(root), icon.image);
    const bytes = await readFile(new URL(icon.image.path, root));
    assert.equal(bytes.readUInt32BE(16), 64); assert.equal(bytes.readUInt32BE(20), 64);
  }
});
