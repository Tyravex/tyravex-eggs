# Limbo Minecraft Lobby (ALPHA)

Minimum Tyravex Panel: **1.0.0-rc.20**. The Linux amd64 agent must advertise `service.native-archive.limbo.v1`.

Original Tyravex adapter for official **LOOHP Limbo 2026.0.6-ALPHA / Minecraft 26.4.1**. The provider's ALPHA status is explicit; a stable Egg definition does not make the game implementation stable. This is a lightweight standalone waiting-room/AFK lobby, not Vanilla/Paper survival or a network proxy. The supplied banner is preserved unchanged.

## Installation

The compiled installer pins the provider's immutable Modrinth CDN file, exact byte length, SHA-256 and Java main class. The initial review additionally matched the provider SHA-512. ZIP metadata and unpacked/entry bounds are checked before copying the JAR; no downloaded installer scripts execute. Only a pinned built-in Java 21 runtime is selected. Installation leaves the service stopped.

## Network and configuration

One allocated **TCP** port is required, conventionally **25565**. The panel reapplies server-ip=0.0.0.0, server-port, slots and JSON MOTD before every start. Player IP logging is disabled. Managed values take final Java Properties precedence, including earlier escaped/duplicate keys. Other valid owner properties and files remain preserved. Property continuations are rejected before appending managed keys; linked, oversized and control-character configuration fails without overwriting the original. Backslashes are escaped for both Properties and MOTD JSON.

Configure the display name and 1–256 slots in panel fields. Keep this lobby on a private allocation/firewall behind an authenticated network proxy where appropriate. Configure supported forwarding/guard rules according to the provider documentation; the Egg does not invent or publish forwarding secrets. No RCON or extra management port is exposed. Client authentication, proxy identity forwarding and public reachability need separate deployment acceptance.

## Files and lifecycle

Owner server.properties, worlds/schematics and plugin files persist. Normal stop uses the reviewed application `stop` command through a supervisor-owned child input pipe. Console input is application input, never a host shell. The initial adapter does not expose Vanilla/Paper world, mod or plugin tools for this different engine. A headless terminal warning is harmless when application input works.

## Acceptance

Actual isolated acceptance covers verified download/install, the TCP listener, a real Minecraft status and ping exchange, slots/MOTD, normal stop, a fresh process, retained owner data and reapplication of an allocation after an owner attempts another port. This does not claim player joins, proxy authentication, custom schematics or plugin compatibility.

Official references:

- https://github.com/LOOHP/Limbo
- https://modrinth.com/project/limbo-server

Vendor distributions retain their own licenses. This recipe, settings adapter and installer are original Tyravex code; Pterodactyl metadata was consulted only for naming and technical requirements.
