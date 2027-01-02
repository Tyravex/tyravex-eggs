import { TOTAL_EGG_COUNT } from '../../helpers/catalog-counts.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
    mkdtemp,
    mkdir,
    cp,
    readFile,
    writeFile,
    rm
} from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import {
    loadCatalog
} from '../../../src/core/catalog/catalog.mjs';

const repo = resolve(
    dirname(fileURLToPath(import.meta.url)),
    '../../..'
);

const v1Registry = 'registry.json';
const v2Registry = 'registry.v2.json';

const files = [
    'eggs-v2/games/rust/egg.json',
    'artwork/rust/auto-wipe.png',
    v1Registry,
    v2Registry,
    'schemas/v1/egg.schema.json',
    'schemas/v1/registry.schema.json',
    'schemas/v2/egg.schema.json',
    'schemas/v2/registry.schema.json',
    'eggs/bots/discord-nodejs/egg.json',
    'eggs/bots/discord-python/egg.json',
    'artwork/bots/discord/banner.png',
    'artwork/bots/telegram/banner.png',
    'eggs/bots/telegram-nodejs/egg.json',
    'eggs/bots/telegram-python/egg.json',
    'eggs/applications/universal-nodejs/egg.json',
    'eggs/applications/universal-python/egg.json',
    'eggs-v2/games/minecraft-proxy-velocity/egg.json',
    'eggs-v2/games/minecraft-proxy-bungeecord/egg.json',
    'eggs-v2/games/minecraft-java-fabric/egg.json',
    'eggs-v2/games/minecraft-java-quilt/egg.json',
    'eggs-v2/games/minecraft-java-folia/egg.json',
    'artwork/minecraft/folia/banner.png',
    'eggs-v2/games/minecraft-java-canvas/egg.json',
    'eggs-v2/games/minecraft-java-spongevanilla/egg.json',
    'eggs-v2/games/minecraft-java-spongeforge/egg.json',
    'artwork/minecraft/spongeforge/banner.png',
    'artwork/minecraft/spongevanilla/banner.png',
    'eggs-v2/games/minecraft-java-arclight/egg.json',
    'artwork/minecraft/arclight/banner.png',
    'artwork/minecraft/canvas/banner.png',
    'artwork/minecraft/quilt/banner.png',
    'eggs-v2/games/minecraft-java-forge/egg.json',
    'eggs-v2/games/minecraft-java-neoforge/egg.json',
    'eggs-v2/games/minecraft-java-paper/egg.json',
    'eggs-v2/games/minecraft-java-purpur/egg.json',
    'eggs-v2/games/minecraft-java-spigot/egg.json',
    'eggs-v2/games/minecraft-java-vanilla/egg.json',
    'artwork/minecraft/vanilla/banner.png',
    'artwork/minecraft/fabric/banner.png',
    'artwork/minecraft/neoforge/banner.png',
    'artwork/minecraft/paper/banner.png',
    'artwork/minecraft/spigot/banner-1.png',
    'artwork/minecraft/spigot/banner-2.png',
    'artwork/minecraft/purpur/banner.png',
    'eggs-v2/games/valheim-vanilla/egg.json',
    'artwork/valheim/banner.png',
    'eggs-v2/games/hytale-vanilla/egg.json',
    'eggs-v2/games/7-days-to-die-vanilla/egg.json',
    'artwork/hytale-vanilla/banner.png',
    'artwork/7-days-to-die-vanilla/banner.png',
    'eggs-v2/games/americas-army-proving-grounds/egg.json',
    'eggs-v2/games/colony-survival/egg.json',
    'artwork/colony-survival/banner.png',
    'eggs-v2/games/avorion/egg.json',
    'artwork/avorion/banner.png',
    'eggs-v2/games/barotrauma/egg.json',
    'artwork/barotrauma/banner.png',
    'eggs-v2/games/palworld/egg.json',
    'artwork/palworld/banner.png',
    'eggs-v2/games/counter-strike-1-6-vanilla/egg.json',
    'artwork/counter-strike-1-6-vanilla/banner.png',
    'artwork/counter-strike-1-6-vanilla/rehlds.png',
    'eggs-v2/games/counter-strike-source/egg.json',
    'artwork/counter-strike-source/banner.png',
    'eggs-v2/games/arma-reforger/egg.json',
    'artwork/arma-reforger/banner.png',
    'eggs-v2/games/fistful-of-frags/egg.json',
    'artwork/fistful-of-frags/banner.png',
    'eggs-v2/games/citadel-forged-with-fire/egg.json',
    'artwork/citadel-forged-with-fire/banner.png',
    'artwork/citadel-forged-with-fire/banner-2.png',
    'eggs-v2/games/dont-starve-together/egg.json',
    'artwork/dont-starve-together/banner.png',
    'eggs-v2/games/archean/egg.json',
    'artwork/archean/banner.png',
    'eggs-v2/games/factorio/egg.json',
    'artwork/factorio/banner.png',
    'eggs-v2/games/impostor/egg.json',
    'artwork/impostor/banner.png',
    'eggs-v2/games/limbo/egg.json',
    'eggs-v2/games/nanolimbo/egg.json',
    'eggs-v2/games/openmp/egg.json',
    'eggs-v2/games/luanti/egg.json',
    'eggs-v2/games/sauerbraten/egg.json',
    'eggs-v2/games/necesse/egg.json',
    'eggs-v2/games/left-4-dead-2/egg.json',
    'eggs-v2/games/left-4-dead/egg.json',
    'eggs-v2/games/project-zomboid/egg.json',
    'eggs-v2/games/puck/egg.json',
    'eggs-v2/games/jc3mp/egg.json',
    'eggs-v2/games/nuclear-option/egg.json',
    'eggs-v2/games/longvinter/egg.json',
    'eggs-v2/games/mordhau/egg.json',
    'eggs-v2/games/renown/egg.json',
    'eggs-v2/games/humanitz/egg.json',
    'eggs-v2/games/rising-world-unity/egg.json',
    'eggs-v2/games/holdfast-naw/egg.json',
    'eggs-v2/games/satisfactory/egg.json',
    'eggs-v2/games/eco/egg.json',
    'eggs-v2/games/clusterio/egg.json',
    'eggs-v2/games/dmp/egg.json',
    'eggs-v2/games/nzp/egg.json',
    'eggs-v2/games/soldat/egg.json',
    'eggs-v2/games/srb2/egg.json',
    'eggs-v2/games/svencoop/egg.json',
    'eggs-v2/games/supertuxkart/egg.json',
    'eggs-v2/games/teeworlds/egg.json',
    'artwork/teeworlds/banner.png',
    'artwork/supertuxkart/banner.png',
    'artwork/svencoop/banner.png',
    'artwork/srb2/banner.png',
    'artwork/soldat/banner.png',
    'artwork/nzp/banner.png',
    'eggs-v2/games/assetto-server/egg.json',
    'artwork/assetto-server/banner.png',
    'artwork/assetto-server/alternate.png',
    'artwork/dmp/banner.png',
    'artwork/clusterio/banner.png',
    'eggs-v2/games/neverwinter-nights-ee/egg.json',
    'artwork/neverwinter-nights-ee/banner.png',
    'artwork/eco/banner.png',
    'artwork/satisfactory/banner.png',
    'artwork/holdfast-naw/banner.png',
    'artwork/rising-world-unity/banner.png',
    'eggs-v2/games/plains-of-pain/egg.json',
    'artwork/plains-of-pain/banner.png',
    'artwork/humanitz/banner.png',
    'artwork/renown/banner.png',
    'artwork/mordhau/banner.png',
    'artwork/longvinter/banner.png',
    'artwork/nuclear-option/banner.png',
    'eggs-v2/games/lac-online/egg.json',
    'artwork/lac-online/banner.png',
    'artwork/lac-online/banner-alternate.png',
    'artwork/jc3mp/banner.png',
    'eggs-v2/games/operation-harsh-doorstop/egg.json',
    'artwork/operation-harsh-doorstop/banner.png',
    'eggs-v2/games/insurgency-sandstorm/egg.json',
    'artwork/insurgency-sandstorm/banner.png',
    'artwork/puck/banner.png',
    'eggs-v2/games/rimworld-together/egg.json',
    'eggs-v2/games/multi-theft-auto/egg.json',
    'eggs-v2/games/clone-hero/egg.json',
    'eggs-v2/games/powernukkitx/egg.json',
    'eggs-v2/games/openra/egg.json',
    'eggs-v2/games/openrct2/egg.json',
    'eggs-v2/games/mcgalaxy/egg.json',
    'artwork/mcgalaxy/banner.png',
    'artwork/openrct2/banner.png',
    'artwork/openra/ra.png',
    'artwork/openra/cnc.png',
    'artwork/openra/d2k.png',
    'artwork/powernukkitx/banner.png',
    'artwork/clone-hero/banner.png',
    'artwork/multi-theft-auto/banner.png',
    'artwork/rimworld-together/banner.png',
    'artwork/project-zomboid/banner.png',
    'artwork/left-4-dead/banner.png',
    'artwork/left-4-dead-2/banner.png',
    'eggs-v2/games/garrys-mod/egg.json',
    'artwork/garrys-mod/banner.png',
    'eggs-v2/games/no-more-room-in-hell/egg.json',
    'eggs-v2/games/quake-live/egg.json',
    'artwork/quake-live/banner.png',
    'artwork/no-more-room-in-hell/banner.png',
    'artwork/necesse/banner-1.png',
    'artwork/necesse/banner-2.png',
    'artwork/necesse/banner-3.png',
    'artwork/sauerbraten/banner.png',
    'artwork/luanti/banner.png',
    'artwork/openmp/banner.png',
    'artwork/openmp/san-andreas-multiplayer.png',
    'artwork/nanolimbo/banner.png',
    'artwork/limbo/banner.png',
    'eggs-v2/games/mindustry/egg.json',
    'artwork/mindustry/banner.png',
    'eggs-v2/games/gtac/egg.json',
    'artwork/gtac/banner.png',
    'eggs-v2/games/cs2d/egg.json',
    'artwork/cs2d/banner.png',
    'eggs-v2/games/beammp/egg.json',
    'artwork/beammp/banner.png',
    'eggs-v2/games/cuberite/egg.json',
    'artwork/cuberite/banner.png',
    'eggs-v2/games/kissmp/egg.json',
    'artwork/kissmp/banner.png',
    'eggs-v2/games/ddnet/egg.json',
    'artwork/ddnet/banner.png',
    'artwork/ddnet/banner-alternative.png',
    'eggs-v2/games/assaultcube/egg.json',
    'artwork/assaultcube/banner.png',
    'eggs-v2/games/half-life-2-deathmatch/egg.json',
    'artwork/half-life-2-deathmatch/banner.png',
    'artwork/americas-army-proving-grounds/banner.png'
];

async function withFixture(run) {
    const root = await mkdtemp(
        join(tmpdir(), 'tyravex-catalog-')
    );

    try {
        await cp(join(repo, 'artwork/minecraft/icons'), join(root, 'artwork/minecraft/icons'), { recursive: true });
        for (const file of files) {
            const destination = join(root, file);

            await mkdir(dirname(destination), {
                recursive: true
            });

            await cp(join(repo, file), destination);
        }

        await run(root);
    } finally {
        await rm(root, {
            recursive: true,
            force: true
        });
    }
}

async function updateJson(root, relativePath, change) {
    const path = join(root, relativePath);

    const data = JSON.parse(
        await readFile(path, 'utf8')
    );

    change(data);

    await writeFile(
        path,
        JSON.stringify(data, null, 2) + '\n',
        'utf8'
    );
}

test('loads a valid isolated catalog', async () => {
    await withFixture(async root => {
        const catalog = await loadCatalog(root);

        assert.equal(catalog.length, TOTAL_EGG_COUNT);
    });
});

test('rejects duplicate IDs in v1 registry', async () => {
    await withFixture(async root => {
        await updateJson(root, v1Registry, registry => {
            registry.eggs[1].id = registry.eggs[0].id;
        });

        await assert.rejects(
            loadCatalog(root),
            /Egg catalog validation failed/
        );
    });
});

test('rejects duplicate IDs in v2 registry', async () => {
    await withFixture(async root => {
        await updateJson(root, v2Registry, registry => {
            registry.eggs.push({
                ...registry.eggs[0]
            });
        });

        await assert.rejects(
            loadCatalog(root),
            /Egg catalog validation failed/
        );
    });
});

test('rejects IDs shared by v1 and v2', async () => {
    await withFixture(async root => {
        const v1 = JSON.parse(
            await readFile(join(root, v1Registry), 'utf8')
        );

        await updateJson(root, v2Registry, registry => {
            registry.eggs[0].id = v1.eggs[0].id;
        });

        await assert.rejects(
            loadCatalog(root),
            /Egg catalog validation failed/
        );
    });
});

test('rejects a missing v1 manifest', async () => {
    await withFixture(async root => {
        await rm(
            join(root, 'eggs/bots/discord-nodejs/egg.json')
        );

        await assert.rejects(
            loadCatalog(root),
            /Egg catalog validation failed/
        );
    });
});

test('rejects a missing v2 manifest', async () => {
    await withFixture(async root => {
        await rm(
            join(
                root,
                'eggs-v2/games/minecraft-java-vanilla/egg.json'
            )
        );

        await assert.rejects(
            loadCatalog(root),
            /Egg catalog validation failed/
        );
    });
});

test('rejects invalid v1 manifest metadata', async () => {
    await withFixture(async root => {
        await updateJson(
            root,
            'eggs/bots/discord-nodejs/egg.json',
            egg => {
                egg.id = 'tyravex.invalid.discord';
            }
        );

        await assert.rejects(
            loadCatalog(root),
            /Egg catalog validation failed/
        );
    });
});

test('rejects invalid v2 manifest', async () => {
    await withFixture(async root => {
        await updateJson(
            root,
            'eggs-v2/games/minecraft-java-vanilla/egg.json',
            egg => {
                egg.schemaVersion = 999;
            }
        );

        await assert.rejects(
            loadCatalog(root),
            /Egg catalog validation failed/
        );
    });
});

test('rejects unsafe registry traversal paths', async () => {
    await withFixture(async root => {
        await updateJson(root, v1Registry, registry => {
            registry.eggs[0].path = '../outside/egg.json';
        });

        await assert.rejects(
            loadCatalog(root),
            /Egg catalog validation failed/
        );
    });
});

test('rejects unsupported registry schema version', async () => {
    await withFixture(async root => {
        await updateJson(root, v2Registry, registry => {
            registry.schemaVersion = 999;
        });

        await assert.rejects(
            loadCatalog(root),
            /Egg catalog validation failed/
        );
    });
});
