# Assetto Corsa - AssettoServer

Minimum Tyravex Panel: **1.0.0-rc.65**

Minimum Tyravex Agent: **0.5.0-rc.54**

One original Tyravex native Linux amd64 Egg supports **Freeroam** and **AI**
through `ASSETTO_MODE`. These are modes of the same runtime, not duplicate
Eggs or a claim that AssettoServer is the original Kunos `acServer`.
The two supplied banners are selectable artwork for the same service.

## Source runtime

This reviewed build is `0.0.55-pre50-tyravex.1`, based on upstream commit
`28ee0bbc33447a21e8049cb41d412340113b5ee1`. Upstream calls this a prerelease.
The original source ZIP is pinned by length and SHA-256. A pinned .NET
11.0.101 SDK publishes self-contained .NET 11.0.1. The only vendor source
patch updates YamlDotNet from 18.1.0 to 18.1.2. Steam ticket and ownership
verification are unchanged; there is no offline identity bypass.

Publish and test restore have distinct checked-in locks with NuGet content
hashes. The runtime keeps original archive, corresponding patched sources,
exact patch, package locks, build instructions, test receipt and upstream
GPL license. The program and empty `plugins` directory are root-owned.
This is not advertised as an unmodified official binary or a Pterodactyl
implementation. Preserve all corresponding-source and third-party notices
when redistributing the image.

## Owner content and configuration

Installation seeds an empty configuration and stays stopped. It never
overwrites a populated project or downloads cars, tracks, game client or
audio. The owner uploads car `content/cars/MODEL/data.acd`, track server data
including `content/tracks/TRACK[/LAYOUT]/data/surfaces.ini`, and adjusts
`cfg/entry_list.ini`. Export these files from a legal game installation.
The default two-slot example uses `abarth500` and `imola`; those game files
are not included. Set `TRACK_NAME`, optional `TRACK_LAYOUT`, and matching
coordinates/timezone in `cfg/data_track_params.ini`. An empty or incomplete
project receives a specific content-required error instead of fake readiness.

Both modes require compatible CSP and Content Manager clients. The exact
game/client content must match. Real client joins are a deployment check,
not proven by the silent synthetic acceptance fixture.

`cfg/server_cfg.ini` and `entry_list.ini` are owner inputs. Every start
derives a private native snapshot under `/app/.native-assetto/cfg`. The
assigned bind ports, Steam policy, native plugin policy and generated
administrator password cannot be replaced by owner port edits. Case aliases,
multiline config tricks, links, FIFOs and oversized config files are rejected.
The generated administrator password is not placed in the editable project,
Docker arguments or card URLs. Game admin Steam IDs may be maintained in
project `admins.txt`; game administration is separate from Tyravex RBAC.

`cfg/extra.json` supports `ServerDescription` and selected bounded `AiParams`:
`MaxSpeedKph` 1–150, `LaneWidthMeters` 2–6, `TrafficDensity` 0.1–1 and
boolean `TwoWayTraffic`. Arbitrary YAML tags, runtime switches, remote log
sinks and executable plugin configuration are not accepted. RCON, UPnP and
the legacy UDP plugin interface remain disabled. The console is output-only;
this version does not claim arbitrary native command input.

## AI mode

Provide a valid owner lane `ai/fast_lane.ai` or `ai/fast_lane.aip` for the
selected track/layout and mark car slots `AI=auto` or `AI=fixed`. At least two
slots are needed. Freeroam forces AI off; AI reserves one player slot below
MAX_PLAYERS. File lengths, lane counts and package expansion are bounded
before native parsing. Actual lane geometry and client behavior still need
testing with the owner's chosen track. No third-party track geometry is
reconstructed or bundled.

## Network, shutdown and backups

The allocation owns one number for gameplay TCP and UDP and the adjacent
number for HTTP (default 9600 / 9601). Identity mapping keeps native advertised
ports equal to the real host ports. The HTTP status endpoint is public game
metadata; native configuration GET/POST remain authenticated. Do not expose
an unrelated administrative proxy. Public lobby listing is off by default.

Default resources are 2 GiB RAM / 4 GiB disk plus owner content, logs, caches
and backups. Slot limits are not performance certification. Stop sends
SIGINT and waits for the application's shutdown. The native CLI returns
130 for this signal even after normal shutdown. Acceptance records the
actual code, native stop marker, retained data and no OOM/fatal error; it
does not convert crashes or SIGKILL into success. A repeated SIGTERM probe
returned 139 after the shutdown marker, so SIGTERM is excluded from this
recipe. Repeated SIGINT acceptance is required instead. Kill can lose recent data.

Back up the complete stopped project: cfg, content, moderation and other
owner files. The private snapshot and SDK alias are derived again at startup;
they are not the only copy of owner configuration. Restore matching content
and configuration together. Live-volume consistency is not certified.

Tests cover source build/unit tests, bounded configuration, native Steam
connection, TCP/UDP/HTTP, denied unauthenticated configuration requests,
AI cache, preserved original fixtures and two real manager cycles per mode.
Real player joins, public routing, external content and sustained traffic
load require separate deployment validation.

Sources:

- [AssettoServer source](https://github.com/compujuckel/AssettoServer/tree/28ee0bbc33447a21e8049cb41d412340113b5ee1)
- [AssettoServer setup](https://assettoserver.org/docs/next/intro/)
- [Steam authentication](https://assettoserver.org/docs/misc/steam-auth/)
