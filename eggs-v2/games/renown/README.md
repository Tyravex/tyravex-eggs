# Renown

Minimum Tyravex Panel: **1.0.0-rc.51**; agent **0.5.0-rc.40** with
`service.steamcmd.renown.v1`. Native Linux amd64, including Linux containers
on Windows Docker Desktop. This first Egg supports the reviewed stock Survival
world. The initial Vestibule map is a staging map, not a separate FFA profile.

## Distribution and limits

The original Tyravex installer uses anonymous Steam **App 1512690**, ordinary
public installation syntax and a mandatory Linux ELF64 check. Reviewed public
build **25786307** contains **48,009 files / 10,049,618,668 bytes**. The binary
`Renown_Combat/Binaries/Linux/Renown_CombatServer-Linux-Shipping` has SHA-256
`bf010a45a7f436b012e77af9c80b51d7d0535d62d7c2087e46e44079ad9ff516`.
Steam distributions can change; these figures identify the tested build.

No Wine, Proton, game client or separate music package is installed. No audio
files were found in the dedicated-server depot. Audio output is disabled.
Vendor scripts are not executed or copied into Tyravex. Retain vendor notices.

Default limits are **8 GiB RAM / 16 GiB disk** plus owner-data and backup
headroom. Consider **12 GiB or more RAM** for headroom and larger worlds.
A 12 GiB empty-server probe measured about 5.16 GB anonymous memory and 571 MB
file cache, roughly 5.4 GiB total; no OOM occurred. An earlier cold-cache probe
reached the 8 GiB cgroup peak without OOM. Neither proves capacity under player
load. MAX_PLAYERS is bounded to 1–16; MAX_TICK_RATE to 20–60, default 30.

## Assigned network

Two adjacent **UDP** allocations are reserved: primary game and primary + 1
beacon. The primary cannot exceed 65534. No query/A2S, RCON or public TCP port is
published. The vendor SDK opens a variable TCP listener on **127.0.0.1**; it is
not a fixed public authentication port and must not be allocated to clients.
Port arguments use the panel allocations, never user-supplied launch flags.
Keep the vendor's authentication, TLS and encryption settings enabled.

The native Survival map is `/Game/Core/Maps/AlgaraIsle/RSurv-AlgaraIsle_p`.
Authenticated client joins, public discovery and player-count queries remain
deployment checks; a listening UDP socket alone does not establish these.

## Private configuration and saves

SERVER_NAME accepts 1–64 ASCII letters, digits, spaces or `._()-` and starts
with a letter or digit. JOIN_PASSWORD and ADMIN_PASSWORD are optional and
accept 12–64 ASCII letters, digits or `._~+/-`. Blank administrator input
retains a valid private owner password or generates a random value, never a
shared default. Set an explicit strong password for intended in-game use.
No administrator operation was exercised with an authenticated player.

SAVE_NAME accepts a stem of up to 32 ASCII letters, digits, underscore or dash,
starting with a letter or digit. Blank input preserves the owner's current
GameSaveName or uses **Tyravex** on first installation. The case-insensitive
names SaveGameMetaData, PlayerFactionSaves, AdminWhitelist and PlayerTokens
are reserved because native account metadata shares the save directory.
Selecting another world does not delete the old save. Back up before switching.

The installer reads only the two compiled Linux EOS integration fields from
bounded Steam app metadata. It never executes Steam-provided flags or embeds
actual integration values in Tyravex source. A private temporary metadata file
is removed on success and failure. Persistent vendor data is stored in
`.tyravex-renown/vendor-auth.json`, mode 0600.

Game.ini, Engine.ini and OnlineSubsystemRedpointEOS.ini under
`Renown_Combat/Saved/Config/LinuxServer` are private mode 0600 files. The
actual `OnlineSubsystemRedpointEOS.EOSNetDriver` receives the tick-rate
setting; changing only IpNetDriver would target the wrong driver. The UE SystemSettings t.MaxFPS cap is also managed: actual native world startup logs verify 30 instead of the previous 60.
Owner comments, arrays and unrelated settings remain intact. PrivateSession
defaults to True on first install and preserves a valid existing owner choice.
EnableRCON is forced False; credentials do not enter process arguments or logs.
Bounded atomic descriptor-based writes reject symlinks, special files, excessive
sizes, malformed headers, duplicate/misplaced managed fields and controls.
Change configuration while stopped. Normal Renown shutdown rewrites INI files and removes unknown owner sections. A focused native-process supervisor forwards signals and restores the exact bounded configuration snapshot after clean termination, without rolling back world or account saves. Unclean termination does not claim configuration recovery; retain backups.

## Lifecycle and backups

Console is **output only**. Normal Stop sends **SIGINT**, allows 120 seconds
and does not implicitly Kill. Reviewed native cleanup returns **130**;
acceptance additionally checks engine cleanup, no crash and no OOM.
Back up the **entire stopped service**, especially Renown_Combat/Saved and
.tyravex-renown. Native GVAS saves include world data and account/moderation
metadata. Two full actual-agent cycles retain owner files and load the saved
world. A separate third start exercises Stop during native initialization. The signal relay waits for the Survival world and a short readiness grace, bounded by 90 seconds within the 120-second stop budget, before forwarding the requested signal. This avoids the vendor SIGSEGV observed with an early direct SIGINT; it does not claim that a permanently stuck initialization can always stop cleanly. Tests do not establish flushing pending actions of a connected player.

Authenticated joins, public listing, administrator actions, mods, live-player
state persistence and load capacity remain deployment checks.
The supplied Renown banner is preserved unchanged.

References: [Steam dedicated-server metadata](https://steamdb.info/app/1512690/config/),
[Renown configuration guide](https://nodecraft.com/support/games/renown/how-to-configure-your-renown-server).
Implementation is original Tyravex code; no third-party Egg scripts are copied.
