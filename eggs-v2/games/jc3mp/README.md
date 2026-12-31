# Just Cause 3 Multiplayer dedicated server

Minimum Tyravex Panel: **1.0.0-rc.46**; agent **0.5.0-rc.35** and
`service.steamcmd.jc3mp.v1`. Native Linux amd64 containers, including Linux
containers on Windows Docker Desktop. No Wine or Proton.

## Reviewed native server

One Egg installs the official anonymous public Linux Steam **app619960**.
The reviewed public build is **24903375**. Its native ELF64 Server and packages
occupy355,877,366 bytes across291 files. SDK64 Steam libraries and bundled
libnode.so.147 resolve before startup; the old root SDK32 must not shadow them.
The Egg does not redistribute the Steam payload. Retain the supplied EULA.txt
and third_party_licenses.txt. The Tyravex adapter is original, not copied from
Pterodactyl. Official Steam updates are validated at installation time.

Start with **512 MiB RAM /2 GiB disk**, plus custom-package and backup headroom.
This covers an empty-server acceptance test, not a player-load guarantee.

## Network and private configuration

Default allocations are **UDP4200** gameplay, **UDP4201** Steam query and
**TCP4203** client-package downloads. All three are required; the primary port
may be at most65532. The panel reserves offsets0,1,3 and reapplies them at
every start. The vendor's steamPort field is primary+2 but is unused by this
reviewed native runtime; no unused fourth port is published.

Public listing defaults off. Unlisted does not mean inaccessible. Optionally
set JOIN_PASSWORD to12–64 ASCII letters, digits or `._~+/-`. It is stored in
private mode0600 config.json, never in argv or printed logs. The launcher
uses a private umask and bounded atomic configuration writes, rejecting
symlinks, special files, duplicate case-insensitive keys, nonfinite JSON,
control-character names, invalid capacity and unassigned ports.

SERVER_NAME accepts up to64 UTF-8 bytes; MAX_PLAYERS1–32;
MAX_TICK_RATE10–60(default30). Other owner JSON settings, including description,
are retained. Local-logo upload is forced off, independently of the Egg's panel
artwork; no owner file is sent to a vendor banner endpoint.

Allow outbound official Steam connectivity. Native Steam connection, all actual
listeners, the HTTP package endpoint and native console responses are checked.
The current build did not answer A2S_INFO during acceptance despite a bound
query socket, so A2S readiness is explicitly **not claimed**. Test public
discovery and real client joins in the deployment.

## Packages, console and backups

With no owner packages, the bundled chat, freeroam and spawn-menu examples load.
Adding any package directory under `packages/` replaces this fallback set;
copy every wanted example before adding custom packages. The shared libraries
and native package ABI must match the installed server. Do not copy arbitrary
old binary modules. The stock freeroam package is not a persistent saved world.
Back up the complete stopped service, including config.json and owner packages.

Console `perf` or `stats` reports real server performance. `quit` and `exit`
use a stable supervised child input pipe. Normal Stop sends native quit and
then EOF so the native console thread can finish. No shell is exposed and no
implicit Kill occurs. Two actual agent-manager cycles verified normal exit0,
no OOM, private configuration, owner-file and description preservation,
game/query/HTTP listeners and real perf output. Signal shutdown is additionally
tested against a separate child-process fixture.

Early rejected probes used SDK32, no outbound network, or direct transient
stdin. They are retained as failure evidence and are not release acceptance.
Authenticated client joins, public listing, custom packages, real-world
persistence and loaded-server capacity remain deployment checks.

Sources: [official Linux setup](https://just-cause.mp/docs/hosting/linux-server-setup),
[configuration](https://just-cause.mp/docs/hosting/server-configuration) and
[server packages](https://just-cause.mp/docs/developing/server-packages).
