# No More Room in Hell

Minimum Tyravex Panel: **1.0.0-rc.30**

Requires agent **0.5.0-rc.19** advertising
`service.steamcmd.no-more-room-in-hell.v1`. Supports native Linux containers
on Linux amd64 and Windows Docker Desktop. No Wine or Proton.

## Native installation

Anonymous SteamCMD installs official dedicated-server App **317670**, public
Linux branch. The game is **No More Room in Hell (Classic)**, not NMRiH 2.
Steam validates the vendor depots; game and Egg versions are independent.
Current reviewed native launcher is 32-bit srcds_linux with the matching
bundled Source libraries. Vendor files and third-party notices remain intact.
No vendor binary or copied third-party Egg implementation is committed here.

Allocate at least **1024 MiB RAM /8192 MiB disk**. The reviewed public depots
reported 3,313,646,912 download bytes and 6,075,846,986 installed bytes. These
are metadata, not transport totals. Custom maps and production load may need
more. Installation leaves the service stopped and does not install plugins.

## One Egg, objective and survival maps

`STARTUP_MAP` chooses one of 34 reviewed stock maps. `nmo_` maps are objective
mode and `nms_` maps are survival mode. Both use the same server and Egg; they
are not duplicate application profiles. Default is nmo_broadway.
`MAX_PLAYERS` accepts 1–8. Names outside the compiled map allowlist fail;
arbitrary paths, shell commands and launcher flags are not accepted as maps.

`LAN_ONLY=1` is local mode by default. Choose 0 explicitly for online mode;
configure an owner-controlled Steam game-server identity in the game config
if your deployment needs one. No host account or secret is borrowed. This
release's isolated acceptance does not prove public listing or player joins.

## Allocation and owner settings

The panel assigns gameplay/query **UDP**, conventionally 27015. The native
launcher binds that allocated port with strict binding. RCON TCP, SourceTV,
fixed LAN discovery 26900 and client sockets are not published. SourceTV is
disabled. Local discovery is not a public routing mechanism. The firewall and
service allocation still determine reachability.

Edit ordinary settings in nmrih/cfg/server.cfg and preserve custom maps under
nmrih/maps. Do not put join/admin passwords into launcher arguments or support
logs. Console/file permissions are controlled by the existing service RBAC.
Native console input is an application terminal, never a host shell.

## Readiness, stopping and acceptance

Socket creation precedes full game/Workshop initialization. Readiness and
acceptance therefore require the later initialization marker plus an actual
parsed A2S response naming nmrih, the selected map and player limit. The opt-in
test polls only its owned server within a fixed deadline.

Normal stop sends the fixed `quit` command and waits up to 60 seconds. It never
silently escalates to SIGKILL. A clean-stop test must observe actual exit zero
without OOM. Do not normalize crashes or timeouts into success.

Release acceptance requires real manager installation, two fresh starts,
A2S identity/map/slots, acknowledged console commands, two clean quits,
identity-mapped allocation and owner-file persistence. Public client joins,
Internet routing, listing, online authentication and production load remain
separate deployment checks. The non-TTY CLI inspection probe was not accepted
as console support; the compiled manager recipe uses a terminal.

Sources: [official dedicated-server guide](https://wiki.nomoreroominhell.com/Dedicated_Server_Setup),
[official server manual](https://steamcommunity.com/sharedfiles/filedetails/?id=334564718),
and official Steam App 317670 metadata.
