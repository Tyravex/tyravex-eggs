# Operation: Harsh Doorstop

Minimum Tyravex Panel: **1.0.0-rc.42**; agent **0.5.0-rc.31** and
`service.steamcmd.operation-harsh-doorstop.v1`. Native Linux amd64 containers,
including Linux containers on Windows Docker Desktop. No Wine or Proton.
Original Tyravex implementation; no third-party Egg code or proprietary server
binaries redistributed. Preserve vendor notices and game terms.

## Installation and initial stock profile

Anonymous official Steam dedicated-server **App950900**, public Linux branch,
not game-client App736590. Verify native ELF64
`HarshDoorstop/Binaries/Linux/HarshDoorstopServer-Linux-Shipping` and execute it
directly rather than an unreviewed download/launch shell wrapper.
Reserve **2048 MiB RAM /10240 MiB disk** plus content and backup headroom.
Reviewed build **26092802** installed **7,006,653,395 bytes**. Empty-server
minimums are not player-load capacity guarantees. Back up before Steam validation.

First reviewed profile: **AAS-TestMap**, shown by A2S as **Test Map (AAS)**,
1–8 slots. Map/mode variants belong to this Egg once verified. No automatic
Workshop/mod installation or client-content download is included.

## Allocations and native Steam transport

Two authoritative adjacent UDP allocations: game **7777**, query **7778** by
default. Query deliberately overrides the vendor default27005. The maximum
primary port65534 prevents offset overflow. The native engine receives both
compiled arguments; users cannot override allocations through environment fields.

The normal **SteamNetDriver** owns gameplay networking. Actual A2S verifies
query replies, configured name, map, game and slot count. Native logs confirm
the allocated game port. This does **not** prove a direct-IP game UDP socket,
public listing or an authenticated client join. A separate `bIsLanMatch=1`
experiment opened the direct game UDP socket but stopped answering A2S;
that distinct transport is excluded from this first profile. Do not patch
the vendor net driver or claim an untested LAN/public fallback.

Check Steam connectivity, firewall/NAT, public listing, client joins and
player load for the target deployment. The game may create additional ephemeral
outbound sockets; no extra public management port is advertised or exposed.

## Configuration, privacy and shutdown

Server names accept1–64 ASCII letters, digits, spaces, dots, underscores,
parentheses and hyphens, beginning with a letter/digit. Names are passed as
one argv value. Unreal adds its own quoting when rebuilding the command line;
adding literal quotes creates doubled quotes. Reject quotes, backslashes,
control characters and additional engine flags rather than relying on shell
escaping alone. Never pass a password through these public startup arguments.

Owner Game.ini/Engine.ini, repeated Unreal arrays, map cycles, bans and
gameplay settings are not parsed or rewritten by Tyravex. Edit while stopped:
Unreal writes loaded configuration at shutdown. Managed allocation/slot/name
arguments are reapplied on every start. No RCON activation, join-password
option or remote shell is supplied. Console is output only.

Normal Stop sends **SIGTERM**, waits for native world/network cleanup and
`Game engine shut down` /`LogExit: Exiting.`. Expected native exit is143,
without OOM or forced kill; the vendor prints an abnormal-exit label for this
signal status, which is not hidden or normalized. This is ephemeral match
cleanup, not a persistent-world-save guarantee. SIGINT is not the selected path.

## Review sources and acceptance

- [Official game and developer](https://store.steampowered.com/app/736590/Operation_Harsh_Doorstop/)
- [Dedicated application/depot metadata](https://steamdb.info/app/950900/depots/)
- [Server configuration reference](https://zap-hosting.com/en/help/articles/operation-harsh-doorstop-server-configuration)

Publication requires a fresh installation through the real agent manager,
two start/stop cycles, actual A2S metadata/query binding, native allocation
receipt, owner-data persistence and two clean SIGTERM exits. No existing
service, panel database, live agent or panel container is changed by those tests.
