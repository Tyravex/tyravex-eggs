# Longvinter

Minimum Tyravex Panel: **1.0.0-rc.49**; agent **0.5.0-rc.38** with
`service.steamcmd.longvinter.v1`. Native Linux amd64, including Linux containers
on Windows Docker Desktop. One Egg, PvP/PvE/co-op settings and one supplied banner.

## Reviewed native server

The original Tyravex adapter installs Steam **App1639880**, Linux/public.
Reviewed build **27764265** contains138files / **1,898,455,790 bytes**.
The native ELF64 server is
`Longvinter/Binaries/Linux/LongvinterServer-Linux-Shipping`, SHA-256
`e09f255156388673667c59eec7297ed0eb1bfe7dee85fe3c6e9a1af95efd9c03`.
Steam builds can advance; these figures identify the tested build.

The vendor deprecated its old server Git repository and moved distribution to
Steam. The installer selects Linux/public explicitly and validates the ELF64
header. No Wine, Proton, game client or separate music package is installed.
No audio files were present in the reviewed dedicated-server depot. Audio output
is disabled. Vendor scripts are not executed or copied into Tyravex source.
Retain all vendor notices supplied with the dedicated-server distribution.

Start with **4 GiB RAM / 4 GiB disk**, plus world and backup headroom.
A 2GiB container hit OOM during the initial native probe; this is retained as a
failed test. Successful empty-server probes used approximately2.73GB.
These measurements do not guarantee capacity for a particular player count.
MAX_PLAYERS accepts1–16, default8. SERVER_MODE selects `pvp`, `pve` or `coop`.
Co-op sets native cooperative play on and PvP off; all variants share one Egg.

## Assigned port and private settings

The current native build was observed listening on its assigned **UDP game
port**, default7777; acceptance uses32590. Both native GamePort and Port arguments
receive the same panel allocation. An owner cannot change the published port
through INI settings. No additional Steam query, web-admin or RCON port is
published without a verified need. A2S replies and public discovery were not
verified; no public-listing switch is offered.

SERVER_NAME accepts1–64 ASCII letters, digits, spaces or `._()-` and must begin
with a letter/digit. Optional JOIN_PASSWORD accepts12–64 ASCII letters/digits.
Empty means no joining password: set one when restricting player access.
Credentials stay in private configuration, never process arguments.

Optional ADMIN_EOS_ID accepts32hexadecimal characters chosen by the owner.
The native legacy field is named AdminSteamID, but this configuration accepts
the current EOS identifier rather than a numeric Steam64 ID. No administrator
identifier is supplied by default. Actual authenticated administrator operations
require an authorized game-client deployment test.

## INI restoration and owner data

Native shutdown removes some generated INI files. Merely writing Game.ini once
does not support reliable restart. The launcher therefore:

- restores Game.ini from Game.ini.backup when needed;
- retains the service's vendor/owner Engine.ini bytes privately under
  `project/.tyravex-longvinter/Engine.ini.backup`;
- restores Engine.ini before native startup, avoiding the observed EOS platform
  initialization failure after the file was removed;
- reapplies panel-managed identity, joining password, slots, mode and admin ID;
- disables native daily restart with RestartTime24h=-1, leaving scheduling to
  the panel.

Engine.ini integration data comes from that service's installed vendor files.
It is **not embedded in the Egg, panel source, command arguments or diagnostics**.
The launcher does not disable TLS verification or invent replacement credentials.

Game.ini, its backup, Engine.ini and its private backup are written atomically
as mode0600. Directory access is descriptor-anchored and rejects symlinks.
Special files, oversized content, malformed sections, duplicate or misplaced
managed keys and control characters fail closed. Unrelated owner comments,
Unreal array directives and gameplay rules are preserved.

Edit settings while the server is stopped. Preserve the private Engine.ini
backup and native Game.ini.backup. If both engine copies are absent, startup
fails clearly; restore the service's configuration rather than inserting
unreviewed integration values.

## Stop, backups and acceptance limits

Console is output only; no native stdin/RCON command support is claimed.
Normal Stop sends **SIGINT**, allows60seconds and does not implicitly Kill.
This build performs native engine/module cleanup and then returns **130**.
It must not be reported as exit0 or accepted solely from the numeric code:
acceptance also requires the native cleanup messages and no OOM.

Back up the entire stopped service, including `Longvinter/Saved`, all native
configuration backups, `.tyravex-longvinter` and owner files. Nine nonempty
Unreal GVAS saves and an owner marker were retained and reloaded across two
corrected native cycles. This is not proof of flushing a real player's pending
inventory/world actions; that remains a deployment check.

Rejected probes document both the insufficient2GiB limit and the EOS failure
when Engine.ini was missing. Release acceptance additionally exercises the
actual agent installation and two start/stop cycles. Known upstream font,
Discord-rich-presence and external-API warnings are recorded separately.
Authenticated joins, public routing/listing, admin grants, mods and player-load
capacity require further testing with an authorized game client.

Sources: [official server repository notice](https://github.com/Uuvana-Studios/longvinter-linux-server),
[official Linux guide](https://wiki.longvinter.com/server/linux),
[official settings reference](https://wiki.longvinter.com/server/configuration).
