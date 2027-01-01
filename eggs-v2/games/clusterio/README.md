# Clusterio Standalone

Minimum Tyravex Panel: **1.0.0-rc.63**

Minimum Tyravex Agent: **0.5.0-rc.52**

This original native Linux amd64 adapter runs Clusterio 2.1.2 with Node
24.24.0 LTS and Factorio Headless 2.1.28. One service owns one controller,
one local host and one managed Factorio instance. It is not a multi-node
Clusterio fleet installer. Future compatible standalone variants should use
profiles of this Egg instead of duplicating the game. Existing Factorio
Vanilla remains a separate runtime with its own simpler lifecycle.

The compiled image pins the official Node and Factorio archive sizes/digests
and npm package-lock integrity. npm lifecycle scripts are disabled. Upstream
licenses/notices remain in their packages. Executables and npm dependencies
are root-owned image files rather than editable project downloads. No
Pterodactyl implementation or installer is incorporated. The supplied banner
is copied without image edits. No client audio/music is downloaded.

## Native access and allocations

Default resources are 3 GiB RAM / 4 GiB disk plus world and backup headroom.
MAX_PLAYERS is a native configuration bound, not a player-load certification.
The panel owns gameplay UDP (default 34197) and HTTPS TCP at gameplay + 1.
The Factorio wrapper rejects a different game port and translates RCON to
127.0.0.1:PORT without publishing an RCON allocation. Host configuration and
viewer permissions cannot grant a new host allocation.

After the first successful start, open project/clusterio-access.json through
Files and use its service-viewer token with the native Clusterio token login.
Treat the whole file as a secret. Do not copy tokens into service-card URLs,
logs, screenshots or chat. The viewer can inspect the instance and download saves. It cannot start/stop
instances, send console commands, create instances, read/change secret native
configuration, follow private logs, approve hosts, alter ports, install plugins
or update the runtime. Use Tyravex service permissions for power actions.
The viewer is not a Factorio game administrator. A co-user with Files read access
receives no additional management permission by reading this token.

The controller exposes HTTPS only. A private per-service self-signed EC TLS
certificate is created with localhost/127.0.0.1 SANs, valid for 365 days.
Internal host/CLI/health connections verify this certificate. Do not disable
certificate verification. For public access use a trusted HTTPS reverse proxy
and restrict backend access with administrator-owned network rules. External
DNS/IP names require a suitable trusted certificate/proxy; the local certificate
is not a public CA certificate. Maintain/renew it before expiry and preserve
the private key outside screenshots and exports. No plaintext token endpoint
is enabled. The native web interface is separate from the Tyravex dashboard.

LAN_ONLY=true is an explicit private-game choice with public listing disabled.
LAN_ONLY=false requires the owner's Factorio username/token; an authentication
failure never enables offline mode. SERVER_PASSWORD protects game joins.

## Persistent state and normal shutdown

The first initialization creates private controller identities and a scoped
viewer, approves only the unique matching loopback host, creates one pinned
instance/world, flushes native role state, then exposes HTTPS. An interrupted
initialization stays blocked for explicit recovery; it never silently creates
a replacement world. Later starts require the existing managed instance/save.
Selecting an Egg, restarting or enabling the catalog never reinstalls or wipes.

Stop first requests native instance stop/save, waits for completion, then stops
the local host and controller with SIGINT. A failed operation/child exit cannot
be reported as successful. Kill can lose changes. The Tyravex console emits
closed lifecycle markers only; pairing URLs, tokens and raw native exceptions
remain in private volume state. Arbitrary host-shell commands are not enabled.

Back up the full stopped volume, including project/instances, project/mods,
project/clusterio-access.json and hidden /app/.native-clusterio (database,
identities, tokens, TLS material and configs). A copy of only the saves cannot
restore controller identities. Live-volume backup consistency is not certified.
Do not delete installation.json to bypass a partial-initialization failure:
restore a verified complete backup or explicitly recreate an empty test service.

Pinned source identities and the npm lock are in the agent's reviewed
nativearchive/runtime/clusterio module. New upstream versions require a new
reviewed image/contract; no latest download or arbitrary remote script runs at
service startup. First acceptance uses separate disposable services without
owner secrets. Client joins, public routing, external hosts, mods, plugin data
sharing and sustained player load need separate validation.

Sources:

- https://github.com/clusterio/clusterio/releases/tag/v2.1.2
- https://github.com/clusterio/clusterio/blob/master/README.md
- https://www.npmjs.com/package/@clusterio/controller/v/2.1.2
- https://nodejs.org/dist/v24.24.0/SHASUMS256.txt
- https://factorio.com/get-download/2.1.28/headless/linux64

Native instance configuration, server settings and RCON credentials live under
the private /app/.native-clusterio/instances tree. Only a fixed relative link
from there points to project/instances/Managed Factorio/saves. The public Files
tree contains ordinary saved-world files, never private instance configs or a
link into private state. Startup explicitly selects world.zip rather than a
latest-file heuristic. Ordinary project backups cover worlds/mods; full-volume
backups additionally preserve complete controller and TLS identities.

Final acceptance: two real-manager cycles in 49.77 seconds preserve a saved Lua marker, assigned UDP/HTTPS and private RCON. Native viewer management denials, private administrator Stop followed by panel Stop and stack exit 0 without Docker OOM passed. Minimum available Windows RAM: 34572103680 bytes. Twenty-four Linux boundary tests, 4105 backend tests, 1619 frontend tests, 39 public-type tests and 375 isolated PostgreSQL/Redis tests passed. Client joins, public routing, external clusters, mods and player load remain deployment-specific. The live Docker panel and existing agents/services were not upgraded or restarted.
