# Among Us - Impostor

Minimum Tyravex Panel: **1.0.0-rc.21**. The Linux amd64 agent must advertise `service.native-archive.impostor.v1` (first shipped in agent 0.5.0-rc.10).

Original Tyravex provisioning for official **Impostor 1.10.10**. The installer pins the small Linux server archive's URL, byte length and SHA-256. A separate built-in runtime pins **Microsoft ASP.NET Core 10.0.16**, verifies the official SHA-512 before bounded extraction and does not execute downloaded installation scripts. Runtime licenses remain in the image. No Among Us client or game assets are downloaded. The supplied banner is preserved unchanged.

## Address, ports and HTTPS

Allocate the same number in **UDP and TCP**, conventionally **22023**, with at least 512 MiB RAM and 512 MiB disk. UDP carries game traffic; TCP serves the required HTTP matchmaking API. The panel automatically advertises the administrator-owned IPv4 from the selected node address (or its legacy endpoint). It rejects a wildcard, multicast, missing IPv4 or an unresolved hostname rather than advertising the wrong address. For local diagnostics a concrete loopback address is accepted, but other players cannot use it.

The user cannot change the allocated port through config.json: bind/public ports, bind address, advertised IPv4 and HTTP enablement are reapplied before every start. The documented environment provider has final precedence too. Other valid owner JSON settings, anti-cheat options, plugins and data persist. Ambiguous case-insensitive keys, flattened path aliases, extra Kestrel listeners, links and oversized configuration are rejected without overwriting the original. Ports and advertised IPv4 are revalidated when transferring to another node; changing the target address after planning invalidates cutover.

**Modern Among Us clients require a separately configured HTTPS reverse proxy for matchmaking** and a matching client region file. This Egg does not create certificates, modify host proxy configuration or make HTTP sufficient for modern clients. Keep the assigned TCP origin reachable only from the proxy where appropriate; UDP game traffic remains directly reachable. Configure HTTPS and firewalls on your target deployment before inviting players. The provider documents region generation at https://impostor.github.io/Impostor/.

## Lifecycle and acceptance

Installation leaves the service stopped. Normal stop uses SIGINT and waits for application shutdown; a timeout never silently becomes Kill. Application stdin is not advertised as a console or shell. User plugins are native server extensions and need separate compatibility review.

Actual isolated acceptance passed: verified install, both real listeners and Docker mappings, HTTP 200 from the running Impostor application, allocated endpoint configuration, normal exit, a fresh restart, preserved owner data and reapplication after attempted endpoint changes. Linux extraction/configuration boundaries and host contracts are tested independently. These tests do not claim a real Among Us client join, third-party mod compatibility, external HTTPS or public network acceptance.

Official references:

- https://github.com/Impostor/Impostor/releases/tag/v1.10.10
- https://github.com/Impostor/Impostor/blob/v1.10.10/docs/Running-the-server.md
- https://github.com/Impostor/Impostor/blob/v1.10.10/docs/Http-server.md
- https://dotnet.microsoft.com/en-us/download/dotnet/10.0

This recipe, configuration transform and installer are original Tyravex code. Pterodactyl metadata was consulted only for naming and technical requirements; no Pterodactyl installer was copied.
