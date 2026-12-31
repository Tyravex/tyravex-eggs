import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { validateEggV2 } from '../../../../src/core/validation/egg-v2.mjs';
const root = new URL('../../../../', import.meta.url);
const egg = JSON.parse(await readFile(new URL('eggs-v2/games/nanolimbo/egg.json',root)));

test('NanoLimbo pins the small official JAR, Java entrypoint, TCP and supplied artwork', async () => {
  assert.equal(validateEggV2(egg).valid,true);
  assert.equal(egg.provisioning.artifact.bytes,5447859);
  assert.equal(egg.provisioning.artifact.mainClass,'ua.nanit.limbo.NanoLimbo');
  assert.equal(egg.provisioning.artifact.sha256,'5d821d704271022dff02db6480be35852b071454677c5002a6bc2f022c995113');
  assert.deepEqual(egg.network.ports,[{name:'game-tcp',protocol:'tcp',containerPort:25565}]);
  assert.equal(egg.provisioning.stopCommand,'stop');
  const banner = await readFile(new URL(egg.artwork.banner.path,root));
  assert.equal(createHash('sha256').update(banner).digest('hex'),egg.artwork.banner.sha256);
});
test('NanoLimbo rejects an unreviewed installer, Java class, runtime and port', () => {
  for (const change of [v => v.provisioning.javaMajor=17, v => v.provisioning.artifact.mainClass='Other.Class',
      v => v.provisioning.artifact.sha256='0'.repeat(64), v => v.network.ports[0].containerPort=1,
      v => v.lifecycle.start.args.push('other.jar'),v => v.provisioning.stopCommand='kill']) {
    const invalid=structuredClone(egg);change(invalid);assert.equal(validateEggV2(invalid).valid,false);
  }
});
