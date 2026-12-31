# Minecraft Java - Folia

Minimum Tyravex Panel: **1.0.0-rc.26**. Agent **0.5.0-rc.15** with capability
`service.minecraft.folia.v1` is required. Egg, game and Folia build versions
are independent. Enable this Egg before assigning it to a service.

The original Tyravex contract selects a stable build from the official PaperMC
Folia project and pins its SHA-256, size and version before dispatch. It never
substitutes Paper or an experimental build. Accept the Minecraft EULA explicitly,
assign TCP (normally 25565) and choose a supported Java runtime through the
version selector. Installation leaves the service stopped.

Folia uses regionized ticking, not Paper's single main thread. Paper/Bukkit
plugin compatibility is not implied. This first release deliberately leaves
the automatic extension catalog unavailable; install only plugins explicitly
marked compatible by their authors. No unsafe compatibility bypass is applied.
Folia also disables some Vanilla administration commands, including SaveAll
and Restart; use the panel's normal stop/restart for lifecycle operations.

The supplied banner is copied unchanged. Worlds, owner configuration and files
persist. Allocated network settings are reapplied at start; users cannot change
their administrator-owned port. Changing server software remains a separate
preview/backup/confirmation operation, not a side effect of selecting artwork.

The isolated acceptance fixture uses Minecraft 1.21.8, Folia build 6 and Java 21
with one CPU / 1536 MiB RAM. These are smoke-test bounds, not a production
capacity recommendation. Upstream recommends many physical cores and explicit
thread tuning for the workloads Folia is intended to serve.

References: [Folia](https://docs.papermc.io/folia/),
[administration and limits](https://docs.papermc.io/folia/faq/),
[official builds](https://fill.papermc.io/v3/projects/folia).
