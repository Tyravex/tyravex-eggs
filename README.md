# Tyravex Eggs

Official, versioned service definitions for Tyravex Panel. Eggs describe **configuration**, not privileged executable plugins.

> **Status:** Versioned manifests require a compatible Panel and Go Agent runtime contract. Publishing an Egg does not deploy or start a service.

## Quick start

Requires Node.js 20+ (Node.js 22 recommended).

```bash
npm run validate
```

## Layout

- [`registry.json`](registry.json) Ă˘â‚¬â€ť catalog index
- [`profiles/`](profiles/) - application authoring metadata
- [`applications.json`](applications.json) - application discovery index
- [`eggs/`](eggs/) Ă˘â‚¬â€ť one service definition per directory
- [`schemas/v1/`](schemas/v1/) Ă˘â‚¬â€ť versioned JSON Schema contracts
- [`scripts/`](scripts/) Ă˘â‚¬â€ť repository tooling
- [`docs/`](docs/README.md) Ă˘â‚¬â€ť architecture, format, security, contributing

## Service guides

- [Hytale](eggs-v2/games/hytale-vanilla/README.md): owner device-code authorization, pinned Java runtime and UDP networking.
- [7 Days to Die](eggs-v2/games/7-days-to-die-vanilla/README.md): anonymous SteamCMD, managed configuration and private console control.

- [Minecraft engine recipes](docs/minecraft-engines-v2.md): Vanilla, Paper, Spigot, Purpur, Fabric, Forge and NeoForge; select game and loader/build versions in the panel.

- [Application catalog and profiles](docs/eggs/profiles.md)
- [Application index](applications.json): 17 projects with explicit availability and requirements.

## Native Linux Steam recipes

Each recipe requires the matching capability from an updated Tyravex agent.
Installation declarations do not execute remote installer scripts.

- [America's Army: Proving Grounds](eggs-v2/games/americas-army-proving-grounds/README.md)
- [Avorion](eggs-v2/games/avorion/README.md)
- [Barotrauma](eggs-v2/games/barotrauma/README.md)
- [Colony Survival](eggs-v2/games/colony-survival/README.md)
- [Counter-Strike 1.6](eggs-v2/games/counter-strike-1-6-vanilla/README.md)
- [Palworld](eggs-v2/games/palworld/README.md)

- [Counter-Strike: Source](eggs-v2/games/counter-strike-source/README.md)


- [Arma Reforger](eggs-v2/games/arma-reforger/README.md)

- [Fistful of Frags](eggs-v2/games/fistful-of-frags/README.md)

- [Citadel: Forged with Fire](eggs-v2/games/citadel-forged-with-fire/README.md)



### Candidates excluded from installation

- [DDNet](drafts/games/ddnet/README.md): anonymous Steam route rejected; native archive route needs acceptance.

- [Astro Colony](drafts/games/astro-colony/README.md): game networking and join-path acceptance pending.

- [BATTALION: Legacy](drafts/games/battalion-legacy/README.md): native startup blocked by the bundled crash reporter.

- [Banana Shooter](drafts/games/banana-shooter/README.md): anonymous Steam entitlement rejected.
- [Craftopia](drafts/games/craftopia/README.md): native installation and socket observed; world persistence needs client acceptance.
- [Core Keeper](drafts/games/core-keeper/README.md): startup and session observed; normal shutdown does not complete.

Draft banners and definitions are retained for review; they do not advertise agent
capabilities or appear as working catalog installations.

## Related projects

- [Tyravex Panel](https://github.com/Tyravex/panel)
- [Tyravex Agent](https://github.com/Tyravex/agent)
- [Tyravex Plugins](https://github.com/Tyravex/tyravex-plugins)

## License

GPL-3.0; see [LICENSE](LICENSE).

- [Minecraft proxies](docs/minecraft-proxies.md): separate Velocity and BungeeCord services, official pinned downloads and backend configuration.

## Native archive recipes

- [AssaultCube](eggs-v2/games/assaultcube/README.md): verified official Linux archive, managed UDP pair and private owner key.

- [DDraceNetwork / DDNet](eggs-v2/games/ddnet/README.md): official checked Linux archive, persistent ranks, protected RCON and two supplied artwork choices.

- [Factorio Headless](eggs-v2/games/factorio/README.md): official checked Linux archive, preserved worlds and protected optional public-listing credentials.

- [Half-Life 2: Deathmatch](eggs-v2/games/half-life-2-deathmatch/README.md): official native Linux dedicated server with managed UDP and private console shutdown.

- [KissMP Server](eggs-v2/games/kissmp/README.md): reviewed native ZIP for BeamNG.drive, managed UDP and preserved owner JSON settings.

- [Cuberite](eggs-v2/games/cuberite/README.md): fixed native C++ build, preserved repeated world/plugin configuration and verified status/save/restart.

## Panel compatibility

See [minimum panel versions](docs/minimum-panel-versions.md) for the per-Egg release requirements and import behavior.

- [BeamMP Server](eggs-v2/games/beammp/README.md): official native Linux server, allocated TCP/UDP and protected owner Keymaster settings.

- [CS2D native Linux server](eggs-v2/games/cs2d/README.md)

- [GTA Connected native Linux server](eggs-v2/games/gtac/README.md)

- [Mindustry headless Java server](eggs-v2/games/mindustry/README.md)

- [Limbo standalone Minecraft lobby (ALPHA)](eggs-v2/games/limbo/README.md)

- [Among Us - Impostor](eggs-v2/games/impostor/README.md)

- [ARK: Survival Evolved draft](drafts/games/ark-survival-evolved/README.md): not installable; normal shutdown acceptance pending.

- [NanoLimbo](eggs-v2/games/nanolimbo/README.md): official small Java lobby, allocated TCP and verified clean lifecycle.

- [open.mp for GTA San Andreas](eggs-v2/games/openmp/README.md): small native Linux server, allocated UDP and preserved Pawn configuration.

- [Luanti with Minetest Game](eggs-v2/games/luanti/README.md): small headless Linux engine, pinned game and persistent worlds.

- [Minecraft Java - Quilt](eggs-v2/games/minecraft-java-quilt/README.md): official pinned installer, stable loader selection and persistent service data.

Minecraft Java - Folia is available with a separate reviewed engine contract; see [its requirements and limits](eggs-v2/games/minecraft-java-folia/README.md).

- [Rust](eggs-v2/games/rust/README.md): one official Linux server Egg with Standard and explicit opt-in Auto Wipe profiles, private console and verified safety backups.

- [Cube 2: Sauerbraten](eggs-v2/games/sauerbraten/README.md): reviewed native Linux server, allocated UDP pair and private administration configuration.

- [Necesse](eggs-v2/games/necesse/README.md): native Linux server, bundled Java, saved ZIP worlds and three original banner choices.

- [No More Room in Hell](eggs-v2/games/no-more-room-in-hell/README.md): one native Linux server for objective/survival stock maps, managed UDP and application terminal.

- [Quake Live](eggs-v2/games/quake-live/README.md): one native Linux server for FFA, Duel, Clan Arena and TDM; authoritative UDP and application terminal.

- [Garry's Mod](eggs-v2/games/garrys-mod/README.md): native stable Linux Sandbox, reviewed maps, managed UDP and application terminal.

- [Left 4 Dead 2](eggs-v2/games/left-4-dead-2/README.md): native Linux Co-op, Realism and Versus in one Egg, managed UDP and application terminal.

Native Left 4 Dead Co-op requires panelrc34 /agentrc23. See [the recipe guide](eggs-v2/games/left-4-dead/README.md).

Native Project Zomboid requires panelrc35 /agentrc24. See [the recipe guide](eggs-v2/games/project-zomboid/README.md).

- [RimWorld Together](eggs-v2/games/rimworld-together/README.md): pinned native server, private bootstrap credentials, authoritative TCP and application console. Requires panelrc36 /agentrc25.

- [Multi Theft Auto](eggs-v2/games/multi-theft-auto/README.md): native MTA:SA play/Freeroam, three pinned vendor packages, allocated game/HTTP/ASE ports and private console. Requires panel RC.37 and agent RC.26.

- **Clone Hero Standalone Server**: native Linux server-only profile, one authoritative UDP lobby, private owner settings and verified signal lifecycle. No client or music/chart content. See [guide](eggs-v2/games/clone-hero/README.md).

- **Puck**: native stock server with shared authoritative TCP/UDP, preserved owner rules and verified SIGINT lifecycle. See [guide](eggs-v2/games/puck/README.md).

- **PowerNukkitX (Bedrock)**: pinned Java21 server, reviewed NetherNet allocation, private owner YAML/worlds and explicit software-license acceptance. See [guide](eggs-v2/games/powernukkitx/README.md).

Insurgency: Sandstorm **1.0.0** adds the native Linux stock Farmhouse Checkpoint profile; panel RC.41 and agent RC.30 are required.

Operation: Harsh Doorstop **1.0.0** adds the native Steam stock AAS Test Map profile; panel RC.42 and agent RC.31 are required.

OpenRA **1.0.0** adds one pinned headless playtest Egg with Red Alert, Tiberian Dawn and Dune 2000 variants; see its guide before choosing matching clients.

OpenRCT2 **1.0.0** adds a reviewed native headless park server with saved-park reload and verified save-before-quit.

ClassiCube / MCGalaxy **1.0.0** adds a reviewed .NET10 SQLite server with authenticated identities, native console and saved maps.

Just Cause 3 Multiplayer **1.0.0** adds a native Linux server with managed UDP/HTTP ports, private configuration and supervised native console.

Los Angeles Crimes Online **1.0.0** adds one native Linux server Egg with eight stock maps, private configuration, assigned UDP and two unchanged banner choices.

Nuclear Option **1.0.0** adds a native Linux dedicated-server Egg with private configuration, preserved mission rotation, adjacent assigned UDP ports and one original banner.

Longvinter **1.0.0** adds a native Linux dedicated-server Egg with private INI restoration, preserved owner saves, assigned UDP and PvP/PvE/co-op settings.

Mordhau **1.0.0** adds a native Linux dedicated-server Egg with three stock startup maps, private credentials, preserved owner rotations and assigned game/beacon UDP ports.

Renown **1.0.0** adds a native Linux Survival Egg with private vendor integration, retained GVAS saves and assigned game/beacon UDP ports.

HumanitZ **1.0.0** adds a native Linux PvE/PvP Egg with private configuration, retained GVAS saves and assigned game/query UDP ports.

Plains of Pain **1.0.0** adds a native Linux Egg with retained world selection, bounded private JSON and assigned game/query UDP ports.

Rising World Unity **1.0.0** adds a native Linux PvE/PvP Egg with retained SQLite worlds, private properties and allocated UDP/TCP/HTTP ports.

Holdfast: Nations At War **1.0.0** adds one native Linux Egg with Nations At War / Frontlines profiles, two assigned UDP ports and private retained rotations.

Satisfactory **1.0.0** adds a native Linux dedicated server with private initial ownership, verified local TLS, persistent world saves and assigned UDP/TCP ports.

Minecraft Java - CanvasMC uses a separately reviewed Java-25 engine contract; see [requirements and limits](eggs-v2/games/minecraft-java-canvas/README.md).

Minecraft Java - Arclight offers the tested NeoForge/Fabric variants as profiles in one Egg; see [requirements and compatibility](eggs-v2/games/minecraft-java-arclight/README.md).

Eco **1.0.0** adds the native Linux dedicated server with owner SLG token authentication, explicit private offline mode and assigned gameplay/HTTP ports.

Neverwinter Nights: Enhanced Edition **1.0.0** adds an official Linux dedicated environment, owner modules and acknowledged persistent checkpoints.

Rust Egg **1.1.0** adds the **Staging** profile and its supplied banner, requiring panel **1.0.0-rc.62** / agent **0.5.0-rc.51**. Standard and Auto Wipe remain public; existing Egg 1.0.0 keeps its earlier RC.27/RC.16 minimum. Profile selection never changes or wipes an installed world.

Clusterio Standalone **1.0.0** requires panel **1.0.0-rc.63** / agent **0.5.0-rc.52**. It owns one native controller, local host and pinned Factorio instance with scoped HTTPS access and persistent saves.

DarkMultiPlayer **1.0.0** requires panel **1.0.0-rc.64** / agent **0.5.0-rc.53**. One pinned native Linux .NET 10 source runtime supports Sandbox/Science/Career, immutable allocations, native console and persistent project/Universe data.

AssettoServer **1.0.0** requires panel **1.0.0-rc.65** / agent **0.5.0-rc.54**. One pinned native Linux source runtime supports Freeroam/AI, managed TCP/UDP/HTTP, preserved Steam verification and legal owner-provided content.

CS 1.6 Egg **1.1.0** adds a fresh-installation **ReHLDS + ReGameDLL** profile without duplicating Vanilla. It requires panel **1.0.0-rc.66** / agent **0.5.0-rc.55**; original 1.0.0 Vanilla remains historically available from panel RC.14.

Nazi Zombies: Portable **1.0.0** requires panel **1.0.0-rc.67** / agent **0.5.0-rc.56**. Its reviewed native Vril runtime pins corrected cJSON, bounded console I/O and an NDU starter map; no audio or client download pack is fetched.

Soldat **1.0.0** requires panel **1.0.0-rc.68** / agent **0.5.0-rc.57**. Seven modes share one reviewed native Linux Steam server with managed UDP/TCP allocation and output-only console.

SpongeVanilla **1.0.0** requires panel **1.0.0-rc.70** / agent **0.5.0-rc.60**. Its accepted Java-25 API-22 release candidate has managed TCP, persistent worlds and a fixed plain console; see [requirements and limits](eggs-v2/games/minecraft-java-spongevanilla/README.md).
SpongeForge **1.0.0** requires panel **1.0.0-rc.71** / agent **0.5.0-rc.61**. Its accepted Java-25 API-22 release candidate has managed TCP, persistent worlds and a fixed plain console; see [requirements and limits](eggs-v2/games/minecraft-java-spongeforge/README.md).

Sven Co-op **1.0.0** requires panel **1.0.0-rc.72** / agent **0.5.0-rc.62**. Its pinned native Linux server uses managed UDP, Steam/VAC authentication, private terminal commands and retained owner configuration; see [requirements and limits](eggs-v2/games/svencoop/README.md).

SuperTuxKart **1.0.0** requires panel **1.0.0-rc.74** / agent **0.5.0-rc.63**. One pinned native headless engine provides race modes, paired UDP and private console; see [requirements, source/data provenance and acceptance limits](eggs-v2/games/supertuxkart/README.md).

Teeworlds **1.0.0** requires panel **1.0.0-rc.75** / agent **0.5.0-rc.64**. One native engine offers stock modes, two verified maps, managed UDP and private console; read [requirements and upstream security limits](eggs-v2/games/teeworlds/README.md).
