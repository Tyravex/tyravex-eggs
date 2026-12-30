# Counter-Strike 1.6 - Vanilla

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex v2 recipe for the native Linux dedicated server. Files are
installed anonymously with SteamCMD App ID 90; no Windows emulation
or remote installer shell scripts are used. Requires an updated panel and an
agent advertising `service.steamcmd.counter-strike-1-6-vanilla.v1`, 512 MiB RAM and
4096 MiB disk minimum.

The panel allocates a complete port group with matching internal/host numbers.
Only declared game settings are editable; port numbers remain panel-managed.
The default save location persists in the service volume. Back up files before
replacing a game version. Console output and application stdin are available. Normal stop sends the fixed
`quit` command and waits up to 120 seconds without implicit SIGKILL. An unavailable
input channel blocks shutdown instead of silently killing the process.

Player joins and public server discovery require target-network acceptance.

The installer selects only the reviewed `cstrike` module, validates the fixed
Steam application in three bounded passes and checks its game library. GoldSrc
uses the game-bundled Steam ABI before the SDK fallback; official Steam/VAC
authentication remains enabled. No non-Steam authentication modules are added.
Only the bounded player limit is exposed as an editable launch parameter.
Use the file manager for other game settings; keep the allocated port unchanged.
