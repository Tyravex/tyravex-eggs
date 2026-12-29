# Tyravex Eggs

Official, versioned service definitions for Tyravex Panel. Eggs describe **configuration**, not privileged executable plugins.

> **Status:** Versioned manifests require a compatible Panel and Go Agent runtime contract. Publishing an Egg does not deploy or start a service.

## Quick start

Requires Node.js 20+ (Node.js 22 recommended).

```bash
npm run validate
```

## Layout

- [`registry.json`](registry.json) — catalog index
- [`profiles/`](profiles/) - application authoring metadata
- [`applications.json`](applications.json) - application discovery index
- [`eggs/`](eggs/) — one service definition per directory
- [`schemas/v1/`](schemas/v1/) — versioned JSON Schema contracts
- [`scripts/`](scripts/) — repository tooling
- [`docs/`](docs/README.md) — architecture, format, security, contributing

## Service guides

- [Hytale](eggs-v2/games/hytale-vanilla/README.md): owner device-code authorization, pinned Java runtime and UDP networking.
- [7 Days to Die](eggs-v2/games/7-days-to-die-vanilla/README.md): anonymous SteamCMD, managed configuration and private console control.

- [Minecraft engine recipes](docs/minecraft-engines-v2.md): Vanilla, Paper, Spigot, Purpur, Fabric, Forge and NeoForge; select game and loader/build versions in the panel.

- [Application catalog and profiles](docs/eggs/profiles.md)
- [Application index](applications.json): 17 projects with explicit availability and requirements.

## Related projects

- [Tyravex Panel](https://github.com/Tyravex/panel)
- [Tyravex Agent](https://github.com/Tyravex/agent)
- [Tyravex Plugins](https://github.com/Tyravex/tyravex-plugins)

## License

GPL-3.0; see [LICENSE](LICENSE).

- [Minecraft proxies](docs/minecraft-proxies.md): separate Velocity and BungeeCord services, official pinned downloads and backend configuration.
