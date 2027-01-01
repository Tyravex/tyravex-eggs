# HumanitZ

Minimum Tyravex Panel: **1.0.0-rc.52**

Minimum agent: **0.5.0-rc.41**

Original native Linux amd64 recipe for Steam App **2728330**, compiled branch
**linuxbranch**, reviewed build **26602664**. The public branch differs and is
not substituted automatically. No Wine, Proton, client files or remote Egg
scripts are executed. The supplied banner is preserved unchanged.

## Resources and network

Default **6 GiB RAM / 4 GiB disk**, with additional world and backup headroom.
The empty second probe measured about 3.24 GB anonymous memory plus 662 MB
file cache; its peak was 4.48 GB. A first 4 GiB limit hit memory pressure
without OOM. These are empty-server observations, not player-capacity claims.

Two adjacent allocated UDP ports map to game and query. The primary cannot
exceed 65534. Both native listeners were verified. **A2S did not respond**;
public discovery and authenticated client joins remain deployment checks.
The vendor port guide mentions RCON for ping and some connections; this Egg
deliberately disables RCON and exposes no public plaintext TCP endpoint.
Do not treat listening ports or native startup as proof of client connectivity.
Keep Steam authentication, certificate verification and vendor security intact.

## Configuration and saves

One Egg selects **PvE/PvP** through SERVER_MODE. MAX_PLAYERS is bounded to
1–16 and MAX_TICK_RATE to 20–60 (default 30). SERVER_NAME accepts up to
64 ASCII letters, digits, spaces or ._()-, starting with a letter or digit.
Optional JOIN_PASSWORD/ADMIN_PASSWORD accept 12–64 ASCII letters, digits
or ._~+/-. Credentials are private INI values, absent from process arguments
and reviewed logs. Blank administrator input retains a valid owner value
or generates a private random password, never a shared default.

SAVE_NAME accepts up to 32 ASCII letters, digits, underscore or dash,
starting with a letter or digit. Blank input preserves the owner world,
falling back to DedicatedSaveMP on first installation. Choosing a different
world does not delete the previous one. Back up before switching.

HumanitZServer/REF_GameServerSettings.ini is read as bounded installed data
and seeds only a missing GameServerSettings.ini. Owner comments, unrelated
world rules, SearchID, autosave interval and GVAS saves remain intact.
VoIP is disabled. Tick rate uses Engine.ini [SystemSettings] t.MaxFPS,
confirmed by native world startup logs. Atomic descriptor-based writes use
mode 0600 and reject symlinks, special files, excessive sizes, malformed
headers, duplicate/misplaced managed fields and control characters.

## Lifecycle and backups

Console is **output only**. Normal Stop sends **SIGINT**, allows 120 seconds
and never silently accepts a forced Kill. Native engine cleanup exits **130**.
Two native probes and actual-agent cycles check startup, retained settings,
GVAS save files, allocated UDP sockets and cleanup without OOM or signal 11.
Authenticated player actions and flushing their pending state are not tested.

Back up the **entire stopped service**, especially
HumanitZServer/GameServerSettings.ini and HumanitZServer/Saved. Edit owner
settings only while stopped. Mods, public routing, live-player persistence,
discovery and load capacity require deployment tests.

References: [official Linux server guide](https://humanitz.wiki.gg/wiki/Dedicated_Linux_Server:_Manual_Install),
[port guide](https://humanitz.wiki.gg/wiki/Port_Forwarding),
[native server commands](https://humanitz.wiki.gg/wiki/Server_Commands_Compendium).
Implementation is original Tyravex code; vendor notices are retained.
