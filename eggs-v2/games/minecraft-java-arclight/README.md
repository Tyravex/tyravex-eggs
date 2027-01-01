# Minecraft Java - Arclight

Minimum Tyravex Panel: **1.0.0-rc.59**. Agent **0.5.0-rc.48** with
`service.minecraft.arclight.v1` is required. This is one Egg with two reviewed
profiles: **NeoForge 21.1.192** and **Fabric Loader 0.16.14**, both using Arclight
FeudalKings **1.0.1 / 8ec9529**, Minecraft **1.21.1** and Java **21 JDK**.
Allocate at least **4096 MiB RAM**; production modpacks may require more.

Enable the Egg, assign an administrator-managed TCP port, choose the reviewed
loader in the Minecraft configuration and explicitly accept the Minecraft EULA.
Installation bootstraps the loader dependencies with upstream `--help`, creates
no world and leaves the application stopped. First start generates the world.
The assigned port is reapplied at each start. The user cannot change network
allocations through this profile selector or by editing server.properties.

Only the exact reviewed release asset, SHA-256 and byte count for the selected
profile are accepted. Nightlies and custom installer URLs are unavailable. The
Forge variant of this upstream release failed native startup with a
MinecraftServerMixin injection error and is deliberately absent. Selecting a
different loader while preserving existing modded data is blocked; use a separate
explicit reset plan with backup and confirmation, or migrate manually after a
deployment-specific compatibility review. Reinstallation of the same loader
preserves the existing data under the ordinary reviewed software plan.

Arclight is a hybrid server: compatibility with standalone Forge/NeoForge/Fabric
mods and Bukkit plugins is not universal. The generic automatic extension catalog
is disabled for this engine. Upload only independently reviewed compatible mods
and plugins through Files. No third-party mod or plugin is included or claimed
tested by the empty-server acceptance fixture.

Use the panel's normal Stop action to save the world. The reviewed loaders keep
`world/level.dat`, `world/uid.dat` and dimensions under `world/DIM-1` and
`world/DIM1`, rather than the separate standalone Bukkit world folders. The
bounded test uses one CPU, 4 GiB RAM and an empty flat world. It checks installation,
TCP status, two normal stops with exit 0/no OOM, world identity, an owner-created
file and assigned-port reapplication. It is not a player-load or public-routing
test. The supplied banner is copied unchanged; the Minecraft icon gallery is
reused. Upstream software retains its own distribution terms; this repository
contains original Tyravex integration metadata, not copied Pterodactyl recipes.

References: [official release](https://github.com/IzzelAliz/Arclight/releases/tag/FeudalKings%2F1.0.1),
[upstream project](https://github.com/IzzelAliz/Arclight) and
[version support](https://wiki.izzel.io/s/arclight-docs/doc/versions-and-its-supporting-status-NCKYxXI3mt).
