# Multi Theft Auto: San Andreas

Minimum Tyravex Panel: **1.0.0-rc.37**. Requires agent **0.5.0-rc.26** and
`service.native-archive.multi-theft-auto.v1`. Native Linux amd64 containers,
also on Windows Docker Desktop using Linux containers. No Wine or Proton.

## Official packages and reproducibility

This original Tyravex adapter installs the official recommended MTA:SA
**1.6.0 build 24159** server, base configuration and stock resources:

| Package | Bytes | SHA-256 |
| --- | ---: | --- |
| Linux x64 server | 12,777,771 | `3258833f4f3b70e229841df6179ced37e65c50d461635402dc84553887893774` |
| Base configuration | 11,372 | `161beb7823bc77df9952339e6e7048c61a426bd186ff6313e1e50b3b61804465` |
| Stock resources | 6,228,354 | `e169afabef6b897f66d384c29aff41fedab4c22143e9adad05343236c9077622` |

All three packages must pass verification and bounded extraction in the
same private staging tree before the project is committed atomically.
No downloaded installer runs and no existing owner project is replaced.
Vendor URLs are rolling, so changed upstream bytes fail closed until a new
reviewed recipe is published. A digest identifies reviewed bytes; it is not
a vendor signature. Do not remove upstream LICENSE/NOTICE or resource
licenses. No vendor binary, resource code or third-party Egg is redistributed
by this catalog. The GTA client and its assets remain the player's property.

## Allocation and default profile

Reserve **512 MiB RAM /1024 MiB disk** plus resource/player/backup headroom.
The empty-server minimum is not a production player-load recommendation.
One Egg starts the stock **play/Freeroam** mode. Owner resource and map
choices belong in that same service rather than duplicate Eggs.

The panel owns the identity-mapped gameplay UDP port (default22003), resource
HTTP TCP port at **+2** (22005), and ASE query UDP at **+123** (22126).
The primary allocation must be at most65412. LAN_ONLY=true disables ASE
listing/query; it does not block connections to the game or HTTP listener.
The reserved ASE mapping is inactive in that mode. Required resource HTTP
remains available to game clients; it is not a separate administrator port.
Verify public routing and client access on the actual deployment.

## Owner configuration and credentials

Bounded non-following atomic XML writes enforce the assigned ports, bind
address, slots, optional join password and protected log policy. Other owner
settings, resources, ACL, accounts and SQLite files persist. DTD/entity
declarations, duplicate single-value keys, malformed data, links, FIFOs and
oversized configuration are rejected rather than silently repaired.

Only the exact shipped sample has its default webadmin/resource-browser/
resource-manager/performance-browser/admin/ipb startup entries removed.
Later owner resource policy is retained. No default administrator account
or credentials ship. Create your own account using trusted console access
and the upstream ACL documentation. Ordinary console access has powerful
administrative commands: grant service console RBAC only to trusted users.

Optional **SERVER_PASSWORD** is a panel-encrypted game-join secret, separate
from administrator credentials. The vendor prints it on startup. A bounded
streaming relay masks the actual secret across output chunk boundaries;
native plaintext log files are disabled to avoid a second unsanitized copy.
The native child uses umask077 so its own configuration rewrites stay0600.
Normal console lines are forwarded immediately. Panel-managed values are
reapplied at the next start. Do not type new credentials into the console;
update the secret in the panel. Use Tyravex console history and backups.

## Acceptance and limits

Fresh official manager installation must confirm actual game UDP/HTTP TCP
listeners, native **sver** response, valid persistent SQLite, owner-marker
retention, correction of edited port/listing values, private file modes,
absence of the test password from logs and Docker command metadata, and
two clean **shutdown** cycles with SQLite-close receipt and exit0/noOOM.
Filesystem, three-package rollback and streaming-redaction tests also run.
This does not claim a licensed GTA client join, public discovery, arbitrary
custom-resource compatibility or production load. Back up the entire service
before changing packages, ACL or resources. Normal Stop waits60seconds.

Sources: [official Linux downloads](https://linux.multitheftauto.com/),
[Linux server guide](https://wiki.multitheftauto.com/wiki/Installing_and_Running_MTASA_Server_on_GNU_Linux),
[configuration](https://wiki.multitheftauto.com/wiki/Server_mtaserver.conf),
and [server commands](https://wiki.multitheftauto.com/wiki/Server_Commands).
