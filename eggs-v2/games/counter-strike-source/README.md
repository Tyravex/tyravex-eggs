# Counter-Strike: Source

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex v2 recipe for the native Linux dedicated server. Files are
installed anonymously with SteamCMD App ID 232330; no Windows emulation
or remote installer shell scripts are used. Requires an updated panel and an
agent advertising `service.steamcmd.counter-strike-source.v1`, 1024 MiB RAM and
6144 MiB disk minimum.

The panel allocates a complete port group with matching internal/host numbers.
Only declared game settings are editable; port numbers remain panel-managed.
The default save location persists in the service volume. Back up files before
replacing a game version. Console output and application stdin are available. Normal stop sends the fixed
`quit` command and waits up to 120 seconds without implicit SIGKILL. An unavailable
input channel blocks shutdown instead of silently killing the process.

Player joins and public server discovery require target-network acceptance.

The recipe targets the current 64-bit Linux server. The game and query endpoint
share the managed UDP allocation; TCP RCON and SourceTV are not published.
Configure your own Steam game-server login token in the game's `server.cfg`
when public listing requires it. Do not share that token in support logs.
Client joins, Steam public discovery and your external firewall remain separate
acceptance checks. No optional authentication bypasses or game modifications
are installed. Back up `cstrike/cfg`, maps and addons before version changes.
