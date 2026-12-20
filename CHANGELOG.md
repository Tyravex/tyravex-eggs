# Changelog

## Unreleased

## Minecraft Proxy 1.0.0 - 2026-12-20

- Add separate Velocity and BungeeCord recipes, shared verified Minecraft artwork, Java 25 and administrator-assigned TCP networking.
- Declare an independent proxy provisioning contract and document backend forwarding and firewall requirements.
- Extend schema, catalog and manifest validation to cover both proxy Eggs.

- Add Valheim Vanilla 1.0.0 with a SteamCMD provisioning contract, private Steam-only startup, two UDP ports, graceful SIGINT stop, persistent saves and bundled banner.

- Add default Discord and Telegram banners with verified SHA-256 references to Node.js and Python Eggs (Discord Node.js 1.2.1; other bot runtimes 1.0.1).

- Replace the retired application-specific sample with a catalog of 17 third-party bot applications.
- Add application metadata, isolated profile variables and profile-specific npm/pnpm installers.
- Add the Dynamica profile to the Node.js Egg 1.2.0 and explicit preview requirements for other applications.
- Validate application discovery data against authoring entries and embedded Egg profiles.

- Establish modular repository structure, documentation and validation workflow.
- Introduce experimental Egg format v1 and Discord Node.js sample.
