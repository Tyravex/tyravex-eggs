# RimWorld Together

Minimum Tyravex Panel: **1.0.0-rc.36**, agent **0.5.0-rc.25**, capability
`service.native-archive.rimworld-together.v1`. Native Linux amd64 containers,
including Linux containers on Windows Docker Desktop. No Wine or Proton.

## Reviewed artifact

Original Tyravex adapter for the official **26.12.24.1** release. Download
`Server-linux-x64.zip` from the upstream GitHub release: **31,693,771 bytes**,
SHA-256 `c5d512fa983553dfc0e998302e978d67e47d99e11541c2d673cea0a80141c820`.
It contains the self-contained Linux ELF64 `RTServer`; no separately fetched
.NET runtime, downloaded installer script or game client is executed.
The digest identifies reviewed bytes, not a vendor signature. Do not remove
vendor notices. No upstream executable, DLC, Workshop pack or third-party
Egg implementation is redistributed by this catalog.

Reserve **512 MiB RAM /1024 MiB disk** plus world, player and backup headroom.
The minimum proves a clean empty server; it is not a production player-load
recommendation. Keep the matching Together client mod and compatible base
game version. Do not substitute RimWorld Open World or another multiplayer
mod: their server/client protocols are different.

## Private first start

Set an owner-selected encrypted **JOIN_PASSWORD** (12–128 UTF-8 bytes) before
installation. No default credential ships. The launcher writes the pinned
vendor password-file format before the listener starts; the actual vendor
setpassword command was used with disposable test data to verify the format.
The secret is not interpolated into process arguments or typed into a TTY,
which would echo it. Changing this panel value reapplies the join password
on the next start. Native console password changes may therefore be replaced.
This join password is separate from individual in-game player credentials.
Do not share it before the owner has joined and initialized the planet.

The sole identity-mapped **TCP** gameplay port defaults to25555. The panel's
assigned port is authoritative even after owner file edits. UPnP, public
server browser announcements, server telemetry and global market sharing
are disabled in this reviewed private profile. Local market functionality
and ordinary owner JSON options remain. These settings do not promise that
the application makes no other upstream connections.

The self-contained runtime extracts into a private executable directory on
the service volume; the container's existing protected /tmp policy remains.
Bounded, atomic, non-following JSON writes reject duplicate keys, malformed
data and special files. Configuration and password files use0600 permissions.

## Persistence and console

Native commands include **getversion**, **list**, **backup**, and **quit**.
Normal Stop sends quit and waits60seconds. Console access remains subject
to service RBAC; the application also exposes destructive administrator
commands, so grant it only to trusted collaborators. Owner descriptions,
mod lists, action settings, user data and worlds persist. The game's own
rotating backups coexist with independent Tyravex backups: monitor disk use.
Back up the full project, including Configs and Assets, before updating.

Acceptance verifies fresh official download, actual allocated TCP listening,
application command receipts, valid native backup ZIPs, credential absence
from logs/Docker command metadata, correction of edited port/privacy values,
owner-file persistence and two clean quit/start cycles with exit0/noOOM.
It does **not** claim a game-client join, planet creation, mod compatibility,
player-account administration or production load. Verify these using a
licensed game client and the matching Together mod in your deployment.

Sources: [official release](https://github.com/RimWorld-Together/Rimworld-Together/releases/tag/26.12.24.1)
and [server documentation](https://rimworldtogether.wiki.gg/wiki/Creating_a_Server).
