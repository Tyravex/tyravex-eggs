# OpenRA: three headless game variants

Minimum Tyravex Panel: **1.0.0-rc.43**; agent **0.5.0-rc.32** and
`service.native-archive.openra.v1`. Linux amd64 containers, including Linux
containers on Windows Docker Desktop. No Wine or Proton.

## Version, build and variants

This Egg deliberately pins **playtest-20261026**, a prerelease requiring the
matching OpenRA playtest client. It is not compatible with an older stable
client merely because the mod name matches. One Egg supports **GAME_MOD=ra**
(Red Alert), **cnc** (Tiberian Dawn) and **d2k** (Dune 2000).
Three supplied original banners are available in the artwork gallery.

The official source archive is **36,820,794 bytes**, SHA-256
`72d51efe388542954caccec90309a044564ebe7811b9acdfaef904400f11ea16`.
The agent owns the immutable download, bounded regular-file extraction,
fixed three-project build, .NET 10 SDK image digest and NuGet dependency locks.
No catalog-provided build commands, upstream shell installer or original-game
content downloader is executed. Client audio is omitted from the headless tree.
The SDK and package cache stay out of service runtime containers. Corresponding
OpenRA sources, lockfiles and GPLv3 notices remain with the built engine.
This repository contains an original Tyravex adapter, not third-party Egg code.

## Allocation and privacy

Reserve **1024 MiB RAM /1024 MiB disk**, plus owner-data/backup headroom.
This is an empty-server minimum, not a loaded-match capacity guarantee.
The panel assigns **TCP1234** by default and forces its port at every start.
Mod selection accepts only ra/cnc/d2k, never a path or arbitrary installed mod.
Names allow 1–64 ASCII letters, digits, spaces, dots, underscores, parentheses
and hyphens, beginning with a letter/digit. Map-defined lobby slots are not
misrepresented as a generic MAX_PLAYERS setting.

Public discovery is optional and defaults off. LAN announcements, UPnP,
GeoIP, IP sharing, remote map-repository queries and replays default off.
Unlisted is not private. Optional JOIN_PASSWORD accepts 12–64 ASCII letters,
digits, dot, underscore, tilde, plus, slash or hyphen. It is written atomically
with mode0600 in `/app/.native-openra/<mod>/settings.yaml`, not public startup
arguments or logs. Include private support data in protected service backups.
Each mod has its own support directory; switching mods preserves the others.
The first profile uses stock bundled map metadata and allows one human player
with bots. It does not install original game assets, custom maps or mods.

## Lifecycle and actual evidence

Console is output only; do not advertise a shell or unsupported stdin commands.
Stop sends **SIGINT**, preserving actual exit130 without OOM or forced kill.
The upstream headless process has no persistent-match-save guarantee.
Acceptance includes a fresh real-manager install, actual protocol7 handshake
with mod/version checks, authoritative TCP binding, private password/argv/log
checks, unchanged owner data and two normal start/stop cycles for all variants.
Full authenticated player joins, completed games, public listing, firewall/NAT
and loaded matches remain deployment checks.

Sources: [official release](https://github.com/OpenRA/OpenRA/releases/tag/playtest-20261026)
and [dedicated server reference](https://github.com/OpenRA/OpenRA/wiki/Dedicated-Server).
