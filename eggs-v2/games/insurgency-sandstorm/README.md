# Insurgency: Sandstorm

Minimum Tyravex Panel: **1.0.0-rc.41**; agent **0.5.0-rc.30** and
`service.steamcmd.insurgency-sandstorm.v1`. Native Linux amd64 containers,
including Linux containers on Windows Docker Desktop. No Wine or Proton.
Original Tyravex implementation; no third-party Egg code or proprietary
server binaries redistributed. Preserve vendor notices and game terms.

## Installation, profile and network

Anonymous official Steam dedicated-server App **581330**, explicitly stable
`public` Linux branch. This is not game-client App581320. Verify the ELF64
`Insurgency/Binaries/Linux/InsurgencyServer-Linux-Shipping` binary; invoke it
directly without an unreviewed download/launch script. Reserve **2048 MiB RAM
/8192 MiB disk** plus content and backup headroom. These empty-server minimums
are not production player-load guarantees. Back up files before Steam validation.

The first profile is stock **Farmhouse /Checkpoint Security**, 1–8 human
slots. Map/mode variants belong to this Egg once verified, not separate Eggs.
No mods, client payload or third-party content is installed automatically.
Two adjacent authoritative **UDP** allocations are required: gameplay
**27102**, query **27103** by default. `-Port` and `-QueryPort` explicitly
override vendor defaults; configure firewall/NAT for both. The allocation
group is bounded at65534 so the query port never wraps beyond65535.

Name is written to INI, not interpolated into Unreal command-line text.
The A2S query verifies the actual game, map, name and human slot count.
An SDK internal MaxPlayerCount field can differ; it is not acceptance evidence.
Vendor/Steam connectivity remains necessary. Authenticated game-client joins,
public routing/listing and production player load remain deployment checks.
No GSLT or game-stats token is provided by this initial reviewed profile.

## Private configuration and deliberate limits

Descriptor-anchored, bounded128 KiB atomic transforms manage Game.ini and
Engine.ini under `Insurgency/Saved/Config/LinuxServer`, preserving other owner
gameplay sections. Edit these INI files only while stopped: Unreal writes
its loaded configuration during shutdown and can overwrite live file edits.
Symlinks, FIFOs, duplicate/case-duplicate sections/keys,
inherited defaults and malformed/oversized input are rejected. Repeated
Unreal `+Array` keys are deliberately rejected instead of losing owner entries;
advanced array configuration needs a separately reviewed lossless parser.

RCON and voice remain disabled. A stale RCON password and listen port are
removed. This is an output-only console profile, not a remote shell. Backend
SDK categories can print session context; fixed trusted logging overrides
disable LogPros/Redstone/voice diagnostics in Engine.ini and launch args.
Other native engine/game errors remain visible. Do not remove these privacy
controls to troubleshoot with production credentials. Join passwords and
remote management require a separately reviewed credential/logging path.

Normal Stop sends **SIGTERM**, allows native match/world cleanup and verifies
exit143 with no OOM or forced kill. This is an ephemeral-match cleanup claim,
not persistent-world save recovery. SIGINT probes intermittently crashed during SDK teardown, including with
voice disabled; SIGINT is not the selected normal-stop signal. No system-wide changes, elevated
container permissions or public RCON listener are required.

## Review sources

- [Official server guide](https://mod.io/g/insurgencysandstorm/r/server-admin-guide)
- [Dedicated-server application](https://steamdb.info/app/581330/)
- [Vendor log-category discussion](https://steamcommunity.com/app/581320/discussions/0/567048404944986771/)

Publication requires fresh real-manager installation and two observed start/
stop cycles, actual game/query UDP listeners, A2S human slots, SDK context
absence, owner-field persistence and reapplication of managed configuration.
