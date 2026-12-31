# Left 4 Dead 2

Minimum Tyravex Panel: **1.0.0-rc.33**. Requires agent **0.5.0-rc.22** and
`service.steamcmd.left-4-dead-2.v1`. Native Linux amd64 containers are supported
on Linux and Windows Docker Desktop. No Wine or Proton is used.

## Official installation and game choices

Steam App **222860** is Valve's official free dedicated-server distribution.
Steam currently has a documented free-to-download platform-selection issue.
The compiled installer uses official anonymous SteamCMD commands: download
the Windows platform, then validate the Linux platform in the same directory.
Windows files are never executed. Installation must finish with a Linux ELF
check of srcds_linux. No account password, shared token, modified executable
or third-party distribution is used. Retain all vendor legal notices.

Reserve at least **1024 MiB RAM /16384 MiB disk** for an empty server and
add headroom for players/custom content. Installation leaves it stopped.
One Egg selects GAME_MODE=coop, realism or versus. STARTUP_MAP selects the
reviewed campaign openings c1m1_hotel (Dead Center) or c2m1_highway (Dark Carnival).
The stock game controls slots: four in Co-op/Realism, eight in Versus. No
player-limit mod, Workshop campaign, SourceMod or Metamod is installed.
Other modes need compatible maps and separate acceptance before being added.

The compiled startup selects +mp_gamemode before +map; the map command also
receives the reviewed mode. The game otherwise falls back to Co-op despite
sv_gametypes restricting lobby choices. No arbitrary
executable or shell script supplied by a user. Variables are bounded choices;
arbitrary maps, launcher programs, port overrides and injected commands fail.

## Network, files and console

The panel allocates one identity-mapped gameplay/query **UDP** port (normally
27015). Strict binding prevents silent port fallback. TCP RCON, SourceTV and
fixed LAN discovery/client sockets are not published; SourceTV is disabled.
LAN_ONLY=1 is local mode. Choose 0 deliberately for Internet use, then verify
the firewall, routing and Steam lobby/client behavior separately. Direct
connections are permitted by sv_allow_lobby_connect_only=0. LAN acceptance
does not prove public listing, matchmaking or authenticated player joins.

Owner files persist in the service volume. Ordinary settings belong in
left4dead2/cfg/server.cfg and game-specific files. Back them up before Steam
validation/reinstallation because vendor files may be restored. Application
console and files use existing service RBAC; granting native engine commands
is powerful and must be deliberate. No host-shell access is provided.

Normal stop sends the fixed application command quit and waits up to 60
seconds. Acceptance must parse real A2S map/game/slot replies, acknowledge
console output rather than typed echo, preserve owner files across two starts
and observe actual exit zero/no OOM. A forced kill is not accepted as a clean
stop. Public client joins and production load remain separate checks.

Sources: [Valve dedicated-server documentation](https://developer.valvesoftware.com/wiki/Left_4_Dead_2/Dedicated_Server),
[upstream SteamCMD platform issue](https://github.com/ValveSoftware/steam-for-linux/issues/11522),
and the official Steam App 222860 public metadata and native payload.

## Accepted Left 4 Dead 2 release evidence

Final fresh manager installation passed in **207.40s**, with **5,951,499,964
measured network bytes**. Additional two-cycle mode runs passed: Co-op
53.66s, Realism 48.95s, Versus 46.43s.
Together these final runs cover eight clean starts and stops, real selected
mode/map/slot responses, acknowledged native console output and retained owner
files. All stops exited zero without OOM. Final tests and the production
recipe use no cheats or VScript. Public clients/listing/lobbies and load are
separate deployment checks. Backend4012, frontend1617, database372,
agent unit/vet, types, lint, catalog303, German and documentation checks passed.
