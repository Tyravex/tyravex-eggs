# Nazi Zombies: Portable

Minimum Tyravex Panel: **1.0.0-rc.67**

Minimum Tyravex Agent: **0.5.0-rc.56** (Linux amd64 Docker).

This original Tyravex Egg uses one reviewed Vril runtime and an NDU starter map. The agent pins the engine, QuakeC, cJSON and individual non-audio assets; a catalog cannot change these build inputs. Sources and original GPL/MIT/CC BY-SA notices remain in the image. No Pterodactyl code is copied.

Install the empty service, retain its assigned gameplay UDP allocation and start it. The defaults are 512 MiB RAM, 1 GiB disk and four slots; these are environment limits, not multiplayer capacity certification. `MAP_NAME=ndu` is tested. For another map, upload the matching lawful server BSP/resources first. Names are bounded and path-free. `config.cfg` and `autoexec.cfg` are not run implicitly; Tyravex regenerates its startup settings and port on each launch. The managed console accepts commands and Stop closes normally; Kill is destructive. Back up the complete stopped volume.

Clients must supply a compatible native NZ:P installation. Audio, client download packs, WebGL/WebSocket hosting, real-client joins and sustained load are outside this acceptance. The old FTEQW guide is not treated as the current Vril contract. See the [official project](https://github.com/nzp-team/nzportable) and [Vril source](https://github.com/nzp-team/vril-engine).
