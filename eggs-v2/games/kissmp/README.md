# KissMP Server

Minimum Tyravex Panel: **1.0.0-rc.15**. Agent installer capabilities are also required.

Original Tyravex native Linux amd64 Egg for KissMP 0.8.0, a BeamNG.drive
multiplayer server. Requires `service.native-archive.kissmp.v1`, 512 MiB RAM
and 1024 MiB disk. The official GitHub ZIP URL, exact 23,342,449-byte length,
SHA-256, entry count and expanded-size limits are compiled into panel and agent.
No mutable latest URL or remotely supplied installer is executed.

The upstream release contains several platforms. Tyravex executes only the
reviewed `linux/kissmp-server`; archive scripts and other platform binaries
receive no executable permission and are not launched. Vendor license files
remain installed. The original ZIP extractor rejects links, special entries,
unsafe/duplicate paths, encrypted/unsupported entries, CRC failures, truncation
and oversized expansion before the private staging tree becomes the project.

The panel assigns one identity-mapped UDP game port (default 3698). Owners can
change the display name and player limit (1–32). `project/linux/config.json`
retains owner map, description, mods, identifier and other settings. The panel
rewrites its allocated port, name, player limit, listing mode and disabled UPnP
at each start, through a bounded atomic 0600 write. Invalid, duplicate-key,
oversized or linked configuration is rejected without replacing the file.

Public discovery is disabled by default. Disabling local-only mode opts into
the upstream master listing; this does not configure a firewall or guarantee
public reachability. No additional public RCON, bridge or administration port
is exposed by this recipe. Use the official GitHub project for documentation;
the old project website is not a trusted artifact source in this recipe.

Players need BeamNG.drive and the matching KissMP client mod/bridge on their
own computer. This Egg does not install a desktop game client or bypass game
ownership. Console output is available. Interactive console input is disabled:
upstream stdin is a scripting hook, not a built-in administrative command set.
Docker init forwards SIGTERM to the native server and reaps children; normal
stop waits up to 60 seconds without an implicit forced-kill fallback.

Actual isolated artifact download, install, startup readiness, UDP listener,
Docker mapping, stop and fresh restart passed. Separate tests cover ZIP attack
fixtures, configuration preservation and port enforcement. Real BeamNG client
joins, map/mod behavior and public master-listing visibility still require
acceptance on the target network; lifecycle success does not claim those tests.
Existing services and their data were not changed during verification.

Official technical references:
- https://github.com/TheHellBox/KISS-multiplayer/releases/tag/v0.8.0
- https://github.com/TheHellBox/KISS-multiplayer/blob/v0.8.0/docs/src/srv_hosting/hosting.md
- https://github.com/TheHellBox/KISS-multiplayer/blob/v0.8.0/kissmp-server/src/config.rs
