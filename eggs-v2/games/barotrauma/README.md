# Barotrauma

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex v2 recipe for the native Linux dedicated server. Files are
installed anonymously with SteamCMD App ID 1026340; no Windows emulation
or remote installer shell scripts are used. Requires an updated panel and an
agent advertising `service.steamcmd.barotrauma.v1`, 2048 MiB RAM and
8192 MiB disk minimum.

The panel allocates a complete port group with matching internal/host numbers.
Only declared game settings are editable; port numbers remain panel-managed.
The default save location persists in the service volume. Back up files before
replacing a game version. Console output is available; interactive input is not
implemented for this recipe. Normal stop uses SIGINT and waits up to
120 seconds without implicit SIGKILL.

Player joins and public server discovery require target-network acceptance.
