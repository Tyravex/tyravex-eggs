# Minecraft Java - Quilt

Minimum Tyravex Panel: **1.0.0-rc.25**. Agent **0.5.0-rc.14** must advertise `service.minecraft.quilt.v1`; an older agent is blocked before dispatch. These host versions are independent of Egg **1.0.0**, Minecraft, Quilt Loader and the installer version.

## Original installation contract

The panel resolves official Quilt metadata and selects a stable loader (or an explicitly selected available stable loader). Metadata order is not trusted. Installer coordinates, size and SHA-256 are pinned before dispatch and checked independently by the helper. Generated library JARs are checked for bounded ZIP integrity and CRCs before publication. An interrupted library transfer permits one retry of the same verified installer after removing only corrupt regular library JARs. Only the exact official Quilt Maven path is accepted; an Egg cannot supply a command or download host.

The official CLI installs the loader, libraries and base game in an isolated resource-limited helper. Tyravex normalizes its generated launcher to `server.jar`, retains the original Minecraft JAR at `libraries/tyravex/quilt/minecraft-server.jar` and writes the fixed `quilt-server-launcher.properties` binding. The ordinary Java runtime, staged publication and full-volume recovery path remain in use. No Pterodactyl code or downloaded shell scripts are used.

Minecraft EULA acceptance is required explicitly in the panel. Installation leaves the service stopped. Allocate TCP through the panel (conventional Minecraft port 25565); users cannot change the allocated port through configuration. Linux amd64 Docker and Windows Docker Desktop using Linux containers are supported.

## Versions, mods and data

The game version chooses the required Java runtime. Quilt-compatible **mods** appear in the existing Minecraft extension browser; plugins do not. Fabric compatibility is not assumed for an arbitrary mod. Modpack installation remains unavailable for Quilt until its separate loader/provisioning acceptance is implemented. No third-party mod or modpack is bundled.

Same-engine version changes use the existing plan, backup and approval process. Cross-engine modded-world conversions retain the existing compatibility restrictions. Never downgrade a world without a verified backup and explicit migration review. Worlds, owner files, mods and configuration persist across normal stop/start operations.

The supplied banner is preserved unchanged and the existing 20-icon Minecraft gallery is reused. Real acceptance uses Minecraft **1.21.8**, Quilt Loader **0.30.2**, installer **0.15.1** (8,734,533 bytes; SHA-256 `0a229138caa1b87fd8f5622038410696f98bb85871a279640e7002404c4d0dc2`), Java 21, 1536 MiB RAM and one CPU. It must prove installation, detected identity, real Minecraft TCP status, persistent world/owner data, two fully saved normal stops (exit 0, without OOM or forced kill) and correction of an edited port. This does not prove public routing, player joins or third-party mod compatibility.

Sources: [official server installation](https://quiltmc.org/en/install/server/), [official metadata](https://meta.quiltmc.org/), [official installer metadata](https://meta.quiltmc.org/v3/versions/installer). Quilt is not an official Minecraft product and is not affiliated with Mojang or Microsoft.

Normal shutdown sends the fixed Minecraft `stop` command through private Docker stdin and waits up to 60 seconds. It never silently escalates to SIGKILL. Docker cold auto-restart is disabled for this recipe to avoid racing a save-and-stop operation; controlled panel restarts remain available. A missing input transport fails closed.
