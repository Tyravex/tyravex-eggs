# Hytale - Vanilla

Minimum Tyravex Panel: **1.0.0-rc.12**. Agent installer capabilities are also required.

This recipe requires the Tyravex agent capability `service.hytale.v1`, Linux amd64 containers, Java 25, at least 4096 MiB RAM and 16384 MiB disk. Docker Desktop must use Linux containers. Larger releases may need more disk for the download archive and extracted assets.

The service owner authorizes **two separate clients** in the panel: the official downloader and the game server. The server authorization also requires selecting a profile belonging to that account. The owner enters a short-lived code on the Hytale website; passwords never enter Tyravex. Account entitlement and provider limits still apply.

OAuth refresh tokens stay encrypted in the panel. Only a fresh downloader access token reaches the temporary installer; its credentials file is removed after the attempt. A separate pair of game-session tokens reaches the runtime. Neither token type belongs in Egg JSON, job snapshots, custom variables or command arguments.

The panel allocates UDP/QUIC host ports and keeps the internal game port at 5520. Use DNS-only records for game traffic. Hytale-capable clients may use `_hytale._udp` SRV. Console input is application stdin; Stop sends the game stop command and waits for shutdown before terminating the container.

`HYTALE_PATCHLINE` selects `release` or `pre-release` **for installation**. Changing it does not update installed files automatically. Existing worlds are never overwritten by the first-install extractor. Use a reviewed reinstall/update plan for existing game files.

References: [official server manual](https://support.hytale.com/hc/en-us/articles/45326769420827-Hytale-Server-Manual), [provider authentication guide](https://support.hytale.com/hc/en-us/articles/45328341414043-Server-Provider-Authentication-Guide).
