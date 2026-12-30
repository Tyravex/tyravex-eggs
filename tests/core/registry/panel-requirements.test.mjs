import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import Ajv2020 from 'ajv/dist/2020.js';

const root = new URL('../../../', import.meta.url);
const load = async path => JSON.parse(await readFile(new URL(path, root), 'utf8'));
const catalogs = [await load('registry.json'), await load('registry.v2.json')];
const schemas = [await load('schemas/v1/registry.schema.json'), await load('schemas/v2/registry.schema.json')];
const ajv = new Ajv2020({ allErrors: true, strict: true });
const validators = schemas.map(schema => ajv.compile(schema));

test('every published Egg declares a canonical minimum and documents it in its own guide', async () => {
  for (const [i, catalog] of catalogs.entries()) {
    assert.equal(validators[i](catalog), true, JSON.stringify(validators[i].errors));
    for (const entry of catalog.eggs) {
      assert.equal(typeof entry.minPanelVersion, 'string', entry.id);
      const guide = await readFile(new URL(entry.path.replace('egg.json', 'README.md'), root), 'utf8');
      assert.ok(guide.includes(`Minimum Tyravex Panel: **${entry.minPanelVersion}**`), entry.id);
    }
  }
});

test('audited installer milestones remain independent of current Egg and game versions', () => {
  const entries = catalogs.flatMap(catalog => catalog.eggs);
  for (const [key, expected] of [
    ['tyravex.discord.nodejs', '1.0.0-rc.1'],
    ['tyravex.minecraft.java.vanilla', '1.0.0-rc.1'],
    ['tyravex.valheim.vanilla', '1.0.0-rc.1'],
    ['tyravex.minecraft.java.fabric', '1.0.0-rc.8'],
    ['tyravex.minecraft.proxy.velocity', '1.0.0-rc.9'],
    ['tyravex.hytale.vanilla', '1.0.0-rc.12'],
    ['tyravex.sevendaystodie.vanilla', '1.0.0-rc.12'],
    ['tyravex.americasarmy.provinggrounds', '1.0.0-rc.14'],
    ['tyravex.factorio.vanilla', '1.0.0-rc.14'],
    ['tyravex.kissmp.vanilla', '1.0.0-rc.15'],
    ['tyravex.cuberite.vanilla', '1.0.0-rc.15'],
  ]) assert.equal(entries.find(entry => entry.id === key)?.minPanelVersion, expected, key);
});

for (const value of [null, true, 1, '', 'v1.0.0', '01.0.0', '1.0', '1.0.0-rc.01', '1.0.0-preview.1', '1.0.0\n', '9999999999.0.0']) {
  test(`both registry schemas reject malformed panel requirement ${JSON.stringify(value)}`, () => {
    for (const [i, catalog] of catalogs.entries()) {
      const copy = structuredClone(catalog);
      copy.eggs[0].minPanelVersion = value;
      assert.equal(validators[i](copy), false);
    }
  });
}

test('legacy catalog schema consumers can still validate entries without a declared minimum', () => {
  for (const [i, catalog] of catalogs.entries()) {
    const copy = structuredClone(catalog);
    delete copy.eggs[0].minPanelVersion;
    assert.equal(validators[i](copy), true);
  }
});
