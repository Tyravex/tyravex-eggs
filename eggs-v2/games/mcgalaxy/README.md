# ClassiCube / MCGalaxy dedicated server

Minimum Tyravex Panel: **1.0.0-rc.45**; agent **0.5.0-rc.34** and
`service.native-archive.mcgalaxy.v1`. Native Linux amd64 containers, including
Linux containers on Windows Docker Desktop. No Wine or Proton.

## Reviewed standalone runtime

One Egg builds official **MCGalaxy 1.9.5.5** sources, 4,229,672 bytes,
SHA-256 `f5e62a8c0d826babd8aae960e32592f16428eeb6ed20d2ed5f148cf91463a78d`.
Only the two upstream standalone project target frameworks change from net6.0
to **net10.0**; trimming and single-file packaging are disabled. The fixed
SQLite-only build restores against an empty local feed, without NuGet downloads.
The service image contains the compiled app and .NET10, system SQLite and
corresponding patched sources with original license notices. No SDK, MySQL
driver, remote compiler, Mono or obsolete .NET6 runtime is required.
Upstream dual ECL2/GPL3 notices are retained. Tyravex adapter code is original;
no Pterodactyl implementation is copied.

Start with **512 MiB RAM /512 MiB disk** plus map and backup headroom.
The limits cover a small empty-map acceptance test, not player-load capacity.
Initial image building is bounded to one CPU and2GiB RAM; later services reuse it.

## Identity, allocation and configuration

The panel assigns **TCP25565** by default and enforces it at every start.
ClassiCube is not Minecraft Java; Java Minecraft Tools do not apply.
MAX_PLAYERS accepts1–32. SERVER_NAME accepts at most48 safe ASCII characters.
WORLD_NAME accepts1–32 ASCII letters/digits/underscore/hyphen, starting with
a letter or digit. It is a filename stem, never a path.

Public listing defaults off. Unlisted is not private: valid ClassiCube accounts
and official HTTPS identity verification remain required, including LAN clients.
There is no shared joining-password field in this profile. Use the optional
USE_WHITELIST setting plus native whitelist commands to restrict account access.
Do not disable verification or forward arbitrary client IPs to bypass login.
Internet access to the official identity provider is required for real joins.
The public/private-listing option does not change this authentication contract.

Managed properties force the assigned port, name, capacity, world and identity
settings. They disable internal updates/restarts, MySQL, IP forwarding, webclient,
IRC and account-plus metadata. Other owner properties and comments are preserved.
The launcher sets a private umask because upstream replaces properties on save;
new configuration and identity files remain private. Symlinks, duplicate keys,
multiline injection and special files fail closed.

## Maps, SQLite and console

The first start creates a small native `levels/main.lvl` map and `MCGalaxy.db`.
The complete service volume, including properties, ranks, levels and SQLite,
belongs in protected stopped-service backups. Existing native maps are validated
with bounded gzip/section parsing before upstream can silently regenerate an
unreadable main map. Legacy formats must be converted to the current native
format before import; arbitrary Java worlds are not compatible.

Native console commands work without a shell. For example, `/save main` saves
the default map and `/map main motd Your message` changes its message.
Normal Stop sends `/shutdown 1` and waits for the application's save/close.
Two cycles produced normal exit0, no OOM, reloaded map properties and an intact
SQLite database. Kill is not a substitute for saving. Binary self-update and
internal restart commands are disabled because the panel owns the reviewed build.

Acceptance covers real TCP identity rejection for an invalid account, native
console commands, saved map reload, assigned-port inspection, private-file modes,
SQLite integrity, owner-file preservation and two normal exit0 cycles.
It does not claim successful authenticated player joins, public listing,
custom plugin compatibility, NAT/firewall reachability or loaded-world capacity.

Sources: [official release](https://github.com/ClassiCube/MCGalaxy/releases/tag/1.9.5.5)
and [upstream repository](https://github.com/ClassiCube/MCGalaxy).
