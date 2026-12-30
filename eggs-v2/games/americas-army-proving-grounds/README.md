# America's Army: Proving Grounds

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Native Linux dedicated server installed anonymously with SteamCMD (App ID 203300).
The Egg is a Tyravex v2 declaration. It does not contain a third-party installer
script or require Wine/Proton.

## Requirements

- Linux amd64 containers, 2048 MiB RAM and 4096 MiB disk minimum.
- Updated panel and agent advertising `service.steamcmd.americas-army-proving-grounds.v1`.
- Three consecutive UDP ports from a node pool. The panel assigns the game,
  authentication and query ports; container ports match the reserved host ports.
- Internet access to Steam during installation. A Steam user password is not required.

The server name defaults to Tyravex and is editable in service configuration.
Runtime files persist in the service volume. A normal stop sends SIGINT and waits
up to 120 seconds without implicitly killing a server that may still be saving.
Console output is available; interactive console commands are not supported.

## Validation

An isolated native Linux test installed the actual server, loaded its map, checked
Docker port publication, stopped gracefully and started the same volume again.
No player connection, public Steam discovery or external firewall test was performed.
Installation requires the runtime's OpenGL client library even in headless mode.
