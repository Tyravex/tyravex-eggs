# Minimum panel versions

Every published catalog entry declares `minPanelVersion`. The requirement belongs to the Eggs repository, not a hardcoded panel identity map.

It records the first released panel containing the supported installer, not the date an Egg JSON file was created or the current game version. Updating an Egg does not automatically raise this minimum. Raise it when a new definition actually requires newer host behavior.

## Audited release history

| Minimum panel | Eggs | First installer support |
| --- | --- | --- |
| 1.0.0-rc.1 | Discord Bot - Node.js, Discord Bot - Python, Telegram Bot - Python, Telegram Bot - Node.js, Universal Node.js, Universal Python, Minecraft Java - Vanilla, Valheim - Vanilla | `4684540`; release tag `v1.0.0-rc.1` |
| 1.0.0-rc.8 | Minecraft Java - Paper, Minecraft Java - Spigot, Minecraft Java - Purpur, Minecraft Java - Fabric, Minecraft Java - Forge, Minecraft Java - NeoForge | `cfaed71`; release tag `v1.0.0-rc.8` |
| 1.0.0-rc.9 | Minecraft Proxy - Velocity, Minecraft Proxy - BungeeCord | `70e9ddc`; release tag `v1.0.0-rc.9` |
| 1.0.0-rc.12 | 7 Days to Die - Vanilla, Hytale - Vanilla | `c74da20`; release tag `v1.0.0-rc.12` |
| 1.0.0-rc.14 | America's Army: Proving Grounds, Colony Survival, Avorion, Barotrauma, Palworld, Counter-Strike 1.6 - Vanilla, Counter-Strike: Source, Arma Reforger, Fistful of Frags, Citadel: Forged with Fire, Don't Starve Together, Archean, AssaultCube, DDraceNetwork (DDNet), Factorio Headless, Half-Life 2: Deathmatch | `b0d902f`; release tag `v1.0.0-rc.14` |
| 1.0.0-rc.15 | KissMP Server, Cuberite | `582c101 / f2200d1`; release tag `v1.0.0-rc.15` |

## Compatibility behavior

- Values use canonical `MAJOR.MINOR.PATCH`, optionally `-beta.N` or `-rc.N`; no `v` prefix. RC sequence numbers are compared numerically.
- The new panel catalog shows the minimum and refuses imports/synchronization below it. A source checkout without a release version is explicitly identified as development; compiled installer and agent capability checks still apply.
- Older panels may ignore this additive catalog field. Their installer capability checks remain essential; this field cannot retroactively add a guard to an old release.
- Minimums stay outside immutable Egg manifests. Existing imported versions retain their hashes and do not become conflicting definitions just because catalog metadata was added.
- Unpublished recipes under `drafts/` have no claimed released minimum and remain unavailable. Application profiles reuse their parent Egg requirement and still have their own runtime/application constraints.
- Agent capabilities, Linux support, allocated ports, license/authentication requirements and actual installation readiness are separate checks. This field is not a guarantee of game-client compatibility.

For new Eggs, confirm the first panel release containing their installer before publishing. The registry schemas accept legacy missing fields for format compatibility; the published-catalog coverage test requires a minimum on every official entry.

## BeamMP extension

BeamMP requires panel `1.0.0-rc.16`, the first release with its reviewed ELF provisioning recipe. Its acceptance and agent capability are independent of public server-list authentication.

## CS2D extension

CS2D requires panel `1.0.0-rc.17`, the first release with independently verified base assets and dedicated-server provisioning. Agent capability and real application acceptance remain separate checks.

## GTA Connected extension

GTA Connected requires panel `1.0.0-rc.18`, the first release containing its reviewed archive, game selection and TCP/UDP contract. Agent capabilities and actual game-client acceptance are separate requirements.

## Mindustry extension

Mindustry requires panel `1.0.0-rc.19`, the first release containing its reviewed Java/JAR, save-before-exit and TCP/UDP contract. The agent capability is checked independently.

## Limbo extension

Limbo requires panel `1.0.0-rc.20`, the first release containing its reviewed Java/main-class, properties and TCP lobby contract. Its provider ALPHA status and the matching agent capability are independent of the Egg definition version.

## Impostor extension

Impostor requires panel `1.0.0-rc.21`, the first release containing its reviewed ASP.NET Core 10 provisioning, paired TCP/UDP and administrator-owned advertised IPv4 contract. Modern client HTTPS requirements remain separate from Egg definition and provider versions.

## NanoLimbo extension

NanoLimbo requires panel `1.0.0-rc.22`, the first release with its reviewed Java/main-class, block-style YAML and allocated TCP contract. Agent `0.5.0-rc.11` supplies the matching capability. Egg version 1.0.0 and upstream NanoLimbo 1.14.0 are independent.

## open.mp extension

The open.mp recipe first requires panel `1.0.0-rc.23` and agent `0.5.0-rc.12`. Egg 1.0.0 and upstream open.mp 1.6.7.3218 have independent versions. Earlier hosts cannot safely install this compiled contract.

## Luanti / Minetest Game extension

First support requires panel `1.0.0-rc.24` and agent `0.5.0-rc.13`. Egg 1.0.0 is separate from the headless engine 5.18.0 and pinned game-source revision. Earlier hosts cannot execute this compiled contract.

## Quilt extension

Quilt Egg 1.0.0 first requires panel `1.0.0-rc.25` and agent `0.5.0-rc.14` advertising `service.minecraft.quilt.v1`. Minecraft, Loader and installer versions remain separate. Earlier hosts cannot execute this compiled contract.

- `tyravex.minecraft.java.folia`: **1.0.0-rc.26** (agent **0.5.0-rc.15**, `service.minecraft.folia.v1`).

## Rust profiles

Rust Egg 1.0.0 first requires panel `1.0.0-rc.27` and agent `0.5.0-rc.16` advertising `service.steamcmd.rust.v1`. Standard and Auto Wipe are profiles of one Egg. Selection never enables destructive automation. Every wipe requires a stopped service, fresh verified project backup and explicit schedule consent.

## Cube 2: Sauerbraten

First support requires panel `1.0.0-rc.28` and agent `0.5.0-rc.17` advertising `service.native-archive.sauerbraten.v1`. Egg 1.0.0 is distinct from the pinned upstream Collect Edition package. The archived 0.1.0 draft is not executable support.

## Necesse

First support requires panel `1.0.0-rc.29`, agent `0.5.0-rc.18` and `service.steamcmd.necesse.v1`. Egg 1.0.0 is separate from the Steam game version.

## No More Room in Hell

First support requires panel `1.0.0-rc.30`, agent `0.5.0-rc.19` and `service.steamcmd.no-more-room-in-hell.v1`. One Egg covers objective/survival startup maps.

## Quake Live

First support requires panel `1.0.0-rc.31`, agent `0.5.0-rc.20` and `service.steamcmd.quake-live.v1`. One Egg covers four reviewed game-mode choices.

## Garrys Mod

First support requires panel `1.0.0-rc.32`, agent `0.5.0-rc.21` and `service.steamcmd.garrys-mod.v1`. Public Steam identity remains owner-controlled.

## Left 4 Dead 2

First support requires panel `1.0.0-rc.33`, agent `0.5.0-rc.22` and `service.steamcmd.left-4-dead-2.v1`. The official Steam platform download sequence always ends with native Linux validation.
| `tyravex.left4dead.vanilla` | `1.0.0` | `1.0.0-rc.34` | Native Linux Left 4 Dead Co-op; agent0.5.0-rc.23 |
| `tyravex.projectzomboid.vanilla` | `1.0.0` | `1.0.0-rc.35` | Native Project Zomboid; bundled Java, two UDP ports; agent0.5.0-rc.24 |

## RimWorld Together

First support requires panel `1.0.0-rc.36`, agent `0.5.0-rc.25` and `service.native-archive.rimworld-together.v1`. The private Together profile requires an owner join password before startup.

## Multi Theft Auto

First support requires panel `1.0.0-rc.37`, agent `0.5.0-rc.26` and `service.native-archive.multi-theft-auto.v1`. All three reviewed vendor packages and private-output supervisor are required together.

- `tyravex.clonehero.vanilla` **1.0.0** requires panel **1.0.0-rc.38** and agent **0.5.0-rc.27** for the native standalone server adapter.

- `tyravex.puck.vanilla` **1.0.0** requires panel **1.0.0-rc.39** and agent **0.5.0-rc.28** for the native stock-server adapter.

- `tyravex.powernukkitx.vanilla` **1.0.0** requires panel **1.0.0-rc.40** and agent **0.5.0-rc.29** for the native Bedrock/NetherNet adapter.

- `tyravex.insurgency.sandstorm` **1.0.0** requires panel **1.0.0-rc.41** and agent **0.5.0-rc.30** for the native dedicated-server adapter.

- `tyravex.operationharshdoorstop.vanilla` **1.0.0** requires panel **1.0.0-rc.42** and agent **0.5.0-rc.31**.

- `tyravex.openra.vanilla` **1.0.0** requires panel **1.0.0-rc.43** and agent **0.5.0-rc.32**.

- `tyravex.openrct2.vanilla` **1.0.0** requires panel **1.0.0-rc.44** and agent **0.5.0-rc.33**.

- `tyravex.classicube.mcgalaxy` **1.0.0** requires panel **1.0.0-rc.45** and agent **0.5.0-rc.34**.

- `tyravex.justcause3.multiplayer` **1.0.0** requires panel **1.0.0-rc.46** and agent **0.5.0-rc.35**.

- `tyravex.lac.online` **1.0.0** requires panel **1.0.0-rc.47** and agent **0.5.0-rc.36**.

- `tyravex.nuclearoption.vanilla` **1.0.0** requires panel **1.0.0-rc.48** and agent **0.5.0-rc.37**.

- `tyravex.longvinter.vanilla` **1.0.0** requires panel **1.0.0-rc.49** and agent **0.5.0-rc.38**.

- `tyravex.mordhau.vanilla` **1.0.0** requires panel **1.0.0-rc.50** and agent **0.5.0-rc.39**.

- `tyravex.renown.vanilla` **1.0.0** requires panel **1.0.0-rc.51** and agent **0.5.0-rc.40**.

- `tyravex.humanitz.vanilla` **1.0.0** requires panel **1.0.0-rc.52** and agent **0.5.0-rc.41**.

- `tyravex.plainsofpain.vanilla` **1.0.0** requires panel **1.0.0-rc.53** and agent **0.5.0-rc.42**.

- `tyravex.risingworld.unity.vanilla` **1.0.0** requires panel **1.0.0-rc.55** and agent **0.5.0-rc.44**.

- `tyravex.holdfast.vanilla` **1.0.0** requires panel **1.0.0-rc.56** and agent **0.5.0-rc.45**.

- `tyravex.satisfactory.vanilla` **1.0.0** requires panel **1.0.0-rc.57** and agent **0.5.0-rc.46**.

- `tyravex.minecraft.java.canvas`: **1.0.0-rc.58** (agent **0.5.0-rc.47**, `service.minecraft.canvas.v1`).

- `tyravex.minecraft.java.arclight`: **1.0.0-rc.59** (agent **0.5.0-rc.48**, `service.minecraft.arclight.v1`).

- `tyravex.eco.vanilla` **1.0.0** requires panel **1.0.0-rc.60** and agent **0.5.0-rc.49**.

- `tyravex.neverwinter.nights.enhanced` **1.0.0** requires panel **1.0.0-rc.61** and agent **0.5.0-rc.50**.

Rust Egg **1.1.0** adds the **Staging** profile and its supplied banner, requiring panel **1.0.0-rc.62** / agent **0.5.0-rc.51**. Standard and Auto Wipe remain public; existing Egg 1.0.0 keeps its earlier RC.27/RC.16 minimum. Profile selection never changes or wipes an installed world.

Clusterio Standalone **1.0.0** requires panel **1.0.0-rc.63** / agent **0.5.0-rc.52**. It owns one native controller, local host and pinned Factorio instance with scoped HTTPS access and persistent saves.

DarkMultiPlayer **1.0.0** requires panel **1.0.0-rc.64** / agent **0.5.0-rc.53**. One pinned native Linux .NET 10 source runtime supports Sandbox/Science/Career, immutable allocations, native console and persistent project/Universe data.

AssettoServer **1.0.0** requires panel **1.0.0-rc.65** / agent **0.5.0-rc.54**. One pinned native Linux source runtime supports Freeroam/AI, managed TCP/UDP/HTTP, preserved Steam verification and legal owner-provided content.

CS 1.6 Egg **1.1.0** adds a fresh-installation **ReHLDS + ReGameDLL** profile without duplicating Vanilla. It requires panel **1.0.0-rc.66** / agent **0.5.0-rc.55**; original 1.0.0 Vanilla remains historically available from panel RC.14.

Nazi Zombies: Portable **1.0.0** requires panel **1.0.0-rc.67** / agent **0.5.0-rc.56**. Its reviewed native Vril runtime pins corrected cJSON, bounded console I/O and an NDU starter map; no audio or client download pack is fetched.

Soldat **1.0.0** requires panel **1.0.0-rc.68** / agent **0.5.0-rc.57**. Seven modes share one reviewed native Linux Steam server with managed UDP/TCP allocation and output-only console.
