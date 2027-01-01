# Holdfast: Nations At War

Minimum Tyravex Panel: **1.0.0-rc.56**

Minimum Tyravex Agent: **0.5.0-rc.45**

One original Tyravex Egg offers the reviewed **Nations At War** and **Frontlines** profiles.
Choose the profile before installation. It pins a native Linux dedicated server
(Steam App 1424230, anonymous public branch), never a Windows compatibility layer.
The supplied banner is preserved unchanged.

## Resources and ports

Defaults are 4 GiB RAM, 16 GiB disk and 8 slots (allowed 1–16). Reserve additional
space for backups and Steam updates. Empty-server acceptance does not establish
player-load capacity. The game port must be 1024–65534; the query port is game + 1.
Both are UDP. No public RCON, administration TCP socket or legacy communications
port is published. Configure routing and firewall rules for both assigned ports.

## Private configuration and profiles

The profile owns `configs/tyravex-nations.txt` or `configs/tyravex-frontlines.txt`.
Edit rotations while stopped. Recognized owner rotation/settings are retained,
but assigned ports, slot limits and profile era are reapplied before every start.
Imports and native auto-restart/shutdown directives are rejected or removed to
keep the panel authoritative. Do not copy upstream launch scripts into startup.

Server names are bounded ASCII. Optional join/admin passwords accept 12–64
characters from `A–Z a–z 0–9 . _ ~ + / -`. Empty JOIN_PASSWORD opens joining.
Empty ADMIN_PASSWORD retains a valid owner password or generates a private random
value; it never installs a shared password. Configuration is private mode 0600,
and credentials are not passed on the process command line.

## Operation and backups

The tested native build stops using SIGINT with exit 0 and no OOM. Console is
output only: no stdin or remote console delivery is advertised. Game rounds have
temporary match state, not persistent worlds. Back up the full stopped service,
especially `configs` and `state` moderation data; owner files survive restart.
Logs remain inside `logs` / `logs_archive`.

## Evidence and limits

Build 27264240 was tested natively: 577 files / 10,354,442,530 bytes. Both profiles
answered A2S with the expected map, 8-slot limit and private-server flag; game and
query UDP listeners were observed. Restart retained owner files and enforced
assigned ports. A legacy third-port assumption was rejected after native inspection.
Authenticated client joins, public routing, custom maps/mods, moderation with
connected users and sustained player load remain deployment checks.

[Publisher hosting guide](https://wiki.holdfastgame.com/Server_Hosting) and
[publisher configuration reference](https://wiki.holdfastgame.com/Server_Configuration).
