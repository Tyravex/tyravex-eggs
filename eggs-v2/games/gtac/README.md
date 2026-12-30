# Grand Theft Auto Connected

Minimum Tyravex Panel: **1.0.0-rc.18**. The Linux amd64 agent must advertise `service.native-archive.gtac.v1`.

Original Tyravex recipe for official **GTA Connected Server 1.7.3**. This standalone multi-game sandbox is distinct from FiveM, alt:V and their protocols. The owner's supplied banner is preserved unchanged.

## Installation and networking

The compiled installer downloads the versioned official archive and validates its exact length and SHA-256 before bounded extraction. No vendor installer script executes. Both **UDP gameplay** and **TCP resource HTTP** use the allocated port number (conventionally 22000). Reviewed command-line `-port` and `-httpport` override editable files. RCON is disabled, not silently published on another port. Installation does not start the service.

## Configuration

Panel variables select the supported game identifier, server name, 1–127 slots and private/public listing. Private mode is the default. GTA III (`gta:iii`) is the default game; other declared choices are Vice City, San Andreas, Underground, IV and EFLC. Each service runs one selected game. Matching legal game/client installations are required separately.

Owner resources, CVars, rules and other XML options remain in `resources/` and `server.xml`. The launcher updates managed networking/game/listing fields atomically while preserving other nodes and comments. Duplicate managed nodes, DTD/entity declarations, links, oversized or malformed XML are rejected without overwriting the original. XML text is escaped rather than evaluated. Console stdin is intentionally disabled with the vendor `-noinput` option; this is not shell access.

## Acceptance and limits

The isolated acceptance covers actual verified installation, both protocol listeners, a real HTTP resource-server response, effective configuration, normal SIGINT stop, a fresh start and persistent owner resources. It does not claim client joins, every supported game's synchronization, custom scripts or public discovery. Those require target-network/client acceptance.

## Official references

- https://gtaconnected.com/downloads/
- https://wiki.gtaconnected.com/LinuxServer
- https://wiki.gtaconnected.com/ServerConfiguration
- https://wiki.gtaconnected.com/ServerCommandLine

The vendor distribution and its bundled components retain their own terms. This Egg, configuration adapter and installer are original Tyravex code; Pterodactyl metadata was consulted only for product naming and technical requirements.
