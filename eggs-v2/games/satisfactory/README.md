# Satisfactory

Minimum Tyravex Panel: **1.0.0-rc.57**

Minimum Tyravex Agent: **0.5.0-rc.46**

This original native Linux Egg installs the official dedicated Steam App 1690800
on the anonymous public branch. The supplied banner is unchanged. The reviewed
public build is 27395949 (1,182 files / 2,908,548,599 bytes). The native executable
is Engine/Binaries/Linux/FactoryServer-Linux-Shipping, not a copied shell wrapper.

## Resources and networking

Defaults are 8 GiB RAM, 16 GiB disk and four slots (allowed 1–4). Reserve disk
headroom for updates and backups; empty-server tests do not establish player-load
capacity. The primary port is 1024–65534 and is allocated for both UDP and TCP.
Reliable messaging uses TCP at primary + 1. Both numbers must be available in the
node pool. This replaces the vendor default reliable port 8888 with a per-service
allocation. Do not expose obsolete query/beacon ports 15000 or 15777.

## First ownership and world

ADMIN_PASSWORD is required: 12–64 characters from A–Z, a–z, 0–9, . _ ~ + / -.
JOIN_PASSWORD is optional and must differ from the administrator password. An empty
join password permits public joining after initialization. Credentials stay out
of native arguments and visible output. The first server binds reviewed sockets
to loopback, claims ownership with the chosen password, obtains an application
token and creates the initial world through the local HTTPS API. Only after a
confirmed save and shutdown does it start on the public bind address.

WORLD_NAME is a bounded ASCII name; STARTING_LOCATION selects the initial region.
The tested region is Grass Fields. Other declared stock region names are not
client-join certifications. These choices do not delete, replace or regenerate
an existing world. An interrupted creation is retained as a recovery-required
state instead of blindly submitting another create request.

## TLS, operation and backups

Each service has its own private self-signed certificate. Local control trusts
only that certificate and keeps hostname and peer verification enabled. The
in-game Server Manager may ask the owner to trust the service certificate; check
its fingerprint against the service-owned file. Custom public certificates and
renewal require a deliberate operator-managed replacement while stopped.

Native API response fields use lower camel case. Current creation also requires
mapName, bSkipOnboarding and gameModeSettings. Map loading can suspend HTTPS; the
launcher reconciles the running world instead of repeating a timed-out creation.
Application tokens survive restarts. Password changes retain an authorized
application token; they do not silently revoke other integrations. If an owner
revokes application tokens, stop and reconcile the integration rather than
disabling authentication or retrying passwords.

SIGTERM requests an explicit world save and authenticated API Shutdown. A normal
accepted stop ends 0. Console is output only. Back up the full stopped volume:
project data, hidden .steam-home saves/ServerSettings, private .satisfactory state,
and FactoryGame/Certificates. Restoring a certificate or token independently of
its server settings can break control. No forced-kill fallback is a successful stop.

## Verification limits

Isolated native probes verified certificate validation, ownership, application
token authorization, explicit save, reload of the same world, four slots and API
Shutdown exit 0 without OOM. The original proposed launcher also verified private
bootstrap and controlled password changes. Full isolated agent-manager acceptance
completed two starts, verified the retained world and owner file, local TLS and
assigned listeners, and stopped both times through the native API with exit 0 and
no OOM. A separate stop-during-initialization test saved and stopped without
launching a public instance. Closed catalog and filesystem/API boundary tests
also pass. Authenticated game clients, public routing, long-running factories,
modded servers and player load remain deployment checks.

[Dedicated server reference](https://satisfactory.wiki.gg/wiki/Dedicated_servers)
and [native HTTPS API](https://satisfactory.wiki.gg/wiki/Dedicated_servers/HTTPS_API).
