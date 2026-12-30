# Mindustry

Minimum Tyravex Panel: **1.0.0-rc.19**. The Linux amd64 agent must advertise `service.native-archive.mindustry.v1`.

Original Tyravex adapter for official **Mindustry 160.9**. The supplied banner is preserved unchanged.

## Install and networking

The compiled installer pins the official headless JAR URL, exact size and SHA-256. It checks bounded ZIP metadata and the expected main class, then copies the JAR without extracting or running installer scripts. A separately pinned Java 21 runtime is added to the reviewed Linux native image. Installation leaves the service stopped.

Allocate the same port number for **TCP and UDP**, conventionally **6567**. The launcher reapplies the panel allocation on every start. The name and 1–256 player limit are configurable. Commas and control characters are rejected because Mindustry separates startup commands with commas. Arbitrary JVM arguments, JAR URLs and startup commands are not accepted from the catalog.

## Worlds and normal shutdown

The first start hosts a random default survival map. Normal stop and console `exit` first save **config/saves/tyravex.msav**. Shutdown proceeds only after the application acknowledges the save and the regular world file has a fresh timestamp. The next start loads that exact slot. Corrupt existing saves fail instead of silently generating another world. Autosave is enabled every 300 seconds.

A failed save deliberately leaves the process running for recovery; normal stop does not escalate to Kill. Check disk space and logs before retrying. Explicit **Kill**, power loss or a host crash bypass the final-save guarantee. Keep service backups. This initial adapter does not provide a world-management UI, map-selection UI or multiplayer client acceptance.

## Owner configuration

Other valid Arc settings records, maps, mods and player data persist. The launcher atomically sanitizes bounded settings.bin and its fallback: it disables **startCommands** and overrides the managed port. Opaque supported typed records are preserved without executing or Java-deserializing them. Unknown record types, duplicate keys, malformed data, compression bombs, linked paths and oversized settings fail closed. The initial bound is 128 KiB for the settings file; a blocked file is preserved for operator review. Game mods run as game code inside the isolated service container.

The console accepts application commands, not host shell commands. The supervisor owns the Java input pipe and verifies saves before exit. Headless JLine may report a dumb-terminal warning; application console input remains available.

## Acceptance

Actual isolated acceptance covers verified download/install, both listeners, application version/status input, normal save-before-exit, a fresh process loading the saved world, and final normal stop. It does not claim public reachability, player joins or third-party mod compatibility.

Official references:

- https://github.com/Anuken/Mindustry/releases/tag/v160.9
- https://mindustrygame.github.io/wiki/servers/

Vendor distributions retain their own licenses. This recipe, settings adapter and supervisor are original Tyravex code; Pterodactyl metadata was consulted only for naming and technical requirements.
