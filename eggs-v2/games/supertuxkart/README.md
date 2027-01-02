# SuperTuxKart

Minimum Tyravex Panel: **1.0.0-rc.74**. Minimum agent: **0.5.0-rc.63**.

One native Linux amd64 dedicated Egg for SuperTuxKart 1.5. Race modes are variables of the same engine, not separate Eggs.

## Requirements

- Tyravex panel 1.0.0-rc.74 or newer and an agent advertising `service.native-archive.supertuxkart.v1` (first supported agent release: 0.5.0-rc.63).
- Linux amd64 Docker containers; Windows hosts can use Linux containers. No Wine.
- At least 1024 MiB memory and 2048 MiB persistent service storage. The separately cached engine image and source-build layers also need host storage.
- Two consecutive administrator-assigned UDP ports: game at P and discovery at P+1. Default suggestions are 2759/2760; owner configuration cannot change the allocated pair.

## Installation and ownership

The agent builds pinned original upstream source, never code supplied by a catalog or owner. The first image build needs network access and a bounded source-build budget; later services reuse the verified image. Original source and attribution remain with the engine. A separately verified data package contains only explicitly reviewed geometry, configuration, scripts and images, without music/audio payloads.

The server runs in direct-IP mode. Public master-server registration, ranked play, account credentials and automatic updates of upstream code are not enabled. Upstream player-validation settings are retained. The headless engine still emits nonfatal notices for omitted music descriptors.

`SERVER_NAME`, `MAX_PLAYERS` (1-20), `GAME_MODE` (3/4/6/7/8), `DIFFICULTY` (0-3) and an optional `JOIN_PASSWORD` configure the server. A supplied password must be 12-64 characters using letters, digits or `._~+/-`. It is delivered as a secret and written only to private configuration. Never include a real password in a support log.

The owner may edit supported race options in `server_config.xml` while stopped. On every start, the launcher restores the panel's name, capacity, joining password and allocated ports. A recognized reinstall retains owner configuration and files. A nonempty foreign project or unsafe linked file is rejected instead of overwritten.

Console input is application input, not a host shell. `help` lists the engine commands; `quit` shuts down normally. Stop forwards normal shutdown; Kill is a last resort. Back up the entire stopped service volume, including private engine state.

## Acceptance scope

Publication requires the native Linux source build, allocated discovery response, application console, ordinary zero-exit shutdown, restart, identified reinstall and file-boundary tests. These checks do not substitute for a real multiplayer race, internet reachability or capacity testing on the target node.

## Artwork and sources

The supplied Tyravex banner is copied unchanged. Engine code comes from `supertuxkart/stk-code` commit `1fb491f507216c5d181ccd85f29ff08eca003827`; assets come from upstream revision 18614. Original GPL and per-asset attribution are preserved. No Pterodactyl code or Egg definition is included.
