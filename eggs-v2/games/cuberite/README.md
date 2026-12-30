# Cuberite

Minimum Tyravex Panel: **1.0.0-rc.15**. Agent installer capabilities are also required.

Original Tyravex native Linux amd64 Egg for official Cuberite build 445.
The immutable build URL, 4,964,571-byte GZIP archive and reviewed SHA-256 are
pinned in panel and agent. Requires 1024 MiB RAM/disk and
`service.native-archive.cuberite.v1`. No vendor installation script is run.
The common extractor preserves vendor licenses and rejects links, special
entries, unsafe/duplicate paths, oversized output and truncated/invalid GZIP.

Cuberite is a C++ server for Minecraft Java clients 1.8–1.12.2, not a Java
server executable. It uses Lua plugins. This Egg does not advertise Java
Minecraft Tools, Paper/Spigot JAR plugins, mod loaders or Java engine switching.
Compatibility with specific plugins and real player progression needs separate
acceptance. Downloading this server does not install a Minecraft client.

The panel assigns one identity-mapped TCP port, default 25565. Display name
and a player limit of 1–100 are configurable. Player authentication remains
enabled. Proxy identity forwarding, RCON, Query and WebAdmin are disabled;
this recipe does not expose their unallocated administrative ports.

`project/settings.ini` and `project/webadmin.ini` are updated through bounded
atomic writes. A separate line-preserving INI transform retains repeated
World/Plugin entries, custom section names and owner comments. Allocated TCP,
name, slots and the security defaults above are re-enforced at each start.
Invalid, ambiguous, oversized or linked files are rejected. Worlds, Lua
plugins, ranks and the rest of the project persist between starts.

The native binary runs in the foreground with detached stdin and unbuffered
stdout. Disk log duplication is disabled; the panel receives console output.
Interactive input is not enabled for this recipe. SIGINT allows normal
world-saving shutdown, with a 120-second limit and no implicit forced kill.

Actual isolated installation, TCP publication, a Minecraft status/ping
exchange reporting the configured slots, nonempty region files after normal
stop and fresh restart passed. Separate configuration tests verify repeated
world entries, owner plugins, enforced ports and disabled administrative
listeners. Client joins and real player saves remain target-network acceptance.
The initial test exposed stdout buffering and delayed region persistence;
both checks were corrected before publication. Existing services were untouched.

Official references:
- https://cuberite.org/
- https://book.cuberite.org/
- https://builds.cuberite.org/job/linux-x86_64/445/
