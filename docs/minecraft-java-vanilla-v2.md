# Minecraft Java Vanilla - Egg v2

ID: `tyravex.minecraft.java.vanilla`. Egg version: 1.2.0. The Egg version is separate from the Minecraft game version.

A compatible panel and agent resolve official Mojang version metadata, check its game-version policy, select Java 8/16/17/21/25 and pin the server artifact before installation. The default policy permits stable releases without selecting one automatically. An administrator may restrict the allowlist or channels. Versions without a supported official server download remain unavailable.

The operator must explicitly accept Minecraft's EULA in the service configurator. Saving records that consent; installation writes eula.txt only for that authorized service. The panel assigns the host TCP port, while the managed container listens on 25565. Users cannot change allocations through server.properties or the configuration form.

Persistent service data includes the JAR, configuration, worlds and logs. Runtime CPU and RAM are container limits; disk uses monitored-stop policy. Private Minecraft controls do not expose an extra public RCON port.

The repository artwork includes a default banner and 20 distinct 64x64 server icons. The server's own icon has priority when observed. Importing the definition or its artwork never reinstalls or starts an existing service.

See [Minecraft engine recipes](minecraft-engines-v2.md) for Paper, Spigot, Purpur, Fabric, Forge and NeoForge. Registry inclusion alone does not grant execution: the panel checks the connected agent's capabilities and the selected definition must be enabled.
