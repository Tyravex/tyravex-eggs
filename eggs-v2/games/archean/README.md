# Archean

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex v2 recipe for the native Linux dedicated server. Files are
installed anonymously with SteamCMD App ID 3557220; no Windows emulation
or remote installer shell scripts are used. Requires an updated panel and an
agent advertising `service.steamcmd.archean.v1`, 8192 MiB RAM and
8192 MiB disk minimum.

The panel allocates a complete port group with matching internal/host numbers.
Only declared game settings are editable; port numbers remain panel-managed.
The default save location persists in the service volume. Back up files before
replacing a game version. Console output is available; interactive input is not
implemented for this recipe. Normal stop uses SIGINT and waits up to
120 seconds without implicit SIGKILL.

Player joins and public server discovery require target-network acceptance.

Both TCP and UDP use the same primary number. The protected configuration is
`project/Archean-data/server/server.ini`; worlds remain below that game's data
directory. New servers are unlisted by default but accept direct connections.
Set a join password in the panel before opening access. The panel reapplies
its address-independent listen port, name, password and player limit on start.
An owner's visibility, existing world and unrelated INI sections are retained.
No RCON or remote installer is exposed. Mods are a separate integration.
