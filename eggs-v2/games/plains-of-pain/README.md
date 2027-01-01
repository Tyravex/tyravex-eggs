# Plains of Pain

Minimum Tyravex Panel: **1.0.0-rc.53**
Minimum agent: **0.5.0-rc.42**

Original native Linux amd64 recipe for Steam App **2227360**, public branch.
The installed build **27790895** is newer than the metadata API snapshot
26641755; the installed Steam manifest is the acceptance authority. ELF64
PlainsOfPain.x86_64 SHA-256:
ae532b760121fb2d4141db6be425f433a56ee5a2c83d6a4d503c36d9a5361a13.
No Wine, Proton or vendor launcher scripts are executed. Vendor notices and
the supplied banner are preserved.

## Resources and network

Default **3 GiB RAM / 2 GiB disk**, with additional world and backup headroom.
The reviewed server payload contains 308 files / 741,017,154 bytes. Two
native probes observed approximately 1.58 GB then 1.09 GB current memory,
with peaks of 1.61 GB and 1.12 GB respectively. These empty-server results
do not establish player capacity or capacity for larger worlds.

Two adjacent allocated UDP ports provide game and query sockets. The primary
cannot exceed 65534. Both listeners and an A2S response with the configured
server name were verified. No public TCP or administration endpoint is
published. Keep Steam authentication and vendor security intact.
Public routing and authenticated game-client joins remain deployment checks.

## World selection and private configuration

One Egg exposes world and difficulty options rather than duplicate recipes.
Blank WORLD_ID, WORLD_SEED and WORLD_SIZE retain valid owner values; first
installation uses world 1, seed 777 and size 11. Explicit WORLD_ID is 1 through
2147483647, WORLD_SEED 0 through 2147483647. WORLD_SIZE selects native
11/21/31/41/51 (S/M/L/XL/XXL); runtime tests used size 11.
DIFFICULTY selects 0 Tourist, 1 Rookies, 2 True Wastelander, 3 Veteran or
4 Overlord. MAX_PLAYERS accepts 1–16, without a capacity guarantee.

The current vendor manual recommends **mapId 1024**. Shipped example JSON
still uses 768; it is not blindly copied. An existing older map is rejected,
not silently reset. Plan a backed-up world migration separately.

SERVER_NAME accepts up to 64 ASCII letters, digits, spaces or ._()-,
starting with a letter or digit. Optional JOIN_PASSWORD accepts 12–64 ASCII
letters, digits or ._~+/-. It is stored in private mode-0600
configs/tyravex.json, absent from native process arguments and reviewed logs.
Unrelated owner JSON and safe relative userdir/namespace values are retained.
Panel-owned game/query ports are reapplied before every launch. Native ttr
is forced to zero; scheduled restarts belong to the panel.

Bounded atomic descriptor-based writes reject links, special files, oversized
input, malformed/non-object JSON, case-folded duplicate keys, nonfinite
numbers, invalid world values and path traversal. The data directory is
created before native logging to avoid the vendor's initial missing-directory
exception. Tyravex reads only save metadata and headers, never deserializes
the native binary world/profile format.

## Lifecycle and backups

Console is **output only**; optional vendor -cc input has not been validated.
Normal Stop sends **SIGINT**, allows 60 seconds and requires native exit
**0** without OOM. Two native probes and two actual-agent cycles check
positive A2S, assigned UDP, private configuration, world/profile files,
owner-data retention and clean stops. Headless shader warnings are not
proof of failure or successful player connectivity.

Back up the **entire stopped service**, especially configs/tyravex.json and
its configured userdir (default data/tyravex). Existing worlds are retained
when another world is selected. Authenticated joins, pending player-state
flush, mods, public discovery/routing and load capacity remain deployment tests.

References: the installed publisher Documentation.pdf (updated 2026-08-30)
and [publisher dedicated-server announcement](https://steamcommunity.com/app/2218970/discussions/0/4336482437895967889/).
Implementation is original Tyravex code.
