# Los Angeles Crimes Online

Minimum Tyravex Panel: **1.0.0-rc.47**; agent **0.5.0-rc.36** and
`service.native-archive.lac-online.v1`. Native Linux amd64 containers, including
Linux containers on Windows Docker Desktop. One Egg, two supplied banner choices
and eight stock startup maps. No Wine or Proton.

## Reviewed native server

The original Tyravex adapter installs the official server-only
`LAC_Linux_v2.0.1.zip`: **153,601,536 bytes**, SHA-256
`430033ebf3abaae7557f3354cb948864eaed84ce5191e6681f3d9159ae29e21c`.
Its 53 archive entries expand to 289,925,846 bytes. Native Unity ELF64 libraries
resolve in the fixed Linux runtime; no Mono, Java or .NET runtime is installed.
The installer checks HTTPS host, byte length, digest, entries and unpacked size
before installation. It never executes a downloaded setup script. Retain all
vendor-provided files and notices. No Pterodactyl implementation is copied.

Start with **1 GiB RAM / 1 GiB disk**, plus custom-map, account and backup headroom.
Empty stock-map probes used approximately 180–352 MB; this is not a player-load
capacity guarantee. The headless server starts with batchmode, nographics and
disable-audio. No client, APK or music package is downloaded; native radio reports
zero tracks in the reviewed server archive.

## Assigned network and configuration

One primary **UDP7777** allocation is required by default. The current native
2.0.1 server honors a different assigned port; acceptance used UDP32570. The
launcher enforces allocation on every start. Do not copy obsolete instructions
that require a globally disabled IPv6 stack, host root service, screen session
or Ctrl-Z suspension. IPv4 connectivity was checked against a closed-port
negative control despite the native dual-mode UDP6 listener.

STARTUP_MAP accepts **City, Garage, RagdollParty, TrainFacility, ZombieSurvival,
NewTerrainRamps, Island, CarSoccer**. MAX_PLAYERS accepts 1–16, default8. Readiness
uses the native scene-change message; sandbox City does not emit a round-start
message and must not be rejected for that reason. Each stock scene was verified.

Public listing defaults off. This does not make an allocated port private.
Optional JOIN_PASSWORD accepts 12–64 ASCII letters, digits or `._~+/-`; empty
means no joining password. ADMIN_CODE accepts 12–16 decimal digits. RP_USERNAME
accepts up to32 ASCII letters, digits, underscores or hyphens and starts with a
letter or digit. RP_PASSWORD accepts 16–64 safe ASCII characters.

Leave ADMIN_CODE or RP_PASSWORD empty to generate a persistent private value.
Enter your own value if you want to manage it through the panel. Generated
credentials remain in the private configuration and are never printed or placed
in process arguments. Access them only through an authorized service file view.
The panel does not claim support for authenticating a remote roleplay client.

`project/.config/unity3d/MA/LAC/ServerConfig.txt` and Unity `prefs` remain private
mode0600. HOME and XDG are scoped to this persistent service directory. Bounded
atomic writes reject symlinks, special files, oversized content, control
characters, duplicate case-insensitive sections/keys and misplaced managed keys.
Unknown owner settings, comments and preferences are retained. The launcher
enforces admin lockdown, anti-cheat and native restart timer `never`; schedule
restarts through Tyravex instead. Owner language, time and retention choices
are preserved.

## Shutdown, backups and acceptance limits

The native console is output only. Normal Stop sends **SIGINT**, allows60seconds
and does not implicitly Kill. Back up the entire stopped service, including
private configuration, Unity preferences, account/ban state and owner map files.
Do not treat an interrupted signal or forced Kill as a verified saved stop.

Eight bounded stock-map probes ended with native exit0 and no OOM. Release
acceptance additionally uses the real agent manager for installation and two
start/stop cycles, checks private generated credentials without displaying them,
owner state, allocation and an IPv4 UDP positive/negative control. The UDP check
is a listener test, **not an authenticated KCP/game handshake or player join**.

Known upstream geometry/resource warnings and initial missing preferences were
observed. The intentionally disconnected map probe also reported unavailable
DNS/news. These are recorded separately from fatal errors. Real player joins,
public discovery/routing, custom maps, roleplay-account persistence and loaded
server capacity remain deployment checks.

Sources: [official project](https://lacrimesonline.com/),
[server downloads](https://lacrimesonline.com/builds/),
[vendor instructions](https://lacrimesonline.com/builds/%23README.txt) and
[configuration reference](https://lacrimesonline.com/builds/ServerConfig.txt).
