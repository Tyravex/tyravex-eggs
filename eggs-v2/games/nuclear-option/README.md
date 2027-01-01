# Nuclear Option

Minimum Tyravex Panel: **1.0.0-rc.48**; agent **0.5.0-rc.37** with
`service.steamcmd.nuclear-option.v1`. Native Linux amd64, also available through
Linux containers on Windows Docker Desktop. One Egg and one supplied banner.

## Reviewed server and resources

The original Tyravex adapter installs the public Linux dedicated-server depot:
Steam **App3930080**, reviewed build **27636054**, native version **0.35.4**.
The installed server-only payload contains 240 files / 1,291,010,485 bytes.
The native ELF64 launcher SHA-256 is
`61c388a1cd661a6230c857fd66de0cec86a1ec497d5f6df1b7f1d585263be19f`.
The installer selects Linux/public explicitly and checks the ELF64 signature.
Steam public builds may advance; these figures identify the tested build.

No client, Wine, Proton or music package is installed. No audio files were
present in the reviewed dedicated-server payload; audio output is disabled.
Retain the vendor EULA, THIRD_PARTY_LICENSES and Discord license notices.
No Pterodactyl code or downloaded setup script is executed.

Start with **2 GiB RAM / 4 GiB disk**, plus owner missions, telemetry and backup
headroom. Two empty native probes used approximately 371 MB. These measurements
do not establish capacity for active missions, AI or connected players.
FPS_LIMIT accepts 10–60, default30; MAX_PLAYERS accepts 1–16, default8.

## Configuration and assigned network

The panel reserves adjacent **UDP7777 game / UDP7778 query** allocations by
default. Acceptance uses32580/32581. Both port override objects are reapplied
from the allocation at every start. The private file
`project/DedicatedServerConfig.json` is mode0600 and is referenced by the fixed
`-DedicatedServer` argument. Joining credentials are never passed in argv.

Public listing defaults off. Optional JOIN_PASSWORD accepts12–64 ASCII letters,
digits or `._~+/-`; empty means no joining password. An allocated network port is
not made private merely by disabling public listing.

Configuration writes are bounded and atomic. Symlinks, special files, oversized
content, duplicate case-insensitive JSON keys, malformed JSON and nonfinite
numbers fail closed. Managed mission, telemetry and XDG directories are opened
relative to verified directory descriptors without following symlinks.

Existing owner mission rotation, staff lists, ban paths, timing and unknown
settings are retained. The initial rotation contains three stock missions:
Escalation, Terminal Control and Cold Front. These are configuration choices
within one Egg. Custom missions belong under `project/missions`. Telemetry
defaults off and its managed output path stays under `project/telemetry`.
The server waits for players before loading the next mission by default.

## Console, lifecycle and backups

Console is **output only**. The optional native remote-command interface is not
enabled, and its TCP7779 port is not published. Do not promise stdin commands
that this native build does not process.

Normal Stop sends **SIGINT**, allows60seconds and does not implicitly Kill.
Release acceptance requires native exit0 without OOM in two real agent-manager
cycles. Owner files, ban markers and timing changes must survive restart.
Back up the entire stopped service. This is a mission-based dedicated server;
the adapter does not claim a persistent open-world simulation or verified live
mission snapshot.

## Acceptance evidence and limits

Manual probes verified native Steam login, waiting-for-players readiness,
private configuration, a query UDP socket on the assigned port, retained owner
state and two SIGINT exit0/noOOM cycles. Real-manager acceptance additionally
tests the actual installation/start/stop pipeline before publication.

The reviewed build did **not** answer the local A2S_INFO probes, and a direct
game UDP listener was not confirmed. These are explicit unverified checks,
not inferred successes from a log line. The recipe does not expose an A2S
readiness probe or a remote-command endpoint. Authenticated player joins,
public routing/discovery, active missions and player/AI capacity require
deployment testing with an authorized game client.

Sources: [official dedicated-server guide](https://github.com/Shockfront-Studios/Nuclear-Option-Server-Tools/blob/main/DedicatedServerGuide.md),
[official server commands](https://github.com/Shockfront-Studios/Nuclear-Option-Server-Tools/blob/main/ServerCommands/Readme.md).
