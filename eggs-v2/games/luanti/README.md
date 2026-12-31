# Luanti with Minetest Game

Minimum Tyravex Panel: **1.0.0-rc.24**. Agent **0.5.0-rc.13** must advertise `service.native-archive.luanti.v1`. Linux amd64 Docker and Windows Docker Desktop in Linux-container mode are supported; no Wine or Proton is used.

This original adapter pins the **ROllerozxa headless Luanti 5.18.0** build, a provider linked by the official Luanti server documentation, and official **Minetest Game** source commit `2617ea9081882955f16a98bb0298fab656e351eb`. The headless engine is 2,697,648 bytes (SHA-256 `4ef7232b6b20303e595820b8fa33f3e71c74e0952fc6defeb7bdd45ae449114c`); game ZIP is 3,333,022 bytes (SHA-256 `674c682d964f32dd80f44d22493e61aafb4e2dcf6d23c76ad5a8b9838b17cb39`). Provider, engine and Egg versions are distinct. This is a third-party engine build, not an official Luanti binary release. No client or music package is downloaded.

## Runtime and resources

The existing reviewed native runtime supplies the system libraries; no new shared image is required. Minimum service allocation is **256 MiB RAM** and **512 MiB disk**. The lightweight compatibility probe used 128 MiB / one quarter CPU; full manager acceptance uses the advertised minimum. These are not concurrent-player capacity guarantees.

The panel assigns one **UDP** port, conventionally **30000**. `SERVER_NAME`, `MAX_PLAYERS` (1-64, default 8) and `LAN_ONLY` are configurable. `LAN_ONLY=true` disables public-list announcement; it does not restrict network access. Administrator firewall and service allocation determine reachability. Normal stop uses SIGINT and a 30-second deadline; application log output is available. Interactive ncurses command input is intentionally not advertised by this contract.

## Owner files and installation

Worlds, player data, owner mods and simple `luanti/minetest.conf` settings persist. Managed bind address, port, name, slots and listing policy are reapplied before each start; CLI also fixes the allocated port. Invalid UTF-8, nested/multiline settings, duplicate keys, links, FIFOs and oversized config files fail before replacement. The bounded atomic writer uses mode 0600. Convert complex settings explicitly rather than hiding parser conflicts.

The two pinned packages commit atomically into an empty project. Only regular files/directories are extracted; the engine's exact known `minetestserver -> luantiserver` compatibility alias is omitted and never materialized or followed. Other links, duplicate paths and limit violations fail. Downloaded installer scripts are never executed. Game Lua code runs only during normal server execution under the application's ordinary sandbox. Never disable the Lua sandbox or trust arbitrary third-party mods.

Installation leaves the service stopped. Real acceptance must prove a UDP protocol response, actual world/SQLite files, complete Docker allocation, two exit-0/no-OOM normal stops, fresh-start owner persistence and correction of an edited port. Local acceptance does not prove public routing, player joins or third-party mod compatibility.

The current upstream client is 5.18.1; its published security fixes concern client audiovisual processing. This headless build excludes the client. Keep clients and the node's reviewed runtime updated and re-review the headless provider when a newer build is available. This statement is a scope distinction, not a guarantee of absence of vulnerabilities.

Sources: [official server setup](https://docs.luanti.org/for-server-hosts/setup/linux/), [headless build](https://github.com/rollerozxa/luantiserver/releases/tag/5.18.0), [Minetest Game](https://github.com/luanti-org/minetest_game/tree/2617ea9081882955f16a98bb0298fab656e351eb), [upstream changelog](https://docs.luanti.org/about/changelog/#5180--5181).
