# Don't Starve Together

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex native Linux recipe for Steam application 343050. Requires
2 GiB RAM and 8 GiB service disk space. One Master world is supported; caves
and multiple shards require a separate reviewed lifecycle and are not spawned.

## Local and online modes

The default is the vendor-supported local/offline mode. It is not publicly
listed and does not use a Klei account token. The vendor restricts local servers
to primary UDP ports 10998–11018 and silently falls back to 10999 outside that
range. This recipe enforces the supported primary range in both modes. The
administrator must provide a UDP pool covering an available primary port and
the following two ports. No actual player join is claimed by the automated
process lifecycle test.

For online hosting, the owner supplies a server token from their Klei account
and disables local mode. Missing tokens are rejected by both panel and agent;
no ownership checks are disabled. The token is encrypted in panel storage and
never returned to the form. It is written atomically to the private cluster
token file, never passed in process arguments or printed to the service console.
Online login, player joins and persistent multiplayer progress require an owner
account and separate target-network acceptance.

## Files and network

Worlds and configuration persist under `project/storage/DoNotStarveTogether/Tyravex`.
The panel assigns gameplay, Steam authentication and Steam master UDP ports
as one atomic identity-mapped group. Managed ports are reapplied before launch;
owner game rules are preserved. Normal shutdown sends the fixed application
command `c_shutdown()` through private container stdin without an implicit kill.
Take backups before upgrading the game or changing worlds.

No third-party installer, startup wrapper or description was copied. This is
an original single-shard contract based on factual vendor parameters.
