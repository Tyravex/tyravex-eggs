# Core Keeper: graceful shutdown acceptance pending

This original native Linux candidate is deliberately excluded from the registry,
provisioning schema and advertised agent capabilities. It is not installable.
The supplied banner is retained for a future accepted implementation.

Steam App ID 1963720 installs anonymously. The game starts with its own Steam
libraries and a private software OpenGL display, creates a session and opens
the assigned direct-connect UDP port. The game files document named world modes
and a persistent data directory; no Wine or remote installer scripts are used.

On 2026-12-29 normal shutdown failed the isolated acceptance window. Application
stdin q did not stop the server. SIGTERM reached the native game (Got quit
request), but it did not exit within 120 seconds. Tests also covered an isolated
Xvfb session, a Docker init process, the game's bundled Steam libraries and a
minimal 1x1 display. Cleanup killed only disposable test resources; this is not
accepted as a safe normal stop and does not establish world-persistence safety.

Before enabling this candidate, verify save and graceful shutdown on the current
game build, then repeat installation/start/port/stop/fresh-restart acceptance.
A licensed-client change/save/rejoin test is still required. Do not mask the
failure by silently killing the production process or declaring a socket healthy.
