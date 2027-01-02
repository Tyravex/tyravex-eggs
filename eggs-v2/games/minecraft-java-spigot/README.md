# Minecraft Java - Spigot

Minimum Tyravex Panel: **1.0.0-rc.8**. Agent installer capabilities are also required.

Minecraft Java Spigot server compiled from official BuildTools. Select the game version before installation.

Import this definition from the official catalog and enable it before assigning it to a service. See the repository documentation for runtime and source configuration.

## Artwork release 1.0.1

Two original supplied Spigot banners are available as choices in one Egg.
Their bytes and SHA-256 values are preserved. The first is the default; the
20-icon gallery, version selector, BuildTools installer, assigned TCP port,
resource contract, persistent data and normal stop policy remain unchanged.
Existing services do not need reinstallation. Minimum Panel remains RC.8,
the release that introduced this installer; this artwork update does not
introduce a new engine or claim compatibility with arbitrary plugins.

## Installer host requirement

Use agent **0.5.0-rc.58 or newer** for fresh BuildTools installations. This
release corrects Java/Maven home and temporary paths inside the isolated
installation stage, and retains final compiler diagnostics within the bounded
installer log. It does not modify existing game files merely by updating artwork.

The release was exercised with official Minecraft 26.4.1, BuildTools b203 and
Java 25 through Tyravex's real installation manager, not only a direct JAR launch.
Graceful shutdown uses the application stop command and must confirm saved
dimension files, exit 0 and no OOM. Any older Docker restart policy is suspended
only during that stop and restored to its original value, including on failure. Actual client joins, arbitrary plugins and sustained player capacity
remain deployment-specific validation.
