# Puck

Minimum Tyravex Panel: **1.0.0-rc.39**; agent **0.5.0-rc.28** and
`service.steamcmd.puck.v1`. Native Linux amd64 containers, including Linux
containers on Windows Docker Desktop. No Wine or Proton. Original Tyravex
implementation; no third-party Egg code or proprietary binaries redistributed.
Keep the official vendor notices and review the game/server terms.

## Stock installation and allocation

Anonymous official Steam App **3481440**, explicitly stable `public` Linux
branch. Verify the native ELF `Puck` executable. The reviewed public build
uses **TCP and UDP on the same assigned port**, normally **30609**. Older
7777/7778-only examples do not describe the tested build. Reserve both
protocols as one atomic allocation group; configure firewall/NAT explicitly.
The vendor tries UPnP discovery; no mapping was observed inside the isolated
Docker bridge. Do not rely on that attempt for public routing or isolation.

Reserve **512 MiB RAM /1024 MiB disk** plus match/data/backup headroom.
This empty-server minimum is not a production load guarantee. The native
application uses the matching libraries from its own distribution. No
remote setup script is executed. Steam validation may update vendor files;
back up the service before reinstalling or validating.

## Configuration and deliberate first-profile limits

One Egg, currently the tested stock `public` game mode and default rink,
2–12 slots. Owner `tickRate`, approval policy and game-mode JSON survive.
The private bounded atomic `server_config.json` transform reapplies name,
allocation, slots and listing. Malformed JSON, duplicate/case-duplicate
keys, nonfinite numbers, oversized files, symlinks and FIFOs are rejected.
Mods and voice chat remain disabled until separately reviewed.

`PUBLIC=false` controls listing, **not access control**. A working Internet
connection to Steam and the vendor backend is required even for an unlisted
server. Use network restrictions for private deployments. The upstream
application prints configuration verbatim. This first profile therefore
has **no join-password option** and clears an owner password before startup,
rather than risking disclosure in the console/native logs. Password support
needs a reviewed protected logging path, not a hidden default credential.

The launcher uses `--musicPath /app/.puck-no-music`, an initially empty
private service-volume directory. No audio, songs or client music downloads
are provided. The server package contains only small music metadata records;
this profile does not select their library. No music playback is tested.

## Lifecycle and acceptance

Console output only: the native process does not handle operator stdin.
Normal Stop sends **SIGINT**, waits up to45 seconds and checks raw exit0
without OOM/forced SIGKILL. Observed logs close the TCP listener and cancel
the empty match. This is not a claim of persistent campaign/world saving.

Fresh installation through the real agent manager must pass two starts,
both actual all-interface TCP/UDP listeners, empty-library selection,
private configuration modes, correction of edited allocation fields and
owner-file/rule persistence. Actual authenticated client joins, vendor
availability changes, public routing, match recording recovery and player
load remain deployment tests.

Sources: [official Puck](https://store.steampowered.com/app/2994020/Puck/),
official Steam App3481440 metadata, and the downloaded native distribution's
launcher/configuration. Current port claims are backed by actual listeners.

Fresh manager acceptance: **43.40s**, **223,881,776 measured network bytes**,
two all-interface TCP/UDP and owner-persistence cycles, two native SIGINT
exits0/noOOM. No authenticated game-client join or player-load claim.
