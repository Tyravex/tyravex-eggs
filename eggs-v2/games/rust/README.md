# Rust — Standard and Auto Wipe

Minimum Tyravex Panel: **1.0.0-rc.27**. Requires agent **0.5.0-rc.16**
advertising `service.steamcmd.rust.v1` and its matching workspace helper.

One original Tyravex Egg owns two profiles of the same official Linux amd64
dedicated server (Steam App 258550, anonymous public branch). Standard is the
default. Auto Wipe only makes reviewed schedule actions available: selecting
or installing the profile never creates a schedule or deletes a world.
The supplied Auto Wipe banner belongs only to that profile. Standard uses the
normal artwork fallback until a neutral Rust banner is assigned.

Allocate at least 12288 MiB RAM and 25600 MiB disk; increase both for larger
worlds, populations and retained backups. The panel reserves two consecutive
UDP ports: game and query. User configuration cannot override these ports.
Private WebRCON listens on container loopback TCP 28017 and is never published
or offered as an allocation. Rust+ companion networking is disabled by the
reviewed launcher. No Steam account, GSLT or public RCON secret is requested.

Editable settings are server name, player limit, seed and world size. Worlds,
blueprints and owner files persist under `project/server/tyravex`. A private
random control credential is held outside the editable project with mode 0600.
Rust requires this password as an internal child-process startup argument;
the agent command contains no password and the launcher redacts its output.
Do not treat this as protection from a privileged host administrator.

Console commands use private WebRCON, not a host shell. Normal stop sends
`quit`, waits up to 120 seconds and requires saved-world/shutdown evidence and
no OOM. Rust may report its own child exit 137 after saving: the raw code is
retained and accepted only with the current-start save, quit and zero-OOM
receipt. Arbitrary signal-137 termination is not a successful shutdown.

## Explicit Auto Wipe schedules

Before first installation, select Auto Wipe and save. In Schedules choose:

- **Wipe map:** removes only reviewed top-level procedural/barren map saves;
  blueprint databases remain intact.
- **Wipe map and blueprints:** additionally removes the reviewed blueprint
  database family. It does not delete configuration, bans, admins or Rust+
  identity data.

Each enabled schedule requires an explicit confirmation, stop permission,
file write/secret permissions and backup access. Enabling or editing an
enabled wipe requires fresh consent. Every execution stops the server,
creates and verifies a fresh complete project backup, verifies that selected
files did not change, then removes only the chosen file families. Backup
capacity must be available. Symlinks, partial backups and uncertain outcomes
block mutation. Resume after success is optional; failed or uncertain wipes
never automatically resume or repeat their destructive step. Installation
does not opt into an automatic reset, timer or forced monthly wipe.

Test evidence: actual isolated Steam installation, two starts, private console,
assigned-port correction, persistent owner data, nonempty saves on both stops,
and a map wipe following a verified full backup all passed. A blueprint marker
and owner configuration survived the real map wipe. Separate tests restore
selected files from safety backups and reject invalid scope, missing consent,
symlinks and insufficient backup budget. Public player joins, production-scale
maps and forced vendor wipe behavior still require deployment-specific tests.
Vendor licenses remain with the installed game; no game binaries are published.

Official references:

- https://wiki.facepunch.com/rust/Creating-a-server
- https://wiki.facepunch.com/rust/server-wipe-timer
- https://wiki.facepunch.com/rust/rust-companion-server
