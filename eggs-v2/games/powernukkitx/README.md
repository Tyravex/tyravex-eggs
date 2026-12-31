# PowerNukkitX (Bedrock)

Minimum Tyravex Panel: **1.0.0-rc.40**. Requires agent **0.5.0-rc.29** and
`service.native-archive.powernukkitx.v1`. Native Linux amd64 containers,
also on Windows Docker Desktop using Linux containers. No Wine or Proton.

## Reviewed artifact and license

The original Tyravex adapter pins the official 3.0.8 JAR, **94,186,993 bytes**,
SHA-256 `f8cbc33827b05d449b1186f8474fb515a76cf13440a11301cd4134f1ab902da5`.
Only `org.powernukkitx.JarStart` is accepted. Vendor JAR metadata says
3.0.8-SNAPSHOT; the official release tag identifies Bedrock 1.26.70 /protocol2259.
The game requires Java21. A game-specific runtime layer adds Ubuntu Noble's
reviewed `python3-yaml=6.0.1-2build2`; other Java games keep their existing image.
No vendor binary or third-party Egg code is redistributed in this repository.
Keep upstream notices. Set **ACCEPT_LICENSE=true** only after reviewing the
upstream LGPLv3 software license. It defaults to false and prevents startup.

## Networking and configuration

Reserve **1 GiB RAM /1 GiB disk**, plus world/plugin/backup headroom.
An empty-server test is not a production player-load guarantee.
The pinned release uses **NetherNet**, not Java Edition or classic RakNet.
TCP signalling and UDP media share the assigned port, default19132.
UDP peers are created on demand: a listening TCP endpoint does not prove a
successful authenticated game-client connection or NAT media routing.
The initial profile uses built-in signalling, no external NXS service,
STUN/ICE servers, proxies, Query listener or bStats. Xbox authentication
and auto-save remain enabled. Public/NAT deployments need their own client
connectivity checks and may require future separately reviewed discovery options.

The server reads **pnx.yml**, not server.properties, and rewrites YAML during
startup. The bounded safe loader rejects aliases, tags, duplicate keys,
excessive nesting, multiple documents and non-regular files. Atomic private
writes reapply allocation/name/slots while retaining other owner settings,
worlds, gameplay rules, player files and plugins. Advanced unsupported YAML
is rejected without replacing the input. The reviewed first profile supplies
no plugins or mods. Preserve **keys/identity.pem** across restarts and include
it in private backups. Do not expose this key in logs or downloads.

## Console, lifecycle and test limits

Console supports native `list`, `save-all` and `stop`. Normal Stop waits for
the server's world-unload completion and exit0 without OOM or forced kill.
Native extraction uses a private executable service-volume directory;
the protected global /tmp policy remains unchanged.

Acceptance checks a fresh real-manager installation, native HTTP signalling,
assigned configuration, explicit license gate, private file modes, saved
world metadata, unchanged identity, owner gameplay preservation and two
normal save/stop cycles. Authenticated game-client joins, NAT/UDP peer media,
plugin compatibility and production player-load remain deployment checks.

Sources: [official release](https://github.com/PowerNukkitX/PowerNukkitX/releases/tag/3.0.8)
and [upstream repository](https://github.com/PowerNukkitX/PowerNukkitX).
