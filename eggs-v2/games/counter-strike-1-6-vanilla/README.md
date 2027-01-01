# Counter-Strike 1.6 — Vanilla and ReHLDS

Minimum Tyravex Panel: **1.0.0-rc.66**

Minimum Tyravex Agent: **0.5.0-rc.55** for the ReHLDS profile.

One original Tyravex Egg supports two compatible application profiles:

- **Vanilla** keeps the existing current SteamCMD App 90 installation.
- **ReHLDS + ReGameDLL** installs pinned legacy server files and the reviewed
  ReHLDS 3.15.0.896 / ReGameDLL 5.30.0.814 overlay on native Linux amd64.
  The executable is a 32-bit Linux server using the maintained container's
  32-bit system libraries; Wine and Windows binaries are not used.

The original Egg 1.0.0 was added in panel RC.14. Egg 1.1.0 adds the ReHLDS
profile and requires RC.66. Its stable Egg key is retained. An earlier manifest
without profiles is still importable and remains Vanilla. A catalog update
does not convert existing files or select a different engine.

## Installation boundaries

ReHLDS requires an empty project on its first installation. Existing Vanilla
and unrecognized projects are rejected before replacement. Switching an
identified ReHLDS project back to Vanilla is also blocked before SteamCMD.
Use a separate service installation and a verified backup for an engine change.
The agent advertises `service.steamcmd.counter-strike-1-6.rehlds.v1` separately
from the original Vanilla capability. An old agent cannot accidentally accept
the new profile.

The locally built image pins App 90 legacy depots 4, 11 and 1 by manifest.
Only a compiled file list is downloaded anonymously through the official
DepotDownloader 3.4.0 framework distribution. Its original `LatestMajor`
runtime policy is used on pinned, maintained .NET 10.0.16 during image build.
The final game image does not include that .NET runtime. Download length and
SHA-256 are checked for the tool and overlays; Steam files are checked against
their manifest sizes and hashes. The local image retains exact corresponding
source archives and original vendor notices. Preserve those notices when
redistributing a built image. No Pterodactyl code or license is copied.

The filtered base includes `de_dust2`, server models/textures and configuration,
not an entire playable game client. Music, audio, client libraries, Reunion,
alternative authentication modules and arbitrary remote scripts are not
downloaded. Owners can upload other legally obtained server maps and addons.
The runtime preserves ordinary Steam authentication. Third-party addons are
owner-managed and are not certified by the base profile tests.

Reinstalling an already identified ReHLDS profile preserves owner configuration,
maps and addons while restoring pinned engine files. Preparation uses a staged
project and restores the previous project if committing the installation
receipt fails. Special files, symlinks, invalid receipts and insufficient disk
reserve are rejected. The startup guard checks the installed profile and
compiled engine identities; it does not silently execute an unknown replacement.

## Configuration and network

The panel owns one gameplay UDP allocation, identity-mapped to the server's
actual host port (default 27015). The compiled `-port` argument owns this value.
`MAX_PLAYERS` is editable only within 1–32. The initial map is `de_dust2`.
Use project `cstrike/server.cfg` and the file manager for other game settings.
RCON and remote asset downloads are disabled in the initial ReHLDS config;
no extra public administrative listener is allocated. Do not configure UPnP
or a separate unmanaged listener through an owner addon.

The SDK home and persistent machine identity are service-local. Logs and files
may contain owner secrets; do not share raw configuration or game logs publicly.
Default resources are 512 MiB RAM and 4 GiB disk, plus owner assets and backups.
These are installation minima, not a tested maximum player load.

## Lifecycle and backups

The console supports application stdin. Normal stop sends fixed `quit`, waits
up to 120 seconds and never falls back to SIGKILL automatically. Two native
probes and two real manager cycles confirmed Steam connection, A2S with
`secure=1`, executed console markers, retained original owner data and normal
exit 0 with no OOM. The initial partial fixtures failed during Steam startup;
they were not published as ready. The successful fixture supplies complete
SDK files and application metadata, following the original HLDS legacy launcher
plus ReHLDS engine-only overlay.

Back up the complete stopped project, including maps, configuration and addons.
An existing service retains its installation receipt outside editable project
files. A new restore target must first install the same profile to create its
own installation identity; copying project files is not an implicit conversion.
Player joins, public server discovery, NAT/firewall reachability, third-party
addons and sustained player load require deployment-specific tests.

References:

- [ReHLDS installation requirements](https://rehlds.dev/docs/rehlds/install/)
- [ReHLDS release](https://github.com/rehlds/ReHLDS/releases/tag/3.15.0.896)
- [ReGameDLL release](https://github.com/rehlds/ReGameDLL_CS/releases/tag/5.30.0.814)
- [DepotDownloader](https://github.com/SteamRE/DepotDownloader)
