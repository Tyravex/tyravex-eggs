# CS2D

Minimum Tyravex Panel: **1.0.0-rc.17**. The Linux amd64 agent must advertise `service.native-archive.cs2d.v1`.

Original Tyravex installer for the official **CS2D 1.0.1.8** dedicated server. CS2D is Unreal Software's standalone game, not Valve Counter-Strike 2. The supplied banner is copied unchanged.

## Installation

The server requires two official packages: the dedicated executable and the matching base game assets. Both have independently compiled sizes and SHA-256 digests. The versioned official download page supplies its rotating download link; only the exact filename, HTTPS origin and bounded numeric link identifier are accepted. No downloaded installer or shell script is executed. Both packages must verify and extract into the private staging tree before the atomic project rename. Links, duplicate files, traversal and unpacking limits fail closed. The client executable is retained as a non-executable asset; only `cs2d_dedicated` is launched. If the vendor replaces bytes, a reviewed recipe update is required.

## Networking and configuration

- One allocated **UDP** port, conventionally 36963; the compiled `-port` argument overrides the editable configuration.
- Private/LAN mode by default. Change `LAN_ONLY` to false for public discovery on a suitable host.
- Name and 1–32 player slots are panel variables. Command separators are rejected in the name.
- Owner maps, Lua, bans, statistics and additional game rules remain in the project. Managed fields in `sys/server.cfg` are reapplied on launch; other settings are retained.
- No shell console is exposed. RCON is a separate application feature: configure it deliberately in the game files, use a unique secret and never publish credentials.

## Acceptance

The isolated acceptance covers both actual downloads, allocated UDP listening and the official seven-byte application ping, normal SIGINT stop, a fresh start and persistent owner data. Real players, custom maps/Lua and public discovery require separate client/target-network acceptance. A running process alone is not proof of game responsiveness.

## Official references

- https://www.cs2d.com/download.php
- https://www.cs2d.com/serverhosting.php
- https://www.cs2d.com/help.php?cat=settings&cmd=sv_hostport

The game and distributed assets retain their vendor terms. This recipe and installer are original Tyravex implementations; Pterodactyl metadata was used only to identify the product and technical requirements.
