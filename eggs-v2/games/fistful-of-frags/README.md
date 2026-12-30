# Fistful of Frags

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex v2 recipe for the native Linux dedicated server. Files are
installed anonymously with SteamCMD App ID 295230; no Windows emulation
or remote installer shell scripts are used. Requires an updated panel and an
agent advertising `service.steamcmd.fistful-of-frags.v1`, 1024 MiB RAM and
6144 MiB disk minimum.

The panel allocates a complete port group with matching internal/host numbers.
Only declared game settings are editable; port numbers remain panel-managed.
The default save location persists in the service volume. Back up files before
replacing a game version. Console output and application stdin are available. Normal stop sends the fixed
`quit` command and waits up to 120 seconds without implicit SIGKILL. An unavailable
input channel blocks shutdown instead of silently killing the process.

Player joins and public server discovery require target-network acceptance.

The current distribution uses the native 64-bit `srcds_linux64` binary. The
managed UDP allocation carries gameplay and queries; TCP RCON and SourceTV
are not exposed. The initial map is `fof_revenge`. Configure listing credentials
in the game configuration only if required by Valve; never paste tokens into
support logs. Vendor optional-resource warnings were observed during startup;
Steam connection, VAC initialization and the managed lifecycle were verified.
Actual client joins and public discovery remain separate acceptance checks.
