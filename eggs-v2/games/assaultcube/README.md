# AssaultCube

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex native archive recipe for AssaultCube 1.3.0.2 (official Linux
artifact filename includes `RC1`). Requires the matching panel and agent capability
`service.native-archive.assaultcube.v1`, 512 MiB RAM and 1024 MiB disk minimum.
The compiled artifact URL, exact 52,071,427-byte length and SHA-256 cannot be
replaced by catalog or user input. This is a checksum-pinned vendor download,
not an upstream signed-release claim. No Steam application, account, Wine,
external installer script or Pterodactyl code is used. The existing reviewed
native runtime image is reused; its Steam tooling is not executed.

The installer accepts only an empty service project, rejects traversal, links,
devices, duplicate paths and oversized extraction, then commits the staging
directory atomically. Vendor licenses stay with the downloaded installation;
game binaries and media are not redistributed in this repository.

The panel allocates two identity-mapped UDP ports: game and query at game + 1.
Ports are forced on each start; owner command-line config files are not loaded.
The default is LAN-only and unlisted. To enable public discovery, generate your
own server key in the official client with `authkey new server`, copy the
64-character lowercase hexadecimal private key from `config/authkeys.cfg`
into the protected SERVER_KEY field, then set LAN_ONLY to false. Never share
the key in logs or support messages. The launcher writes it atomically to a
private file outside the editable project and passes only that file path.
Public discovery and real player joins require target-network acceptance.

Server name and player count (1–16) are editable. Logs stream through the panel;
interactive input is not supported by this game recipe. Normal stop uses SIGINT
and waits up to 60 seconds without implicit SIGKILL. First installation,
both UDP listeners, managed Docker bindings, normal stop and fresh restart
passed on isolated Linux containers. User map rotation, admin passwords and
other application files can be edited in Files; use config/serverpwd.cfg for
admin passwords instead of exposing them in command arguments. Back up these
files before changing game versions.

Official references:
- https://assault.cubers.net/download.html
- https://assault.cubers.net/docs/server.html
- https://assault.cubers.net/docs/commandline.html
