# DDraceNetwork (DDNet)

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex native archive recipe for official DDNet 20.3, Linux amd64.
It requires the matching panel and `service.native-archive.ddnet.v1`, at least
512 MiB RAM and 1024 MiB disk. The reviewed 46,164,876-byte XZ artifact and its
SHA-256 are compiled into panel and agent; the catalog cannot replace them.
The digest matches the provider's published SHA-256 list. This does not claim
a signed release. No Steam account, Wine or remote installer script is used.

The panel assigns one identity-mapped UDP game port. Any nonprivileged assigned
port works for direct connections; only 8303–8310 appear in the client's LAN
browser. Public registration is disabled by default. Local-only mode controls
registration, not network access: use your firewall to restrict connections.
Server name and the 1–128 player limit are editable. Ports are managed by the
panel and reapplied at every start.

The initial map is Tutorial. Owner configuration in `autoexec_server.cfg` can
choose another installed map; managed identity, name, limits and registration
are then applied. The persistent search/save path is
`project/DDNet-20.3-linux_x86_64/userdata`, including SQLite ranks and owner
configuration. Back it up before replacing game files. First installation
requires an empty project and never deletes existing ranks or maps automatically.

Set an optional RCON password in protected game settings. Empty configuration
uses a separate random private password, retained across restarts without
printing it. Clearing a custom password returns to that separate private key.
Private 0600 configuration stays outside the editable project and is not placed
in process arguments. Console output is supported; interactive input is not
enabled by this recipe. Normal stop uses SIGINT and waits up to 60 seconds,
without an implicit forced kill.

Actual isolated installation, game UDP listener, complete Docker mapping,
normal stop and fresh restart passed. A dummy RCON credential was checked against
server logs. Public discovery, real players and rank progression remain separate
target-network acceptance. Vendor licenses stay with installed files; game
binaries and third-party installers are not redistributed here.

The supplied `ddnet` and `ddracenetwork` images are two artwork choices for one
game Egg. The rejected anonymous Steam route remains documented as a historical
draft, separate from this accepted installation method.

Official references:
- https://ddnet.org/downloads/
- https://ddnet.org/downloads/sha256sums.txt
- https://ddnet.org/settingscommands/
