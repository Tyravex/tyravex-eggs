# Sonic Robo Blast 2

Minimum Tyravex Panel: **1.0.0-rc.69**. Minimum agent: **0.5.0-rc.59**.

This original native Linux amd64 Egg builds SRB2 2.2.15 from upstream commit
`8701ef41f617c06e23a7b8ccd2199c160c5d1dd1`. Its `embedded-source` artifact
identifies the reviewed source-only ZIP compiled into the agent; the URL records
upstream provenance and is never downloaded by the generic archive installer.
The dedicated runtime downloads only pinned ranges containing the three required
non-music PK3s and original license notices. It never requests music.pk3 or the
complete client ZIP. GPL engine source and third-party notices remain in the image.
No Pterodactyl code is copied or relicensed.

The panel assigns gameplay UDP port 5029. RAM 512 MiB / disk 1 GiB and 2-32
configurable slots are limits, not multiplayer capacity certification. MAP_NAME
is a bounded map identifier (default map01); custom addons/maps require matching
owner-supplied files and compatible clients. No plugin download or arbitrary
catalog installer is executed. Existing projects are never silently overwritten.

Configuration and saves stay in the service volume. The root-owned engine always
receives the assigned port, name, slots and selected map after owner settings.
The console is available through a private TTY. Stop uses the ordinary quit command
and saves configuration; Kill can lose state. Back up the entire stopped volume.
Public master-server listing is off by default; direct UDP access requires correct
host routing/firewall rules. Client joins, arbitrary addons and sustained load must
be checked for each deployment; they are outside isolated acceptance.
