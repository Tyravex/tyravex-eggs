# Rising World — Unity

Minimum Tyravex Panel: **1.0.0-rc.54**
Minimum agent: **0.5.0-rc.43**

Original native Linux amd64 integration for Steam dedicated App **339010**,
public Unity server **0.9.4.5**. The Java legacy branch is a different runtime
and is not offered as an untested profile of this Egg. No Wine, Proton or vendor
launcher script is executed. Vendor notices and the supplied banner are retained.

## Resources and network

Default **4 GiB RAM / 4 GiB disk**, with additional world and backup headroom.
The installed server-only payload contains473files /2,697,334,100bytes and no
separate audio files. RisingWorldServer.x64 is ELF64 with SHA-256
f08a43608b0307776dbc82c8d15340fb088c959d87e6053e3b2af71161fd4e93.
Its bundled optional plugin JDK is Temurin25; no obsolete Java runtime is added.
Empty-server observations do not establish player capacity.

The primary allocation supplies game UDP and TCP. HTTP server queries always
use **primary minus one, TCP**. Primary ports must be1025 through65535; the
complete group must fit enabled pools without conflicts or exclusions. The
same numeric game port across UDP/TCP is deliberate. The lower query socket
must not collide with another service's game TCP port.

Native tests positively verified gameplay UDP and HTTP JSON with the configured
name, game port, version, world, player limit, locked status and PvE/PvP setting.
An empty world does not open its game TCP listener; this remains a peer-driven
deployment check, not a claimed authenticated player join. No RCON port is
published. Steam authentication and vendor security stay enabled.

## Private configuration and retained worlds

One Egg offers **PvE/PvP** through SERVER_MODE. SERVER_NAME uses up to64 ASCII
letters, digits, spaces or ._()-, beginning alphanumerically. MAX_PLAYERS accepts
1–16 as a configuration bound, not a capacity guarantee. Optional JOIN_PASSWORD
accepts12–64 ASCII letters, digits or ._~+/-. It remains in private mode-0600
server.properties, absent from native argv and reviewed logs.

Blank WORLD_NAME keeps a valid existing name, or uses Tyravex on first launch.
Names allow up to32 ASCII letters, digits, spaces, underscores or hyphens,
beginning alphanumerically. Blank WORLD_SEED keeps the existing value, otherwise
the native first start chooses a random seed. An explicit seed accepts
0 through2147483647 and affects a newly created world; it does not regenerate
an existing world. Existing worlds are never silently removed or renamed.

Tyravex reapplies allocated ports, enables world saving and conversion backups,
caps the native main loop at30FPS, disables RCON and native automatic restarts,
and keeps the server unlisted. HTTP plugin details and wildcard CORS are disabled.
Plugins start disabled on a new install; existing owner plugin settings remain,
but custom plugins are outside this acceptance. Pause-when-empty defaults on.

The bounded atomic parser preserves unrelated owner settings and comments
before launch. It rejects duplicate keys, control characters, unsupported escape
sequences, unsafe world paths, links, special files and oversized properties.
The native server subsequently normalizes comments/formatting itself. Recognized
owner settings, including description and world rules, and SQLite worlds are
retained across restarts. Stop the service before editing its files.

## Lifecycle and backups

Stop uses **SIGTERM**, waits up to60seconds and requires exit0 without OOM.
Native STEAM SERVER SHUTDOWN is checked. Console is **output only**: command
input was not positively confirmed and is not advertised as working.
Two final native PvE/PvP cycles verified HTTP status, private configuration,
owner files and the integrity of15SQLite databases after normal shutdown.
Actual-agent acceptance additionally checks two complete managed cycles and
reapplies deliberately altered configuration ports on the next start.

Back up the complete stopped service, particularly server.properties and Worlds.
Do not copy a running SQLite database as an allegedly consistent backup without
the WAL and a proper checkpoint/snapshot procedure. Authenticated clients,
public routing, pending player-state flush, game TCP with clients, custom plugins,
larger worlds and load capacity remain deployment checks.

Reference: [publisher dedicated-server documentation](https://forum.rising-world.net/thread/11490-dedicated-server-setup-new-version/).
