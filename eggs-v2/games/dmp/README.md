# Kerbal Space Program - DarkMultiPlayer

Minimum Tyravex Panel: **1.0.0-rc.64**

Minimum Tyravex Agent: **0.5.0-rc.53**

One original Tyravex Egg runs a native Linux amd64 dedicated DMP server.
Sandbox, Science and Career are GAME_MODE options of this Egg, not duplicate
installers. Warp modes and difficulty use the native configuration enums.
This is a reviewed source build from upstream commit
`dfb2befda106207c985b0033f98215c1a1d1b205` (protocol 54), not a claim that
the old official ZIP already targets .NET 10. A matching owner-installed
KSP/DMP client is required. No game client, KSP assemblies, assets or audio
is fetched. This adapter does not use a Pterodactyl implementation.

## Runtime and integrity

The compiled runtime pins four official source archives by exact commit,
SHA-256 and length. It compiles only Server, Common and the three referenced
framework-only libraries on the pinned .NET 10 SDK/runtime. The package feed
is an empty local directory: no NuGet dependency, remote updater, mod catalog
or project-supplied executable is restored. Original archives, corresponding
patched sources, exact patches and upstream MIT notices are retained in the
image. Third-party notices are not removed.

The compatibility patch replaces unsupported Thread.Abort with a bounded
cooperative join. Message/compression buffers are bounded to 8 MiB; native
array lengths are checked before allocation and capped at 65536 elements.
Split-message allocations and connection admission are also bounded. These
changes do not replace or weaken the native player authentication protocol.
Very large vessels/mod scenarios may require a separately reviewed limit.
These bounds and a container quota are not a player-load certification.

## Ports, configuration and game administration

Default resources: 1 GiB RAM / 1 GiB disk, plus universe, screenshot and backup
headroom. The allocation owns one number for game TCP and mesh UDP (6702 by
default). Native HTTP status is disabled; no unallocated HTTP listener,
server-side plugin download, automatic modpack updater or host shell is exposed.
Server executable files and its empty Plugins directory are root-owned.

Config/Settings.txt contains optional owner input. Startup preserves those
options while reapplying the assigned port, bind address, HTTP policy and
the selected name/player/game/warp/difficulty settings. Native reads use only
the private `/app/.native-dmp/Settings.txt` snapshot, including native restart;
concurrent edits of a public port cannot change that runtime allocation.
The private snapshot is derived and can be regenerated from project input.

GameplaySettings.txt, mod-control.txt, admin/ban lists, whitelisted-players.txt
and Universe remain ordinary project data. The old native whitelist path was
redirected from the immutable program directory into Config. Enable
WHITELIST_ENABLED and use `/whitelist add NAME` for private membership.
`/admin add NAME` requires an existing player profile. Native game commands
are available only through the service console permissions; they are not shell
commands. The native whitelist is not a Tyravex RBAC role.

## Universe, shutdown and backups

Installation creates only a new empty original universe/time file in a new
project. Existing project data is never overwritten by installation. Later
starts require a regular, bounded, nonlinked Universe/subspace.txt with valid
finite values. Missing/corrupt state stops for explicit recovery instead of
letting the native fallback reset universe time. A normal Stop sends
`/shutdown`, waits for the native goodbye and checks process exit 0 without
Docker OOM. Kill or host failure may lose recent changes.

Ordinary project backups cover universe, public input and moderation data.
Create backups while stopped; live-volume consistency is not certified.
Restore the complete project and its valid subspace file, not just individual
vessels. A full volume backup may include the private derived snapshot, but
that snapshot is not the sole copy of mutable gameplay or moderation data.

The first tests use original silent fixtures and an offline synthetic profile,
not an actual KSP player. They cover native startup, greeting frame, console,
whitelist/admin persistence, assigned TCP/UDP, normal stops and retained world
time. Real game-client joins, public routing, mods, external server-list
plugins and sustained player load require deployment-specific validation.

Sources:

- https://github.com/godarklight/DarkMultiPlayer
- https://github.com/godarklight/DarkMultiPlayer/tree/dfb2befda106207c985b0033f98215c1a1d1b205
- https://spacedock.info/mod/11/DarkMultiPlayer%20Server

Final acceptance: six real-manager start/stop cycles cover Sandbox, Science and Career, preserving native universe-time markers, whitelist/admin data, assigned TCP/UDP and private allocation settings. Each normal shutdown reaches native goodbye and exit 0 without Docker OOM. Sixteen Linux file/configuration boundary tests, 55 C# parser checks, 4108 backend tests, 1619 frontend tests, 39 public-type tests and 375 isolated PostgreSQL/Redis tests passed. Actual KSP client joins, public routing, mods and sustained player load are not certified. No live Docker panel upgrade or existing agent/service restart was performed.
