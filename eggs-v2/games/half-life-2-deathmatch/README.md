# Half-Life 2: Deathmatch

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex Egg for the official Linux dedicated server installed
anonymously with SteamCMD App ID 232370. No client files, Windows emulation,
third-party launch scripts or alternate account credentials are required.
Requires the matching `service.steamcmd.half-life-2-deathmatch.v1` capability,
1024 MiB RAM and 4096 MiB disk. The reviewed public server currently supplies
the native `srcds_linux` executable; do not substitute a client executable.

The panel owns the identity-mapped UDP game port. The initial map is
`dm_lockdown`, with 16 players by default and a validated range of 1–32.
Game configuration and custom content persist in the project volume.
Keep backups before changing game files. Steam/VAC protections remain intact.
No RCON port or password is exposed by this recipe.

Application console input is supported through the private Docker stdin
stream. Normal stop sends the fixed `quit` command and waits up to 120 seconds;
there is no implicit SIGKILL fallback. Console commands execute inside the
application, not a host shell.

Actual isolated installation, correct game UDP listener and Docker binding,
normal shutdown and fresh restart passed. The observed transfer was
520,493,751 bytes. Player joins, custom content and public server discovery
still require target-network acceptance. Vendor licenses remain installed;
the Egg repository does not redistribute the game or copy external installers.

Technical references:
- https://help.steampowered.com/en/faqs/view/2B50-8743-E760-1955
- https://developer.valvesoftware.com/wiki/Half-Life_2:_Deathmatch_Dedicated_Server
