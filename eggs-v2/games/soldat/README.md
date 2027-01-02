# Soldat

Minimum Tyravex Panel: **1.0.0-rc.68**

Minimum Tyravex Agent: **0.5.0-rc.57** (Linux amd64 Docker with reviewed x86 compatibility).

This original Tyravex Egg pins the official Steam dedicated 2.8.2 archive for Soldat 1.7.1.1. Its exact bytes/SHA-256 are verified before bounded ZIP extraction. No vendor installer script is executed. Original README/notices remain in the service. No Pterodactyl code is copied.

Provide a private `ADMIN_PASSWORD` (16–64 ASCII letters, digits or `._~+/-`) before installation. `JOIN_PASSWORD` is optional with the same format. `LAN_ONLY=true` prevents public lobby registration; Steam authentication is unchanged. The main allocation uses gameplay UDP and administration TCP; client file/map downloads use TCP at main +10, not UDP/A2S. Tyravex restores managed INI values and the assigned port on every start. Locked mode prevents runtime port/settings replacement; scripting and obsolete ASE registration are disabled. Other gameplay settings, maps and owner files remain on the volume.

`GAME_MODE` selects 0 Deathmatch, 1 Pointmatch, 2 Teammatch, 3 Capture the Flag, 4 Rambomatch, 5 Infiltration or 6 Hold the Flag. Separate Eggs are unnecessary. Default limits are 512 MiB RAM / 512 MiB disk, with backup headroom required. These are environment limits, not capacity certification.

The native console is output-only. Use Soldat Admin over the assigned TCP port; do not post its password in chat/logs. Stop uses ordinary SIGTERM. Keep the whole stopped volume in backups. Authenticated state/map reads, file preservation and two-cycle normal shutdown/restart are validated locally; actual client joins, public routing, every mode and sustained load require deployment testing. The legacy server may log Steam initialization diagnostics; a process exit code alone is not readiness proof.

References: [official downloads](https://soldat.pl/en/downloads/), [official community port documentation](https://wiki.soldat.pl/index.php/Ports).
