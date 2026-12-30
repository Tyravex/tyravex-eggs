import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { validateEggV2 } from '../../../../src/core/validation/egg-v2.mjs';

const root = new URL('../../../../', import.meta.url);
test('ARK shutdown-failure draft is excluded from installation', async () => {
  const registry = JSON.parse(await readFile(new URL('registry.v2.json', root)));
  const candidate = JSON.parse(await readFile(new URL('drafts/games/ark-survival-evolved/egg.json', root)));
  assert.equal(registry.eggs.some(egg => egg.id === candidate.metadata.id), false);
  assert.equal(validateEggV2(candidate).valid, false);
});

test('ARK draft preserves the supplied artwork checksum', async () => {
  const candidate = JSON.parse(await readFile(new URL('drafts/games/ark-survival-evolved/egg.json', root)));
  const banner = await readFile(new URL('drafts/games/ark-survival-evolved/artwork/banner.png', root));
  assert.equal(createHash('sha256').update(banner).digest('hex'), candidate.artwork.banner.sha256);
});

test('ARK draft preserves archived implementation checksums', async () => {
  const checksums = JSON.parse(await readFile(new URL('drafts/games/ark-survival-evolved/implementation-checksums.json', root)));
  assert.ok(Object.keys(checksums).length > 0);
  for (const [path, expected] of Object.entries(checksums)) {
    // Archived Node and TypeScript tests are text to avoid automatic discovery.
    const archived = path.endsWith('.test.mjs') || path.endsWith('.spec.ts') ? `${path}.txt` : path;
    const bytes = await readFile(new URL(`drafts/games/ark-survival-evolved/implementation/${archived}`, root));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), expected, path);
  }
});
