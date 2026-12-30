# Citadel: Forged with Fire

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex v2 recipe for the native Linux dedicated server. Files are
installed anonymously with SteamCMD App ID 489650; no Windows emulation
or remote installer shell scripts are used. Requires an updated panel and an
agent advertising `service.steamcmd.citadel-forged-with-fire.v1`, 2048 MiB RAM and
4096 MiB disk minimum.

The panel allocates a complete port group with matching internal/host numbers.
Only declared game settings are editable; port numbers remain panel-managed.
The default save location persists in the service volume. Back up files before
replacing a game version. Console output is available; interactive input is not
implemented for this recipe. Normal stop uses SIGINT and waits up to
120 seconds without implicit SIGKILL.

Player joins and public server discovery require target-network acceptance.

The launcher writes managed transport values to
`Citadel/Saved/Config/LinuxServer/Game.ini` (`UWorks`) and `Engine.ini` (`URL`).
It preserves unrelated INI values. Ambiguous sections, symlinks, special files
and oversized configurations are rejected. A valid A2S reply is required by
isolated lifecycle acceptance; a log line alone does not establish readiness.

The vendor's known administrator password is never used for a fresh service.
A private random password is generated in `Game.ini`, under
`/Script/Citadel.SocialManager` / `Password`. The owner can replace it there
while stopped; a nondefault owner password is preserved on subsequent starts.
Do not share this file or its contents in support logs. No password is passed
on the command line. Edit game rules and server naming in the game's own
configuration; this initial recipe does not provide a separate rules form.

The accepted empty server used about 2.5 GB including Steam state, within the
4096 MiB minimum. Allow more space for worlds and backups. Normal stop uses
SIGINT and leaves the application stopped. Client joins, administrator login
and player-progress persistence require a licensed-client acceptance test.
