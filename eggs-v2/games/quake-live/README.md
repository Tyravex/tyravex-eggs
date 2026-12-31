# Quake Live

Minimum Tyravex Panel: **1.0.0-rc.31**. Requires agent **0.5.0-rc.20**
advertising `service.steamcmd.quake-live.v1`. Native Linux amd64 containers
work on Linux and Windows Docker Desktop. No Wine or Proton.

## Installation and modes

Anonymous SteamCMD installs official dedicated-server App **349090**, public
Linux branch. The adapter runs qzeroded.x64 with its matching linux64 library.
Game/client App 282440 is not the dedicated-server installation. Preserve
upstream files, licenses and notices. No vendor binary or copied community
Egg code is redistributed by this repository.

Allocate at least **512 MiB RAM /2048 MiB disk** for the reviewed empty-server
acceptance. Public depot metadata reported 997,283,952 compressed bytes and
1,078,681,421 installed bytes including Linux Steam redistributables. Transport
totals differ. More players, Workshop content and production load need headroom.
Installation leaves the service stopped and does not install minqlx or Redis.

One Egg selects the FACTORY (ffa, duel, ca or tdm) and a reviewed startup arena
(campgrounds, bloodrun, aerowalk or overkill). These are choices of one server,
not four duplicate Eggs. Default is campgrounds/ffa. MAX_PLAYERS accepts 2–32.
Advanced map pools and native factories remain application files; unrestricted
startup command text is not accepted as an environment variable.

SERVER_TYPE=1 defaults to LAN operation. Choose 2 explicitly for Internet
operation. Public listing, NAT/firewall reachability and real authenticated
client joins remain deployment checks; isolated empty-server tests do not
prove them. Use only your own game/account identity where required.

## Authoritative allocation and owner configuration

The panel allocates one identity-mapped gameplay/query **UDP** port, conventionally
27960. ZMQ RCON and ZMQ stats stay disabled and have no published TCP allocation.
The application terminal uses existing service console permissions, not a host
shell or public RCON listener.

The vendor readme explicitly states that server.cfg overrides launcher flags.
Before each start the adapter therefore reconciles baseq3/server.cfg: strict
binding, allocated port, bind address, mode, slots and startup map/factory are
authoritative. Attempts to change those fields through file editing are corrected
on the next start. Ordinary owner settings (hostname, password, voting settings)
remain intact. fs_homepath is the persistent project directory.

Supported config syntax is one set/seta assignment per line with an ordinary
quoted/unquoted value and optional // comment. Executable commands, aliases,
exec directives, semicolon command chains, escapes and malformed data are rejected
without replacing the original file. Move complex gameplay definitions to native
factory/map-pool files; this adapter does not execute user-supplied scripts.
The 128 KiB parser uses non-following directory descriptors, atomic replacement
and mode 0600. Symlinks, FIFOs and oversized files fail safely.

## Console, lifecycle and evidence

Normal stop sends the fixed application command quit and waits up to 60 seconds.
It does not silently escalate to SIGKILL or treat a crash as a successful save.
The release gate requires actual raw exit zero/no OOM on both test cycles.

The real manager acceptance covers installation, selected map and player limit
in a parsed UDP query, acknowledged terminal commands, authoritative network
allocation, two clean quits and owner-file persistence. A process merely running
is insufficient. Custom Workshop downloads and public production performance
remain outside that empty-server acceptance.

Sources: server_readme.txt and baseq3/server.cfg delivered by official Steam
App 349090, and [Steam application metadata](https://steamdb.info/app/349090/config/).

## Accepted release evidence

A fresh real-manager installation and two A2S/console/quit cycles passed in
85.60 seconds (1,591,102,016 measured network bytes). Additional owned-volume
mode runs passed: Duel 29.18s, Clan Arena 30.32s, TDM 31.58s, each with two
parsed mode/map/slots replies and two actual exit-zero/no-OOM quits. Together
these four runs cover eight clean starts and stops. Owner settings persist
and the second start corrects an edited port/ZMQ switch. Linux file-boundary
tests, backend4008, frontend1617, isolated database372, agent unit/vet, types,
lint, catalog and German/documentation checks passed. No public client join,
matchmaking/listing or production load is claimed.
