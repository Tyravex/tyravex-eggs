# Craftopia: persistence acceptance pending

This original Tyravex candidate is deliberately excluded from the installable
registry, provisioning schema and agent capability list. Do not import it as a
working Egg. Both supplied banners are variants of this one candidate.

Isolated Linux SteamCMD installation of App ID 1670340 succeeds. The native
process runs with 8 GiB RAM and binds the assigned UDP port. The installed files
occupy about 11.5 GB; reserve at least 16 GiB disk. The original INI handler
preserves world selection, manages the allocated transport and uses optional
defaults from the game's installed DefaultServerSetting.ini without bundling it.

On 2026-12-29 the acceptance test did not observe a nonempty
DedicatedServerSave directory after ten minutes, including a final attempt with
the complete provider defaults. The process remained running; this is not proof
that the Linux executable is unavailable. The older World is loaded! message was
not emitted by this build. Headless Unity shader and telemetry warnings appeared.

An actual licensed-client join, save and stop/restart/rejoin test is required to
verify world persistence before enabling the candidate. A listening socket alone
does not establish that progress is saved. No game credentials were used, and no
Wine/Proton execution or third-party installer code is included.
