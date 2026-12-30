# Factorio Headless

Minimum Tyravex Panel: **1.0.0-rc.14**. Agent installer capabilities are also required.

Original Tyravex native archive Egg for official Factorio Headless 2.1.28,
Linux amd64. Requires `service.native-archive.factorio.v1`, 2048 MiB RAM and
2048 MiB disk. The reviewed 62,999,124-byte official XZ archive, versioned URL
and provider-published SHA-256 are fixed in the panel and agent. No mutable
latest-version URL, external installer script or Steam account is used.

The panel assigns one identity-mapped UDP game port. Server name, player limit
(1–128) and optional game password are editable. Public discovery is disabled
by default. To enable it, enter your own Factorio username and authentication
token and disable local-only mode. This controls discovery, not the firewall.
Player account verification stays enabled. Tokens/passwords are stored in
private 0600 configuration outside the editable project, absent from process
arguments. This Egg does not request your Factorio account password.

Saves and mods persist under `project/factorio/userdata`. When there is no
save, the reviewed vendor binary creates one basic-game world. Creation uses
an owned temporary name and atomic no-overwrite publication. Existing worlds
and custom mod lists remain intact. Later starts load the latest save. Empty,
special or linked save paths are rejected rather than overwritten. New default
mod lists enable the base game and disable bundled expansion mods; owners can
change their mod list separately. No automatic mod download/update is claimed.

Private settings enable server autosaves every ten minutes with three slots,
pause when empty, verify player accounts and restrict commands to administrators.
RCON is not exposed. Normal stop uses SIGINT and waits up to 120 seconds for
saving; forced termination is never an implicit fallback. Console output is
available; interactive input is not enabled by this recipe.

Actual isolated installation, creation of a nonempty save, game UDP listener,
Docker mapping, graceful stop and fresh restart passed. Separate tests check
preservation of an existing world/mod list, private credentials, atomic save
publication and linked-file rejection. Real player progress and public listings
still need target-network acceptance. Preserve backups before software changes.
Vendor licenses remain installed; this repository does not redistribute game
binaries or copy third-party installers.

Official references:
- https://factorio.com/download
- https://factorio.com/download/sha256sums/
- https://wiki.factorio.com/Multiplayer
- https://wiki.factorio.com/Command_line_parameters
