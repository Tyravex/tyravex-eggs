# Necesse

Minimum Tyravex Panel: **1.0.0-rc.29**

Original Tyravex adapter for the official native Linux amd64 dedicated server.
First support: **panel 1.0.0-rc.29**, **agent 0.5.0-rc.18**, capability
`service.steamcmd.necesse.v1`. Windows nodes require Docker Desktop Linux containers;
no Wine or Proton is used. The three supplied banners are gallery choices of
this one Egg, not three separate server profiles.

## Installation and resources

Anonymous SteamCMD installs App **1169370**, public Linux branch. Steam validates
the vendor depots; game version and Egg version are separate. At acceptance the
server was **1.4.1**, with bundled Temurin **17.0.21.1+2**. The official files
and license notices remain intact; no vendor binary is committed here.
Installation finishes stopped. Minimum **1 GiB RAM /2 GiB disk** covers the
small reviewed server and a test world, not a large persistent community.
JVM heap is limited to 70% of container memory, with two active Java processors;
the container still enforces the assigned CPU allocation.

## Network and settings

One panel-assigned game **UDP** port, conventionally **14159**, uses identity
mapping and is reapplied to both arguments and cfg/server.cfg before each start.
The game's additional random LAN-discovery socket is not publicly mapped.
No RCON or administration port is exposed. External routing and real player
joins require separate deployment validation.

- `WORLD_NAME`: 1–32 ASCII letters, digits, hyphens or underscores; starts with
  a letter/digit. This is a safe world filename stem, never a path. Existing
  `saves/worlds/<name>.zip` is loaded. A new name creates a new world and retains
  the old world; it is not a wipe or profile switch.
- `MAX_PLAYERS`: 1–32, default 8. This conservative adapter bound is narrower
  than the application's absolute maximum.
- `PAUSE_WHEN_EMPTY`: true/false, default true.

Flat owner fields and comments in cfg/server.cfg persist, including an optional
join password. Configuration uses private mode 0600. Join passwords are never
added to launcher arguments. The ordinary service file/backup permissions still
control who can read this file. Linked, special, oversized or ambiguous nested
configuration fails without overwriting it. Complex quoted/nested SaveData
requires explicit conversion. The panel does not grant game-owner privileges
from an unverified player name. Back up saves/worlds and cfg together.

## Console, lifecycle and test scope

Application stdin accepts `players`, `save`, `stop` and other native server
commands; this is not a host shell. Stop sends the fixed `stop` command, waits
up to 60 seconds and requires exit 0, no OOM, plus the current-start receipts
`Completed world save before stopping server` and `SERVER_STOPPED`. A missing
receipt or failed query is unconfirmed, not successful. Normal stop never
escalates to a forced kill while the world is saving.

Acceptance uses the real installation manager, an isolated allocation and two
start/save/stop cycles. It checks the bound UDP socket, console output, a
nonempty CRC-valid world ZIP, retained owner data, corrected edited ports and
current-start saved-stop receipts. No player account or secret is used. Public
discovery, real client joins and concurrent-player load are separate checks.

Sources: [official Linux server guide](https://necessewiki.com/Multiplayer-Linux),
[multiplayer guide](https://necessewiki.com/Multiplayer), and official Steam
App 1169370 metadata. No Pterodactyl/Pelican implementation is copied.
