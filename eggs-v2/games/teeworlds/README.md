# Teeworlds

Minimum Tyravex Panel: **1.0.0-rc.75**

One native Linux amd64 dedicated Egg for upstream 0.7.5. Deathmatch, Team Deathmatch, Capture the Flag, Last Man Standing and Last Team Standing use the same engine, not duplicate Eggs.

## Requirements and configuration

- Panel **1.0.0-rc.75** or newer and agent **0.5.0-rc.64**, advertising `service.native-archive.teeworlds.v1`.
- Native Linux amd64 Docker containers; Windows Docker Desktop may host Linux containers. No Wine.
- Initial allocation: 256 MiB RAM and 512 MiB persistent storage. The separately cached engine build/image also needs host space. This allocation is not a multiplayer capacity guarantee.
- One administrator-assigned UDP game port, suggested 8303. The private control socket is TCP on loopback inside the container only; never publish it as an external allocation.

`SERVER_NAME` is 1-64 safe ASCII characters. `MAX_PLAYERS` is 1-16 (default eight). `GAME_MODE` is `dm`, `tdm`, `ctf`, `lms` or `lts`. `MAP_NAME=auto` chooses `ctf1` for CTF and `dm1` otherwise; those are the only supplied maps. CTF rejects `dm1`. An optional private `JOIN_PASSWORD` is 12-31 characters using letters, digits or `._~+/-`. Secrets are not command arguments or log output.

The immutable runtime is compiled from source commit `4fc25a17fef3e6c2bf4d52b0421e0d69ecaa1e79`, with maps pinned to `1d3401a37a3334e311faf18a22aeff0e0ac9ee65`. A 919,346-byte, checksum-verified source-only ZIP contains 360 original UTF-8 build/code inputs and two original maps. The 362-file inventory expands to 3,220,739 bytes. Original code licenses, map attribution and source remain in the image. No full client archive or audio is fetched. A documented CMake packaging adjustment skips omitted client media; engine/authentication code is unchanged. Builds disable the client and dependency downloads and use two compiler jobs.

## Ownership and console

The panel owns the game port, name, slots, mode, map and joining password. They are restored on every start. The owner can edit `server.cfg` while stopped; only `sv_motd`, `sv_scorelimit`, `sv_timelimit`, `sv_warmup`, `sv_teambalance_time`, `sv_spamprotection`, `sv_vote_kick` and `sv_vote_spectate` are copied as bounded scalar preferences. Unknown lines remain in the owner's file but are not executed. Arbitrary `exec` and owner `autoexec.cfg` scripts are not startup inputs.

The application does not natively consume stdin. A fixed adapter sends panel console input through authenticated loopback ECON. The private credential remains in mode-0600 service state, separate from the player's joining password. Internal authentication/network settings, map changes and script execution cannot be modified through the console. `echo hello`, `status` and gameplay moderation commands are application input, never a host shell. `shutdown` and normal Stop perform stock graceful shutdown; Kill is a last resort.

Back up the entire stopped service volume, including private state outside `project`. Recognized reinstalls refresh only launcher metadata and preserve owner files; foreign nonempty projects and unsafe linked files are rejected.

## Security and acceptance boundaries

Upstream 0.7.5 fixes the pre-0.7.5 remote server crash [CVE-2020-12066](https://teeworlds.com/forum/viewtopic.php?id=14785). It still has known crafted-map and bundled-client advisories, including [CVE-2023-31518](https://ubuntu.com/security/CVE-2023-31518) and [CVE-2021-43518](https://ubuntu.com/security/CVE-2021-43518). This Egg does **not** claim to patch those upstream issues. It supplies no client, permits only two verified root-owned maps, excludes owner uploads from engine storage lookup, blocks console map/script overrides and keeps public master registration off. Do not treat it as an unrestricted custom-map/mod server. Console-chain memory-leak advisory CVE-2023-31517 also remains an upstream limitation; no generic vulnerability-free claim is made.

Native source-build, two ordinary engine cycles, private application console, allocated UDP, zero-exit shutdown, restart, identified reinstall and real Linux filesystem/package boundaries must pass before publication. These tests do not certify external client joining, internet reachability or sustained multiplayer load. Use a maintained matching client and validate the target node separately.

The supplied Tyravex banner is copied unchanged. No Pterodactyl code or Egg definition is included.
