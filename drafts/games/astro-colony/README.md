# Astro Colony - network acceptance pending

Original Tyravex native Linux candidate, anonymous Steam application 2934900.
It is deliberately absent from the installable registry, schema, compiled
recipes and agent capabilities. The supplied banner is retained here.

Six disposable attempts on 2026-12-29 installed the native files and received
valid A2S responses. They did not establish the complete game readiness and
stop/restart acceptance required for publication. The runtime logs initialize
the Steam game-server API but report a CreateSession/local-player identity
warning. A query socket stayed open; the expected game socket did not remain
open and the documented server-create success message was absent.

Experiments covered the shipped Steam AppID working directory, exact Unreal
INI section spelling, a nonempty map name and official Valve Redistributables
(application 1007). These did not establish a working join path. Steam virtual
ports and direct UDP listeners must not be conflated: a licensed client join
and saved-world restart test are still needed before diagnosing a vendor bug
or activating this candidate. No authentication checks were disabled.

The intended game port is fixed UDP 7777 with a separate query allocation.
The archived experimental implementation contains strict allocation guards,
bounded atomic configuration writes and tests. Do not substitute an arbitrary
port, advertise a successful installation or activate the Egg until the actual
connection path, normal shutdown and fresh restart are accepted. No upstream
installer script or description is included.
