# Tyravex Eggs — Documentation

Tyravex Eggs is the official catalog of declarative service
definitions for the Tyravex hosting ecosystem.

## Architecture

- [Tyravex Eggs architecture](architecture/tyravex-eggs.md)
- [Architecture overview](architecture/README.md)
- [Repository structure](architecture/repository-structure.md)
- [Module rules](architecture/module-rules.md)

## Egg formats and catalog

- [Egg v1 format](eggs/format-v1.md)
- [Egg v2 format](egg-v2.md)
- [Egg v2 registry](registry-v2.md)
- [Creating Eggs](eggs/creating-eggs.md)
- [Egg profiles](eggs/profiles.md)

## Service definitions

- [Minecraft Java Vanilla v2](minecraft-java-vanilla-v2.md)

## Development and security

- [Development](development.md)
- [Testing](testing.md)
- [Security](security.md)

## Project boundaries

- Tyravex Eggs: manifests, registries, schemas and catalog tooling.
- Tyravex Panel: administration, imports and local Egg library.
- Tyravex Agent: provisioning and container lifecycle.
- Tyravex Plugins: independent plugin ecosystem.

The Panel owns catalog browsing, approval and automatic update policy.
This repository provides the versioned data and validation tooling.

## Panel compatibility

See [minimum panel versions](minimum-panel-versions.md) for the per-Egg release requirements and import behavior.
