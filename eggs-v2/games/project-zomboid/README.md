# Project Zomboid

Minimum Tyravex Panel: **1.0.0-rc.35**. Requires agent **0.5.0-rc.24** and
`service.steamcmd.project-zomboid.v1`. Native Linux amd64 containers on Linux
or Windows Docker Desktop. Official anonymous Steam App **380870**, pinned
to the stable public Linux branch. No Wine, copied third-party Egg, or
proprietary executable is redistributed; retain vendor notices.

Reserve **4096 MiB RAM /16384 MiB disk** plus player/world/backup headroom.
The bundled Java runs the vendor main class with its documented classpath
and at most60% container RAM as heap, leaving native memory headroom.
SQLite native temporary files stay in a private game-volume directory;
the container's protected `/tmp` remains unchanged.

Set your own encrypted **ADMIN_PASSWORD** (8–128 UTF-8 bytes) in the panel.
The current game applies it to the `admin` account at startup, including
existing accounts. Treat it as the managed administrator password and do
not rely on an in-game change surviving the next start. No default ships.
WORLD_NAME is a bounded save identity, default Tyravex. Changing it selects
a different world rather than renaming/migrating an existing one. Keep
`data/Server`, `data/db` and `data/Saves` together in backups.

The panel assigns identity-mapped consecutive UDP ports, normally16261 and
16262. The launcher corrects edited DefaultPort/UDPPort, disables UPnP and
RCON, and never publishes management TCP. PUBLIC=false disables the in-game
public listing; it does not disable Steam or promise an unlisted Steam
server. Check public routing and authenticated game-client joins separately.

Owner INI values and Lua sandbox/world settings persist. Managed values
are allocation, slots, listing and pause policy. Ambiguous, malformed,
oversized or linked settings are rejected before replacement. Back up
before official Steam validation/reinstallation which can update vendor
files. No automatic Workshop or third-party mod installation is implied.

Use the application console with existing service RBAC. `players`, `save`
and `quit` require actual receipts. Normal stop sends quit and waits120s;
acceptance checks world artifacts, SQLite integrity, both bound UDP ports,
owner persistence across two starts, saved normal exit0 and no OOM.

Source: [Project Zomboid dedicated-server documentation](https://pzwiki.net/wiki/Dedicated_server)
and official Steam App380870 metadata/payload. Public player joins, Workshop,
world migration between branches and production load need separate tests.


## Accepted native release evidence

Fresh official manager installation: **399.95s**, **2,786,988,387 measured network bytes**. Cache validation **228.47s** and final revalidation **182.07s**. Each run passed two actual native-console, SQLite/world, bound-UDP, allocation-correction, owner-persistence and saved-exit0/noOOM cycles. Final acceptance also rejects the delivered credential in logs or Docker command metadata. The vendor wrapper printed its argv, so the accepted recipe uses bundled Java directly. No authenticated player join, Steam discovery, A2S response or production load is claimed. Four actual Linux filesystem-boundary tests, backend4016, frontend1617, isolated database372, agent/vet/types/lint, catalog307 and German/docs checks pass. No SQL or existing-service restart.
