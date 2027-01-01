# Minecraft Java - CanvasMC

Minimum Tyravex Panel: **1.0.0-rc.58**. Agent **0.5.0-rc.47** with capability
`service.minecraft.canvas.v1` is required. Egg, Minecraft and Canvas build versions
are independent. Enable the Egg before assigning it. No existing service changes
software merely because this Egg becomes available.

The initial reviewed release supports **Minecraft 26.3 / stable Canvas build 1070**,
Java 25 and at least 4096 MiB RAM. Select a stable supported build, accept the
Minecraft EULA explicitly and use the administrator's TCP allocation (normally
25565). Installation leaves the service stopped. Experimental builds and older
game/runtime combinations are not substituted silently.

The original Tyravex provider reads the official Canvas v2 build API, then pins
the exact Jenkins HTTPS artifact, SHA-256 and byte count before dispatch. The
agent validates the same contract. Runtime arguments include the fixed incubator
vector module; arbitrary JVM arguments or user-provided download URLs are not
accepted by this engine integration.

Canvas is a region-threaded Folia fork, not generic Paper compatibility. The
ordinary automatic plugin catalog is deliberately unavailable. Install only
plugins explicitly compatible with this Canvas version; no compatibility bypass
is applied. Use normal panel stop/restart to save all dimensions before exit.
Canvas 26.3 stores dimensions below `world/dimensions/minecraft/` with shared
`world/level.dat`; older Folia directory assumptions do not apply.

Worlds, owner-created files and configuration persist. The assigned port is
reapplied at each start, including after an attempted user-file modification.
Switching engines or game versions remains a separate reviewed software plan,
backup and confirmation operation. The supplied banner is copied unchanged;
existing Minecraft server icons are reused as selectable artwork.

The bounded native smoke fixture uses one CPU, a flat world, Java 25 and a 4-GiB
container. It verifies installation, TCP status, normal save/stop and restart;
it is not a production player-load, public-routing or third-party-plugin test.
Size production hosts for the actual region workload and upstream requirements.

References: [installation](https://docs.canvasmc.io/canvas/getting-started/installation/),
[official API](https://docs.canvasmc.io/canvas/developers/rest-api/) and
[upstream project](https://github.com/CraftCanvasMC/Canvas).
