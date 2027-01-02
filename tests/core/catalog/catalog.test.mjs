import { V2_EGG_COUNT, TOTAL_EGG_COUNT } from '../../helpers/catalog-counts.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';

import {
    loadCatalog,
    findEgg,
    filterEggs
} from '../../../src/core/catalog/catalog.mjs';

test('loads all registered Eggs', async () => {
    const catalog = await loadCatalog();

    assert.equal(catalog.length, TOTAL_EGG_COUNT);
    assert.equal(new Set(catalog.map(egg => egg.id)).size, TOTAL_EGG_COUNT);
});

test('catalog is sorted by ID', async () => {
    const catalog = await loadCatalog();

    const ids = catalog.map(egg => egg.id);

    assert.deepEqual(
        ids,
        [...ids].sort((a, b) => a.localeCompare(b))
    );
});

test('finds an Egg by ID', async () => {
    const catalog = await loadCatalog();

    const egg = findEgg(
        catalog,
        'tyravex.minecraft.java.vanilla'
    );

    assert.equal(egg?.name, 'Minecraft Java - Vanilla');
    assert.equal(egg?.formatVersion, 2);
    assert.equal(
        egg?.path,
        'eggs-v2/games/minecraft-java-vanilla/egg.json'
    );
});

test('returns null for an unknown Egg', async () => {
    const catalog = await loadCatalog();

    assert.equal(
        findEgg(catalog, 'tyravex.unknown'),
        null
    );
});

test('filters Eggs by category', async () => {
    const catalog = await loadCatalog();

    const bots = filterEggs(catalog, {
        category: 'bots'
    });

    assert.equal(bots.length, 4);
    assert.ok(bots.every(egg => egg.category === 'bots'));
});

test('filters Eggs by format version', async () => {
    const catalog = await loadCatalog();

    const v1 = filterEggs(catalog, {
        formatVersion: 1
    });

    const v2 = filterEggs(catalog, {
        formatVersion: 2
    });

    assert.equal(v1.length, 6);
    assert.equal(v2.length, V2_EGG_COUNT);
});

test('supports combined filters', async () => {
    const catalog = await loadCatalog();

    const result = filterEggs(catalog, {
        category: 'games',
        formatVersion: 2
    });

    assert.deepEqual(
        result.map(egg => egg.id),
        ["tyravex.americasarmy.provinggrounds", "tyravex.archean.vanilla", "tyravex.armareforger.vanilla", "tyravex.assaultcube.vanilla", "tyravex.assetto.server", "tyravex.avorion.vanilla", "tyravex.barotrauma.vanilla", "tyravex.beammp.vanilla", "tyravex.citadel.vanilla", "tyravex.classicube.mcgalaxy", "tyravex.clonehero.vanilla", "tyravex.clusterio.standalone", "tyravex.colonysurvival.vanilla", "tyravex.counterstrike.source", "tyravex.counterstrike16.vanilla", "tyravex.cs2d.vanilla", "tyravex.cuberite.vanilla", "tyravex.ddnet.vanilla", "tyravex.dontstarvetogether.vanilla", "tyravex.eco.vanilla", "tyravex.factorio.vanilla", "tyravex.fistfuloffrags.vanilla", "tyravex.garrysmod.vanilla", "tyravex.gtac.vanilla", "tyravex.halflife2.deathmatch", "tyravex.holdfast.vanilla", "tyravex.humanitz.vanilla", "tyravex.hytale.vanilla", "tyravex.impostor.vanilla", "tyravex.insurgency.sandstorm", "tyravex.justcause3.multiplayer", "tyravex.kerbal.darkmultiplayer", "tyravex.kissmp.vanilla", "tyravex.lac.online", "tyravex.left4dead.vanilla", "tyravex.left4dead2.vanilla", "tyravex.limbo.vanilla", "tyravex.longvinter.vanilla", "tyravex.luanti.minetest", "tyravex.mindustry.vanilla", "tyravex.minecraft.java.arclight", "tyravex.minecraft.java.canvas", "tyravex.minecraft.java.fabric", "tyravex.minecraft.java.folia", "tyravex.minecraft.java.forge", "tyravex.minecraft.java.neoforge", "tyravex.minecraft.java.paper", "tyravex.minecraft.java.purpur", "tyravex.minecraft.java.quilt", "tyravex.minecraft.java.spigot", "tyravex.minecraft.java.spongeforge", "tyravex.minecraft.java.spongevanilla", "tyravex.minecraft.java.vanilla", "tyravex.minecraft.proxy.bungeecord", "tyravex.minecraft.proxy.velocity", "tyravex.mordhau.vanilla", "tyravex.multitheftauto.vanilla", "tyravex.nanolimbo.vanilla", "tyravex.necesse.vanilla", "tyravex.neverwinter.nights.enhanced", "tyravex.nmrih.vanilla", "tyravex.nuclearoption.vanilla", "tyravex.nzp.server", "tyravex.openmp.vanilla", "tyravex.openra.vanilla", "tyravex.openrct2.vanilla", "tyravex.operationharshdoorstop.vanilla", "tyravex.palworld.vanilla", "tyravex.plainsofpain.vanilla", "tyravex.powernukkitx.vanilla", "tyravex.projectzomboid.vanilla", "tyravex.puck.vanilla", "tyravex.quakelive.vanilla", "tyravex.renown.vanilla", "tyravex.rimworld.together", "tyravex.risingworld.unity.vanilla", "tyravex.rust.vanilla", "tyravex.satisfactory.vanilla", "tyravex.sauerbraten.vanilla", "tyravex.sevendaystodie.vanilla", "tyravex.soldat.server", "tyravex.srb2.server", "tyravex.supertuxkart.server", "tyravex.svencoop.server", "tyravex.teeworlds.server", "tyravex.valheim.vanilla"]
    );
});

test('returns an empty list when nothing matches', async () => {
    const catalog = await loadCatalog();

    assert.deepEqual(
        filterEggs(catalog, {
            category: 'nonexistent'
        }),
        []
    );
});

test('does not expose full Egg manifests', async () => {
    const catalog = await loadCatalog();

    for (const egg of catalog) {
        assert.equal('startup' in egg, false);
        assert.equal('install' in egg, false);
        assert.equal('variables' in egg, false);
        assert.equal('lifecycle' in egg, false);
    }
});
