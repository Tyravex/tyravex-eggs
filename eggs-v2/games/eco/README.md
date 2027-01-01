# Eco

Minimum Tyravex Panel: **1.0.0-rc.60**

Minimum Tyravex Agent: **0.5.0-rc.49**

This original native Linux amd64 Egg installs official Steam App 739590,
anonymous public branch. The reviewed public build is 27573072, version
0.14.3.3 beta release-1139, Linux depot 739595 / manifest 1072418497405817618.
The dedicated payload has 2,950 files / 460,719,118 installed bytes. EcoServer
is a self-contained .NET 10 ELF64 executable, 376,208,870 bytes, SHA-256
450b570502a02d83fb179bd88e0d318a466f0d11a7c0eacecb932f251dcb4c54.
No vendor install.sh or terminal wrapper is executed. The supplied banner is
unchanged. Vendor dependency notices remain in the official distribution.

## Runtime and ports

Defaults are 8 GiB RAM / 8 GiB disk, plus world/update/backup headroom. The
configurable 1–32 slots do not certify player capacity. Start with the vendor's
built-in Small world; owner WorldGenerator.eco remains untouched. Reviewed
startup requires libgdiplus 6.1 and more than 256 native threads. Only Eco uses
the additional reviewed image layer and a bounded 512-process/thread limit.
All other recipes retain their existing resource bounds. DOTNET_PROCESSOR_COUNT
is bounded to avoid sizing thread pools from the entire Docker host.

The primary allocation is UDP gameplay, 1024–65534. Web traffic uses TCP at
primary + 1. Both must be available in the node's pool. RCON is disabled, including
its password, and UPnP is off. The legacy Steam query setting is disabled and no
query port is published: the tested build did not answer A2S. Readiness is checked
through the native /info HTTP endpoint plus the native game listener, not a
fabricated Steam response. The public web interface is part of Eco; do not expose
administrative reverse proxies without their own authorization review.

## Owner authentication

Online mode is the default and requires the service owner's own SLG server token.
Generate it under Server Authentication at https://play.eco/account and save it
as SLG_TOKEN. This is separate from the Steam download login, which is anonymous.
Never put credentials into the Egg, banner repository or issue reports.
The panel encrypts stored secrets; the agent delivers a private environment file
to Docker. Eco requires its native token argument, constructed inside the service
container rather than the host CLI request. Service owners and trusted host
administrators can inspect their own process/environment; masking is not secret
isolation from those administrators. Literal and URL-encoded configured secrets
are redacted from relayed output; oversized lines are omitted as a whole.

LAN_ONLY=true explicitly selects the vendor-supported offline mode. It is not a
fallback after authentication failure. Offline mode cannot join the public server
list, and online clients cannot join an offline server. ADVERTISE_ONLINE separately
controls listing for authenticated online operation. No account password or host
operator token is shared with services. Native offline operation is tested; owner
SLG login and authenticated online client joins require deployment validation.

## Configuration and saves

SERVER_NAME and JOIN_PASSWORD are bounded strings. MAX_PLAYERS is 1–32;
WORLD_NAME is a bounded ASCII save stem, initially Game. Selecting another stem
does not delete another world. Configs/Network.eco and Storage.eco receive assigned
ports, limits and storage paths on each start. Unmanaged owner fields remain.
Duplicate JSON keys, malformed or non-finite numbers, excessive nesting, oversized
files, symlinks, FIFOs and non-regular managed files fail before native execution.
The owner config directory cannot escape its volume through a symlink.

Normal Stop forwards SIGTERM to Eco and waits for world saving; SIGINT is also
translated to SIGTERM by the trusted supervisor. Vendor direct SIGINT semantics
are an immediate stop without guaranteed save. Kill is never a successful normal
save. Console input is unavailable. Back up the entire stopped service volume,
including project/Configs, project/Storage, the hidden native home, machine identity
and .NET extraction directory. Preserve native .eco and matching SQLite files
together. A copy taken while running is not certified consistent.

## Acceptance scope

Direct native offline tests cover three starts, actual /info version/password and
web-port fields, UDP gameplay, saved worlds and normal SIGTERM exit 0 without OOM.
A2S timeout is retained as a negative result. Initial 256-thread and missing native
library failures are retained; they are not counted as successful installations.
The final exact-source real-manager test passed in 559.08 seconds: official
installation, two HTTP-ready start/save/restart cycles, private file checks, stopped
SQLite quick_check and allocation reapplication. Both normal stops exited 0 without
OOM or forced kill. Closed catalog and full host regression gates also passed. Online owner authentication, player joins, public routing,
mods and sustained player load remain deployment checks.

[Linux server guide](https://wiki.play.eco/en/Server_on_Linux),
[network configuration](https://wiki.play.eco/en/Server_Configuration/Network.eco),
[Eco Web API](https://docs.play.eco/api/remote/web/introduction.html), and
[vendor authentication guidance](https://steamcommunity.com/app/382310/discussions/10/4701287772393058894/).
