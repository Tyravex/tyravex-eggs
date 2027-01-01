# Neverwinter Nights: Enhanced Edition

Minimum Tyravex Panel: **1.0.0-rc.61**

Minimum Tyravex Agent: **0.5.0-rc.50**

Original Tyravex native Linux amd64 adapter for the official Beamdog dedicated
8193.37-17 distribution (26c6e573). The immutable ZIP is 64,780,418 bytes,
SHA-256 e46444749cbd1f8238802b8c6d603ba8ed9252e6f1f835f2b5bd4933db6b96f3.
Its bin/linux-x86/nwserver-linux is actually ELF64/x86_64, 15,272,208 bytes,
SHA-256 d6d952826b671fc62c376dca912e87f1aa45d4aa81c620e912ceb4d8e051111d.
The official vendor package/notices remain intact; no remote install script runs.
The source banner is unchanged. No Pterodactyl implementation is incorporated.

## Install an environment, then provide your own module

The dedicated download contains no playable campaign/module. Upload an authorized
module under project/user/modules/NAME.mod through Files, together with required
HAK/TLK resources in user/hak and user/tlk. MODULE_NAME is the filename stem,
1–16 ASCII letters/digits/underscore/hyphen, starting with a letter or digit.
Do not add .mod or a path. Missing/invalid files block startup. This Egg does not
download or reconstruct campaign content, audio, client resources or mods.

Default resources are 2 GiB RAM / 2 GiB disk plus module/save/backup headroom.
MAX_PLAYERS is 1–64 (default 8), a configuration range rather than load certification.
The service owns one assigned UDP gameplay port, default 5121. No adjacent port,
RCON endpoint or public admin API is invented. Public listing defaults off;
ADVERTISE_ONLINE enables the native public listing explicitly.
JOIN_PASSWORD and DM_PASSWORD are optional 12–64-character safe ASCII secrets.
They remain in protected environment transport and child-native arguments inside
the container, not the host Docker command. Configured secrets are redacted from
console lines and oversized lines are omitted. Trusted service/host administrators
can inspect their own process: console masking is not isolation from them.

## Persistent native world and shutdown

Normal Stop or console quit requests forcesave 2 tyravex, requires the native
"Server: Save complete" acknowledgement and a newly changed regular matching SAV,
atomically marks the checkpoint saved, then sends quit. Failure withholds normal
shutdown; it never becomes a successful Kill. Native slots 0/1 remain reserved.
AUTOSAVE_MINUTES is 1–60 (default 5), separate from the managed slot 2 checkpoint.
After the first successful Stop, restart loads slot 2 even without the original
module file. A checkpoint/module mismatch, missing checkpoint, foreign occupied
slot 2, unsafe file or unconfirmed save requires explicit recovery. No world is
silently replaced. Changing the campaign requires a separate service or a reviewed
backup/recovery operation; this Egg provides no destructive campaign-switch button.

The native console needs a real PTY to flush responses. Terminal echo is disabled.
Game status commands execute directly; shell commands never run. Manual load,
module, save-slot and password mutations are blocked by the managed console adapter.
Assigned port and private aliases are reapplied on every start. Native INI must
serialize without delimiter spaces because the game treats "HD0 =" as another key.
Unrelated owner preferences remain. The native opaque cryptographic_secret identity
is retained and never printed; identity/settings are private and descriptor-anchored.

Back up the full stopped volume, including project/user (saves, modules, hak, tlk,
servervault, native identity and settings) and project/.native-nwn checkpoint state.
Do not combine a marker with a different world's saved files. Running-volume copies
and forced Kill are not certified consistent backups.

## Verified scope

An original silent 2x2 test module was generated solely for isolated acceptance;
it is not shipped with the Egg. The official KEY index (99,857 resources) contains
no WAV/BMU entries. Two real-manager starts, native UDP/status, acknowledged saves,
exit 0/no OOM and reload without the original module passed in 22.40 seconds.
The initial INI serialization restart failure is retained, corrected and covered.
Earlier fixture errors/reserved-slot attempts are negative tests, not game bugs.
Client joins, public routing, real owner modules, NWNX and sustained load remain
deployment checks. No service is upgraded or started by importing this Egg.

[Official dedicated downloads](https://nwn.beamdog.net/downloads/),
[official server documentation](https://nwn.beamdog.net/docs/),
[native server console reference](https://nwn.wiki/pages/viewpage.action?pageId=53672645).
