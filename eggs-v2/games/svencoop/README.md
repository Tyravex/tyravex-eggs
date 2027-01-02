# Sven Co-op

Minimum Tyravex Panel: **1.0.0-rc.72**. Requires agent **0.5.0-rc.62** with capability `service.steamcmd.svencoop.v1`.

## Installation and ownership

The agent builds a native Linux amd64 environment from the reviewed Sven Co-op 5.26 dedicated server (Steam App 276060, build 16648738). Both depot manifests and each selected file are pinned. Installation uses the reviewed server-only file list instead of a full Steam application download. The original publisher notices and download-tool license/source are retained. No Pterodactyl code is copied.

Audio and music are excluded. The code-only `svencoop/cl_dlls/client.dll` is required for the game's unchanged client CRC check; it is not executed. Clients need their own official Sven Co-op installation. File upload/download is disabled initially; custom maps and their assets need an administrator's separate review. This first release starts the accepted `stadium4` map; other maps, external SQL integrations and third-party scripts are not certified by these tests.

## Configuration and network

- Linux containers on amd64; no Wine. RAM: 2048 MiB; persistent storage: 8192 MiB.
- One panel-assigned gameplay/query UDP port; TCP RCON and a public administration listener are not enabled.
- `MAX_PLAYERS`: 2?32, default 8. Owner configuration is in `svencoop/server.cfg`.
- The private terminal accepts server commands, including normal `quit`; a restart keeps owner configuration and service files.
- Anonymous distribution download does not disable Steam authentication. Steam Game ID 225840 and VAC remain enabled. Internet access to Steam is required.
- Maintained Ubuntu 24.04 32-bit cURL takes precedence over the bundled library; vendor binaries remain intact.

A fresh installation refuses an unrelated existing project. Identified reinstalls retain owner configuration/maps/addons, reject unexpected symbolic links and special files, verify the runtime inventory and restore the old project if receipt publication fails. The reviewed SDL library alias is recreated inside the managed project only.

## Acceptance limits

Two native cycles passed map startup, UDP A2S, Steam/VAC readiness and terminal `quit` with exit 0 and no OOM. Publication additionally requires real agent-manager installation/start/stop/restart, file preservation and isolation regressions. These checks do not prove authenticated player joining, internet routing, gameplay performance, arbitrary maps or third-party add-ons.

Official references: [installation](https://wiki.svencoop.com/Running_a_server/Installation), [starting a server](https://wiki.svencoop.com/Starting_a_server).
