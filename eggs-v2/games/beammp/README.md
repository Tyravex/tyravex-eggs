# BeamMP Server

Minimum Tyravex Panel: **1.0.0-rc.16**. Agent installer capabilities are also required.

Original Tyravex recipe for the official, unmodified **BeamMP 3.9.3 Ubuntu 24.04 x86_64** server. This is the multiplayer server for **BeamNG.drive**, distinct from KissMP. Requires a matching updated Linux amd64 agent with `service.native-archive.beammp.v1`.

## Installation and networking

The compiled installer downloads one official ELF64 artifact, checks its exact size and SHA-256, rejects alternate architectures/paths and atomically installs it into an empty project. No downloaded installer script is executed. TCP and UDP share the allocated game-port number (default 30814); both allocations are required. Installation does not start a service automatically.

## Configuration and credentials

- Private, unlisted mode is the default. Official BeamMP permits a placeholder key for private testing.
- Public discovery requires the owner's UUID-shaped key from https://keymaster.beammp.com/. One key belongs to one active server. Public authentication is still performed by BeamMP; syntax validation does not validate ownership or entitlement.
- Keep keys in the protected panel variable `AUTH_KEY`, never in support requests or command arguments. To clear a stored key, use the separate remove action.
- The editable `project/ServerConfig.toml` stores map and owner settings. At each start the launcher makes a bounded protected copy in `/app/.native-beammp/ServerConfig.toml` (0600), outside the file-browser project root. BeamMP writes its effective configuration, including its key, only there.
- The allocation, name, slots, vehicles, resource path and private/public mode have managed overrides. The CLI port has final precedence. Keep map/mod/resource changes in the owner configuration and `Resources/`.

## Lifecycle and acceptance

Console input is sent to the BeamMP application, not a shell. Normal stop uses the fixed `exit` command and waits for completion; a timeout never automatically kills the server. The runtime init forwards signals and reaps children. A reviewed persistent Docker TTY survives client detachment; a small original supervisor closes only the child input pipe after exit, allowing BeamMP to finish naturally.

Acceptance must cover real installation, both protocol listeners, effective allocation/settings, the application `version` response, protected key-file permissions, owner data retained across normal stop/restart and final resource cleanup. Player joins, vehicle synchronisation and public discovery need separate client/target-network acceptance and are not implied by socket readiness.

## Upstream references

- https://github.com/BeamMP/BeamMP-Server/releases/tag/v3.9.3
- https://docs.beammp.dev/en/server-owners/manual.html
- https://docs.beammp.dev/en/server-owners/authkey.html

The server binary and BeamNG.drive remain subject to their own vendor terms. The supplied banner is copied unchanged from the owner's artwork folder. This Egg and installer are original Tyravex code, not copied from a Pterodactyl installer.
