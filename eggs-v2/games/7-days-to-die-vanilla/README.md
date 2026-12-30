# 7 Days to Die - Vanilla

Minimum Tyravex Panel: **1.0.0-rc.12**. Agent installer capabilities are also required.

This recipe uses the official anonymous SteamCMD dedicated-server App ID **294420**. It requires `service.steamcmd.sevendaystodie.v1`, Linux amd64 containers, at least 8192 MiB RAM and 20480 MiB disk. Plan additional disk for worlds, generated maps and backups.

The panel allocates one TCP port and four consecutive UDP ports: internally TCP 26900 and UDP 26900-26903. Never expose the private Telnet control port 8081. The agent generates its control password outside the browsable project and uses container loopback for commands and graceful shutdown.

Settings: `SDTD_SERVER_NAME`, `SDTD_GAME_NAME` (save name), `SDTD_WORLD`, `SDTD_MAX_PLAYERS` (1-64), `SDTD_BRANCH` and optional secret `SDTD_PASSWORD`. Branch defaults to `public`; `latest_experimental` and available version branches are explicit installation choices. Changing a branch in the form does not replace existing binaries.

The game reads `tyravex-serverconfig.xml`, separate from Steam's `serverconfig.xml`. The managed file preserves unrelated settings while enforcing network and control properties on each start. Persistent world data stays under `project/userdata`. Stop sends `shutdown` through the private control channel and waits for the game to save and exit; it does not silently fall back to force termination.

## Epic availability and Steam-only mode

Epic Online Services is enabled by default. If Epic refuses a new server identity (`NoLoginTicket` / `OperationWillRetry`), reinstalling does not repair the provider outage. The owner can explicitly select **Steam only** in the game settings and restart. This disables Epic authentication, console crossplay and Easy Anti-Cheat; keep a backup before switching because player identities may differ. Tyravex never switches authentication modes automatically.
