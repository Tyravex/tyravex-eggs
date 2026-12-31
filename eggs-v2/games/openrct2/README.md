# OpenRCT2 dedicated parks

Minimum Tyravex Panel: **1.0.0-rc.44**; agent **0.5.0-rc.33** and
`service.native-archive.openrct2.v1`. Native Linux amd64 containers, including
Linux containers on Windows Docker Desktop. No Wine or Proton.

## Pinned headless build

The agent builds official **OpenRCT2 0.5.8** source:
31,488,389 bytes, SHA-256
`5a62a2e18f04603ced27b8f12453e7af23a190f6e4a4e715042808d2eb3eafd6`.
The fixed CMake build is serial, headless and has scripting, version checking,
Discord RPC, OpenMusic, OpenSFX, replay and title-sequence downloads disabled.
Official object definitions v1.8.1 are separately pinned:
11,207,613 bytes, SHA-256
`3252a55634db940ebca1df6c8e1f34eb53784d77d8ed99d668f4613196540c4f`.
Nested object packages contain JSON and image tables, not audio.
No original RCT game installer, arbitrary catalog build command or upstream
shell downloader is executed. Compilers stay out of service runtime containers.
Corresponding engine source, GPL notices and object CC-BY attribution accompany
the image. This repository contains original Tyravex adapters, not copied Egg code.

The initial source build takes several minutes; subsequent services reuse it.
Reserve **1024 MiB RAM /1024 MiB disk** plus park and backup headroom.
These are small-park acceptance limits, not a loaded-server capacity guarantee.

## Park files and lifecycle

A small upstream test fixture (`small_park_with_ferris_wheel.sv6`) seeds first
start without original game assets. It is an example, not a custom commercial
scenario. Normal stopping saves `userdata/save/managed.park` before quitting.
Subsequent starts prefer this park. Upload a compatible own park to that path
while stopped, after making a backup. An invalid existing park fails visibly;
the launcher never silently falls back to the seed and loses owner progress.
The complete userdata directory contains parks, permissions and configuration
and belongs in protected backups.

Console input is native application input, not a shell. The adapter owns a
real PTY with known dimensions, translating panel newlines for the native REPL.
Normal Stop and quit/exit/close require both a fresh regular-file save and the
application acknowledgement before quit. Save failure leaves the process alive
for operator recovery. Normal acceptance exits **0**, without OOM or forced kill.
Scripting plugins are intentionally disabled in this first reviewed profile.
Submit the next command after its response: the upstream terminal editor flushes
pending keystrokes between prompts. Bulk pasted command batches are not supported.
Containers are created through the local Docker API with persistent stdin; each
panel command uses a separate attachment. Existing services are not recreated.

## Allocation and access

The panel assigns **TCP11753** by default and forces its port at each start.
The upstream internal LAN-discovery socket is not publicly allocated.
MAX_PLAYERS accepts1–16; pause while empty defaults on.
Public discovery defaults off; unlisted does not mean private.
Optional JOIN_PASSWORD accepts12–64 ASCII letters/digits or ._~+/-.
It is atomically written in mode0600 config.ini, outside argv/logs.
Other owner preferences are preserved, but ambiguous INI duplicates, multiline
continuations and links are rejected. Network version is **0.5.8-0**.

Acceptance covers real TCP server-info replies, required-password metadata,
fresh saves, reloading the saved park and two native exit0 cycles.
Authenticated client joins, large parks, public listing, firewall/NAT and loaded
player traffic remain deployment checks.

Sources: [official source release](https://github.com/OpenRCT2/OpenRCT2/releases/tag/v0.5.8),
[official object definitions](https://github.com/OpenRCT2/objects)
and [multiplayer reference](https://docs.openrct2.io/en/latest/playing/multiplayer/).
