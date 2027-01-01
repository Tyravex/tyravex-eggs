# Rust — Standard, Auto Wipe and Staging

Minimum Tyravex Panel: **1.0.0-rc.62**. Requires agent **0.5.0-rc.51**
advertising `service.steamcmd.rust.v1` and its matching workspace helper.

One original Tyravex Egg owns three profiles of the same official Linux amd64
dedicated server (Steam App 258550, anonymous public or staging branch). Standard is the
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

## Separate Staging installation

Egg 1.1.0 adds Staging as a profile of this same Egg, with its own supplied banner.
It requires the agent capability service.steamcmd.rust.staging.v1. Standard and
Auto Wipe explicitly install the public branch; Staging explicitly installs staging.
No arbitrary beta name, install command or owner-supplied Steam credential is accepted.
Existing Egg 1.0.0 definitions remain valid and keep their original two profiles.

Choose a separate test service before installation. Profile selection does not
switch an installed branch, reinstall, update at startup, wipe a world or create a
schedule. A protected installation receipt prevents starting a selected profile
against another installed branch. Existing stable services without this receipt
remain compatible. Staging requires the receipt from a successful new installation.
Do not downgrade or reuse a production world on staging without a verified backup
and an explicit, reviewed migration. Staging never enables Auto Wipe schedules.

Validation uses an isolated native Steam installation, two saved-world starts/stops,
private WebRCON, assigned-port repair, persistent owner files and refusal of scheduled
wipe. This is not a player-load, public-routing, mod or cross-branch world test.

Final Rust Staging acceptance: native build 27807961, complete matching Steam BetaKey/installation receipt, two real-manager saved-world cycles in 64.41 seconds, private console, managed UDP, owner files and refused automatic wipe. Minimum available Windows RAM: 29059846144 bytes. Ten selected Linux boundary tests, 513 backend suites / 4102 tests, 337 frontend files / 1619 tests, 39 public-type tests and 70 isolated PostgreSQL/Redis suites / 375 tests passed. No live panel, agent or existing service was changed. Player joins, public routing, load and production-world conversion remain deployment-specific.
