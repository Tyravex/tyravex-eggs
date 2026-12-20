# Minecraft proxies

Velocity and BungeeCord are separate services, not Minecraft world engines. Import and enable the appropriate official Egg, create a game service, then select its proxy version and backend services in the proxy configuration. The administrator assigns a TCP allocation. Minimum resources are 512 MiB RAM and 1024 MiB disk; Java 25 is selected by the recipe.

## Installation and ownership

Official artifacts are pinned by URL, byte length and SHA-256. Velocity uses recommended or stable PaperMC builds. BungeeCord uses official GitHub release assets. Endpoints are resolved again from current service allocations at dispatch. Backends must be installed Minecraft services belonging to the same owner. Read-only sharing does not authorize attaching another tenant's traffic. Loopback backend addresses are rejected because each service uses a separate container.

An empty backend list is allowed for initial preparation. Players cannot reach a real backend until one is added. Saving configuration applies it at the next start or restart; it never replaces the installed executable or restarts services automatically. Installed proxy version changes are not part of this initial workflow.

## Forwarding and firewall

Velocity uses modern forwarding and generates forwarding.secret in its own persistent volume. The secret is never returned in installation results or audit metadata. Copy it through an authorized secure channel to compatible backend configuration. Follow the official Velocity backend-specific guide.

BungeeCord uses legacy forwarding. Configure backend support explicitly and allow backend ports only from the proxy host. Never expose an unauthenticated backend directly to the Internet. Tyravex does not silently disable backend authentication, change existing backend files, or manage host firewall rules in this workflow. Confirm these settings before making the network public.

## Workspace

The proxy workspace includes the shared console and resources, proxy configuration, compatible plugins, files, backups, schedules, SFTP and service permissions. It excludes worlds, player moderation, game properties and modpacks. Console commands use application stdin, not a host shell. Modrinth searches use the selected proxy loader; Bukkit plugins are not offered as proxy-compatible.

Waterfall is intentionally excluded because it is end of life. Velocity is the recommended starting point.
