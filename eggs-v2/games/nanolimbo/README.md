# NanoLimbo standalone Minecraft lobby

Minimum Tyravex Panel: **1.0.0-rc.22**. Matching agent: **0.5.0-rc.11** or later, advertising `service.native-archive.nanolimbo.v1` on Linux amd64.

Original Tyravex adapter for official **NanoLimbo 1.14.0**, running on the reviewed Java 21 image. This is a lightweight standalone waiting room, not a survival engine or a network proxy. Vanilla/Paper worlds, mods and plugin tools do not apply. The supplied banner is preserved unchanged.

## Installation and resources

The compiled installer downloads the official release JAR, checking its exact **5,447,859 bytes**, SHA-256 `5d821d704271022dff02db6480be35852b071454677c5002a6bc2f022c995113`, Java entrypoint, archive entry count and unpacked size. It does not execute downloaded installer scripts. Installation leaves the service stopped.

The reviewed minimum is **256 MiB RAM** and **128 MiB service disk**. The isolated lifecycle test used 256 MiB and one quarter CPU; it is not a concurrent-player capacity benchmark. The base Docker/Java images are shared host storage and can require a substantially larger first download than the small JAR. Previously cached images were used for acceptance.

## Allocation and owner settings

One administrator-assigned **TCP** port is required, conventionally **25565**. Before every start, the adapter reapplies `bind.ip=0.0.0.0`, the allocated port, the panel's display name/MOTD and 1-256 slots. Player IP logging is disabled. Other valid owner settings and files persist. No RCON or extra management port is published.

`settings.yml` supports ordinary block-style mappings. Duplicate or quoted mapping keys, merges, ambiguous flow-style ping settings, invalid UTF-8, control separators and oversized files fail before replacement. Linked files, FIFOs and linked parent paths are rejected. The bounded atomic writer preserves the original when validation fails and writes managed configuration with mode 0600. This intentionally supports a reviewed subset rather than evaluating arbitrary YAML tags or aliases.

Keep the lobby behind an appropriate firewall/private allocation and configure authenticated identity forwarding with a compatible proxy using the provider's documentation. The Egg does not create forwarding secrets or claim to authenticate public clients automatically. Do not copy a proxy secret into a public field.

## Console and lifecycle

Console input is application input, never a host shell. Normal stop sends the reviewed `stop` command through a supervisor-owned child input pipe and waits for clean process exit. Owner files and unrelated settings remain after a fresh start. Allocated ports are reapplied even if the owner edited the YAML between starts.

## Verified acceptance and limits

The exact publication source passed actual manager installation, verified official download, stopped initial runtime, real Minecraft status and ping exchange, expected MOTD and slots, actual agent console acknowledgement of `version`, two normal stops with **exit 0/no OOM**, a fresh start, private configuration permissions, preserved owner data and attempted-port-override correction. The test used its own labeled container and volume and did not update the running panel, agent or customer services.

Player joins, all advertised client versions, proxy forwarding, public reachability and concurrent-player load require separate deployment acceptance. These are not inferred from a status response. Vendor distributions retain their own licenses; the recipe, settings adapter and installer integration are original Tyravex code.

Official references:

- https://github.com/Nan1t/NanoLimbo
- https://github.com/Nan1t/NanoLimbo/releases/tag/v1.14.0
