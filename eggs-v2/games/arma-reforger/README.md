# Arma Reforger

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex v2 recipe for the native Linux dedicated server. Files are
installed anonymously with SteamCMD App ID 1874900; no Windows emulation
or remote installer shell scripts are used. Requires an updated panel and an
agent advertising `service.steamcmd.arma-reforger.v1`, 4096 MiB RAM and
16384 MiB disk minimum.

The panel allocates a complete port group with matching internal/host numbers.
Only declared game settings are editable; port numbers remain panel-managed.
The default save location persists in the service volume. Back up files before
replacing a game version. Console output is available; interactive input is not
implemented for this recipe. Normal stop uses SIGINT and waits up to
120 seconds without implicit SIGKILL.

Player joins and public server discovery require target-network acceptance.

The managed configuration is project/config.json. Settings are applied on the
next start without overwriting unrelated game options. Duplicate JSON keys,
symlinks, special files and oversized settings are refused. Network bindings and
the public port always follow the panel allocation. RCON is not exposed.

The initial scenario is the official Everon Conflict campaign. New servers are
unlisted by default; configure visibility and your administrator identity in
the game file before opening it publicly. The profile directory persists under
project/profile. Real acceptance uses an A2S response instead of an obsolete
startup log marker. Vendor asset warnings were observed while the server still
answered queries and completed normal stop and fresh restart. Client joins and
actual player-progress persistence require target-host acceptance.
