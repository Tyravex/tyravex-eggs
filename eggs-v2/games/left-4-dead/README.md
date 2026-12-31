# Left 4 Dead

Minimum Tyravex Panel: **1.0.0-rc.34**. Requires agent **0.5.0-rc.23** and
`service.steamcmd.left-4-dead.v1`. Native Linux amd64 containers on Linux or
Windows Docker Desktop; no Windows program, Wine or Proton is used.

Official anonymous Steam App **222840**, explicitly Linux, supplies srcds_linux
and its libraries. Installation checks ELF magic. No proprietary executable
is redistributed; retain vendor notices. Reserve **1024 MiB RAM /16384 MiB
disk** for an empty server plus player/content headroom. It stays stopped
after installation. One Egg currently supports reviewed Co-op starts:
`l4d_hospital01_apartment` (No Mercy), `l4d_farm01_hilltop` (Blood Harvest).
The stock game controls slots. No player-limit mod, Workshop, SourceMod or
Metamod is installed. Other modes will be options in this same Egg after
their paired map contracts and actual gameplay protocol pass acceptance.

The panel assigns one identity-mapped gameplay/query UDP port, normally27015.
Strict binding prevents fallback. SourceTV is disabled; TCP RCON, SourceTV
and fixed LAN/client sockets stay unpublished. LAN_ONLY=1 is local mode;
choose0 deliberately for Internet use and verify public routing, Steam
lobbies, authenticated client joins and load separately.

Use the application terminal with existing RBAC; normal stop sends quit and
waits60s. Owner files persist. Ordinary settings belong in left4dead/cfg;
back them up before Steam validation/reinstallation which can restore vendor
files. No host-shell access is granted. Acceptance must parse real A2S
identity/map/slots, acknowledge a native command, retain owner files across
two starts and observe raw exit0/noOOM for both fixed-quit stops.

Sources: official Steam App222840 public metadata/native payload and
[Valve dedicated-server documentation](https://developer.valvesoftware.com/wiki/Left_4_Dead_Dedicated_Server).


## Accepted native release evidence

Fresh manager installation: **189.54s**, **7,833,869,127 measured network bytes**. Additional official-depot revalidation: **57.50s**. Both runs passed two actual A2S Co-op/map/four-slot checks, acknowledged console commands, owner-file persistence and raw exit0/noOOM after quit. The legacy engine reports its mode in the game description rather than EDF keywords. No cheats or VScript are used. Failed diagnostic assertions remain local evidence, excluded from accepted runs. Public client joins/lobbies/load require separate checks. Backend4014,frontend1617,isolatedDB372,Go/vet/types/lint,catalog305,German/docs passed. No SQL or existing-service restart.
