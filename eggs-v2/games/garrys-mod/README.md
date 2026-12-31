# Garry's Mod

Minimum Tyravex Panel: **1.0.0-rc.32**. Requires agent **0.5.0-rc.21** with
`service.steamcmd.garrys-mod.v1`. Supports native Linux containers on amd64
Linux and Windows Docker Desktop. No Wine or Proton.

## Native Sandbox installation

Anonymous SteamCMD installs the official dedicated-server App **4020**,
stable public Linux branch. The reviewed launcher is native 32-bit srcds_linux
with the matching supplied bin/garrysmod/bin libraries. x86-64/dev/prerelease
branches are not selected implicitly. Preserve vendor license notices,
including ThirdPartyLegalNotices.txt. No proprietary executable or copied
third-party Egg code is committed here.

Allocate at least **1024 MiB RAM /8192 MiB disk** for the empty-server
acceptance. The reviewed public depots report 6,886,933,903 installed bytes;
SteamCMD cache, custom content and production load also need headroom.
Installation remains stopped. No Workshop collection, external game content,
SourceMod or third-party game mode is installed automatically.

Sandbox is the built-in mode. STARTUP_MAP selects gm_construct or gm_flatgrass;
MAX_PLAYERS accepts 1–32 (default 16). Arbitrary paths, shell programs and
launcher flags are rejected as environment values. Further game modes can be
reviewed as choices/profiles of this Egg instead of duplicating its runtime.
Do not advertise TTT/DarkRP/Prop Hunt as working without their actual content
and application acceptance.

## Network and Steam identity

LAN_ONLY=1 is local mode by default. For Internet operation choose 0 explicitly
and configure your own Steam Game Server Login Token as required by Facepunch,
for example in garrysmod/cfg/server.cfg using the native sv_setsteamaccount
setting. Never share that token in a support log or borrow a host account.
The first isolated test uses no account secret and does not prove public
listing, server ranking, authenticated joins or compliance of custom content.

The panel allocates one identity-mapped gameplay/query **UDP** port, conventionally
27015. Strict binding avoids silently switching ports. TCP RCON, SourceTV,
fixed LAN discovery and client sockets are not published; SourceTV is disabled.
No peer-to-peer launcher mode is enabled. NAT and firewall reachability remain
deployment responsibilities. Game/Egg versions and service allocation are separate.

## Files, console and shutdown

Owner files live in the persistent service volume. Ordinary server settings
belong in garrysmod/cfg/server.cfg and game-specific files. Back them up before
reinstallation/Steam validation, which can restore vendor-supplied files. Console
and file access use existing service RBAC. Application console permissions are
powerful: Garry's Mod native commands/Lua can access the application's files.
Grant them deliberately; this is not a host-shell endpoint.

Normal stop sends the fixed application command quit and waits up to 60 seconds.
The release acceptance requires actual raw exit zero/no OOM on both cycles,
not an automatic forced kill or a crash classified as success. Real manager
tests must observe parsed A2S map/mode/slots, acknowledged console output,
identity-mapped allocation and owner-file persistence through the second start.
Custom add-ons, actual player joins and production load need separate validation.

Sources: [Facepunch dedicated-server guide](https://wiki.facepunch.com/gmod/Downloading_a_Dedicated_Server),
[Facepunch server account requirements](https://wiki.facepunch.com/gmod/Steam_Game_Server_Accounts),
and official Steam App 4020 metadata.
