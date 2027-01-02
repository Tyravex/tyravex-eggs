# Minecraft Java — SpongeForge

Original Tyravex Egg for the accepted Minecraft 26.4.1 / Forge 68.0.0 /
SpongeForge 22.0.0-RC3130 API-22 release candidate. This is not a recommended
stable upstream release and does not imply compatibility with arbitrary mods.

- Minimum Tyravex Panel: **1.0.0-rc.71**; minimum agent: **0.5.0-rc.61**.
- Native Linux Java 25; at least 4096 MiB RAM. Managed primary TCP port 25565.
- The owner must explicitly accept Minecraft's EULA before installation.
- The agent owns both artifact URLs, exact lengths and SHA-256 digests in its
  compiled recipe. The Forge installer runs in the bounded installation helper.
- Forge's generated libraries and launcher shim are kept together. The managed
  core mod is `mods/.tyravex-spongeforge.jar`; other owner mods are preserved.
- Changing away removes only this known-hash core mod after the existing
  full-volume backup and plan checks. A different file at that name blocks the
  change instead of being overwritten or deleted. Files are not changed by
  merely selecting this Egg in a form.
- SpongeAPI plugins are distinct from Bukkit. The automatic Bukkit/mod browser
  is unavailable for this hybrid; owner-installed mods require compatibility review.

## Runtime boundaries

The managed runtime uses the plain stdin console with `terminal.jline=false`
and `terminal.ansi=false`. The pinned TerminalConsoleAppender 1.2.0 source
confirms the BufferedReader fallback; JLine history is not created by this path.

The standard JVM filter `!com.google.common.collect.**;*` rejects native Java
deserialization of Guava collection types while leaving normal collection APIs
available. Mods requiring Guava native Java serialization are unsupported.
Harmless fixtures check an ordinary Java collection round trip, normal Guava API
use and rejection of Guava collection deserialization. No attack payload is used.
This is a runtime boundary, not a claim that vendor libraries were patched.

Declared dependency matches: [Guava](https://github.com/advisories/GHSA-xxph-c9ww-hj94)
and [JLine](https://github.com/advisories/GHSA-5q95-hrpc-m3w3). A library-version
match alone is not proof of an exposed Minecraft network vulnerability.

## Acceptance scope

Two direct native cycles reached readiness, accepted TCP, saved world NBT,
preserved an owner file, and exited normally with code 0 without OOM.
Two real agent-manager cycles with the owned runtime guards also passed: the managed core loaded in each fresh cycle, TCP readiness succeeded, the assigned port was reapplied after a test-only edit, owner data and saved world NBT persisted, and both normal stops exited with code 0 without OOM.
Upstream OSHI system-report, LAN-pinger and MixinExtras selection warnings are
retained in the evidence; they did not prevent these bounded native cycles.
Authenticated player joins, third-party mod/plugin compatibility, public routing
and production load have not been certified.

The supplied SpongeForge banner is copied byte for byte; the existing Minecraft
icon gallery remains available. No Pterodactyl implementation is incorporated.
