# Colony Survival

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex v2 recipe for the native Linux dedicated server, downloaded
anonymously with SteamCMD App ID 748090. Requires an updated panel and an agent
advertising `service.steamcmd.colony-survival.v1`, at least 2048 MiB RAM and
4096 MiB disk. Windows emulation is not used.

The panel reserves two consecutive UDP ports and publishes matching internal
port numbers. Server name and the bounded player limit are editable; ports are
managed by the panel. The default world is Tyravex and persists in the service
volume. Console output is available; interactive input is not implemented.

Normal stop sends SIGINT and waits up to 120 seconds without implicit SIGKILL.
Keep backups before changing game files. Player joins and public discovery
require a separate target-network acceptance test.
