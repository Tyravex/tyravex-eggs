# Mordhau

Minimum Tyravex Panel: **1.0.0-rc.50**; agent **0.5.0-rc.39** with
`service.steamcmd.mordhau.v1`. Native Linux amd64, including Linux containers
on Windows Docker Desktop. One Egg contains three reviewed stock startup maps.

## Distribution and resource limits

The original Tyravex installer uses anonymous Steam **App 629800**, ordinary
public-branch installation syntax and a mandatory Linux ELF64 header check.
Reviewed build **16147292** contains **122 files / 5,520,680,514 bytes**.
The native binary `Mordhau/Binaries/Linux/MordhauServer-Linux-Shipping` has SHA-256
`e6193acda23b9740da040f5ca763c002e053fca0b0491583a4de5efb09234276`.
Steam builds can change; these figures identify the tested distribution.

An initial request combining forced-Linux and explicit `-beta public` options
failed with Steam's missing-configuration error. The successful ordinary
`+app_update 629800 validate` syntax is used by this installer. The test did not
isolate which of the two removed options caused that failure.

No Wine, Proton, game client or separate music package is installed. No audio
files were found in the reviewed dedicated-server depot. Audio output is
disabled. Vendor launcher scripts are not executed or copied into Tyravex.
Retain all notices supplied by the dedicated-server vendor.

Start with **4 GiB RAM / 8 GiB disk**, plus owner data and backup headroom.
Empty-server native probes peaked near **1.37 GB**; that does not establish
capacity under player load. Slots are limited to **1–16**, default 8, and
MAX_TICK_RATE to **20–60**, default 30.

## Maps and assigned networking

STARTUP_MAP selects `FFA_ThePit`, `TDM_Camp` or `SKM_Grad`. Each loaded the expected
native map in an isolated probe. All belong to this single Egg. Owner
`MapRotation` arrays are retained; changing the startup map does not replace
an existing rotation.

The panel reserves three adjacent **UDP** allocations: primary game, beacon
(primary + 1), and query (primary + 2). The primary port cannot exceed 65533.
The launcher's port arguments always use those allocations rather than
user-editable environment values.

Real game and beacon listeners were verified at 32610/32611. The reviewed build
created its online GameSession but did **not** expose a confirmed query listener
at 32612 or answer A2S. The query allocation is reserved for the declared native
contract; it must not be presented as a verified player-count query. Public
discovery and authenticated joins need tests with an authorized game client.
Do not disable Steam/EOS authentication or substitute providers to bypass this.

## Private configuration and owner settings

SERVER_NAME accepts 1–64 ASCII letters, digits, spaces or `._()-` and must start
with a letter or digit. Optional JOIN_PASSWORD and ADMIN_PASSWORD accept
12–64 ASCII letters, digits or `._~+/-`. A blank joining password means no
joining password. A blank administrator value retains a valid private owner
password or generates a new private random value. There is no shared default.
Set an explicit strong administrator password if you need to use it in game.

Credentials remain in `Mordhau/Saved/Config/LinuxServer/Game.ini`, mode 0600,
outside process arguments and diagnostic output. Engine.ini contains the
managed tick-rate setting. Native file creation uses a private umask.
Bounded, descriptor-anchored atomic writes reject symlinks, special files,
oversized content, malformed sections, duplicate or misplaced managed fields,
array directives applied to managed scalars and control characters.

Unrelated owner comments, repeated Unreal array entries, map rotations and
moderation rules are retained. Only compiled panel-managed scalars are replaced.
Change configuration while stopped. No web administration or RCON endpoint is
published.

## Lifecycle, backups and test limits

Console is **output only**. Normal Stop sends **SIGINT**, allows up to 120 seconds
and does not implicitly Kill. The reviewed native engine performs cleanup and
returns **130**, not 0. Acceptance requires native cleanup messages, no crash
signal and no OOM; numeric 130 alone is insufficient.

Back up the **entire stopped service**, especially `Mordhau/Saved`, private
configuration and owner files. Three stock-map probes and two actual-agent
start/stop cycles verify native lifecycle and retained owner configuration.
They do not prove flushing a live player's pending actions.

Authenticated player joins, public listing, administrator operations, mods,
live-player state persistence and load capacity remain deployment checks.
Do not describe the unverified A2S query or an input console as working features.
The supplied native Mordhau banner is preserved unchanged; the separate
Wine-labelled banner is excluded from this native-only Egg.

References: [community dedicated-server guide](https://mordhaucommunity.org/docs/en/dedicated-server-guide/),
[Steam dedicated-server metadata](https://steamdb.info/app/629800/config/).
Implementation is original Tyravex code; no third-party Egg scripts are copied.
