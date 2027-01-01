# open.mp for GTA San Andreas

Minimum Tyravex Panel: **1.0.0-rc.23**. Matching agent: **0.5.0-rc.12**, advertising `service.native-archive.openmp.v1`. Linux amd64 Docker runs the vendor's native i386 server; the reviewed image adds only the required i386 libatomic library. Windows Docker Desktop uses Linux containers. Wine and Proton are not used.

The original Tyravex adapter pins official **open.mp 1.6.7.3218**, exact archive length **32,109,734 bytes**, SHA-256 `0f7bfe70bb68ea780fe24a910b69412046e53d10feb65a9d4a9de8ff1f7f1329`, at most 128 entries and 128 MiB extracted data. No archive installer scripts run. The server archive retains its upstream notices and the supplied banner is unchanged.

## Resources, allocation and configuration

The reviewed minimum is **256 MiB RAM** and **512 MiB service disk**; these are not concurrent-player capacity guarantees. Acceptance uses one quarter CPU and existing cached images. Initial host images require additional shared disk and download capacity.

The administrator assigns one **UDP** port, conventionally **7777**. Before every start, `Server/config.json` receives the allocation, wildcard bind, panel server name, 1-100 slots and selected public-listing policy. `LAN_ONLY=true` disables master-list announcement; it is **not a firewall or access-control mechanism**. Configure your node firewall or a server password for private access. Gameplay, Pawn main/side scripts, owner files and unrelated JSON options persist.

Network RCON and custom-model HTTP are disabled because no additional management or HTTP port is allocated. Authenticated application stdin works through the panel, including `cmdlist`, `players`, `say` and normal stop. This reviewed static-OpenSSL build supports shipped components. Third-party plugins that depend on OpenSSL may require the separate dynamic-SSL build and are not validated by this Egg.

Convert legacy `Server/server.cfg` to JSON before starting. The adapter rejects competing legacy configuration, duplicate/dotted JSON keys, malformed mappings, non-finite numbers, oversized files and links/FIFOs before replacement. The shared descriptor-based atomic writer preserves invalid originals and uses mode 0600. The archive is installed only into an empty project.

## Acceptance

The exact release source is checked with real manager installation, stopped initial runtime, fresh start, actual SA:MP UDP information response with expected name/slots, actual agent console acknowledgement, clean normal stop with exit 0/no OOM, another start, persistent owner data and attempted-port-override correction. Tests use only their own labeled containers and volumes, never existing services. Full platform/source CI gates release tags. No migration or running-service deployment is needed.

Real GTA client joins, third-party Pawn components, public routing and concurrent-player load require separate deployment acceptance. No GTA client assets are redistributed. Provider references: https://open.mp/docs/server/Installation and https://github.com/openmultiplayer/open.mp/releases/tag/v1.6.7.3218 .

## Artwork 1.0.1

The original default banner remains unchanged. The supplied San Andreas Multiplayer banner is a selectable gallery alternative in the same Egg. open.mp already supports SA-MP clients; this is not a second runtime or a legacy binary substitution. No game-client assets are redistributed. Minimum panel RC.23 / agent RC.12 is unchanged. Current runtime acceptance is repeated on the matching published HumanitZ agent source before this artwork release.
