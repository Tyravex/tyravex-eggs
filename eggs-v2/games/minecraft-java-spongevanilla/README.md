# Minecraft Java - SpongeVanilla

Minimum Tyravex Panel: **1.0.0-rc.70**. Agent **0.5.0-rc.60** and capability
`service.minecraft.spongevanilla.v1` are required. The initial accepted artifact
is **Minecraft 26.4.1 / SpongeVanilla 22.0.0-RC3130**, API 22, Java 25.
It is an upstream release candidate, not an upstream recommended stable build.
Egg version 1.0.0 is separate from the game and Sponge build versions.

Enable this Egg, select its supported game version, accept the Minecraft EULA
explicitly and use the administrator-assigned TCP port (normally 25565).
At least 2048 MiB RAM is required; size production hosts for the actual workload.
Installation leaves the service stopped. Its verified universal server JAR
downloads its checksum-declared server libraries on first startup. Thin Maven
class/installer JARs are not interchangeable with this universal distribution.

The compiled panel/agent recipe pins the exact official HTTPS URL, SHA-256 and
8,617,018-byte size. Mutable aliases, other versions and added installer/loader
fields are rejected. The catalog cannot supply a shell installer or JVM flags.
The private console uses fixed `terminal.jline=false` and `terminal.ansi=false`
arguments. Upstream TerminalConsoleAppender 1.3.0 then uses BufferedReader,
not the JLine history reader. The matched JLine 3.25.1 history-pattern advisory
is recorded with this source-verified disabled path; no library is silently
replaced and no claim is made about arbitrary owner plugins enabling JLine.

**SpongeAPI is not Bukkit.** The generic Bukkit/Paper mod/plugin browser is
unavailable for this engine. Install only compatible API-22 Sponge plugins
manually. SpongeForge and SpongeNeo need separate accepted loader recipes;
this Egg does not pretend to provision them or migrate their mod ecosystems.
Worlds, Sponge configuration, owner files and libraries persist in the volume.
The assigned port is reapplied at every start. Stop saves worlds normally;
Kill can lose unsaved state. Engine changes still need a separate plan,
stopped-volume backup and explicit confirmation.

Two direct native cycles and two real agent-manager cycles verify TCP status,
retained owner files, port reapplication, valid saved world NBT, normal exit 0
and no OOM. No actual player login, public routing, capacity/load certification
or third-party-plugin certification is implied. Upstream 26.4.1 emits warnings
when its OSHI hardware-report provider is unavailable in this modular launch;
the bounded test reaches readiness and saves despite those warnings. They are
not hidden or reported as an unexplained native crash.

References: [official downloads](https://dl.spongepowered.org/),
[installation](https://docs.spongepowered.org/stable/en/server/getting-started/implementations/spongevanilla.html),
[pinned upstream source](https://github.com/SpongePowered/Sponge/commit/431c80bc37297c754b7508de902fa29b98c3c010).
