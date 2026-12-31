# Clone Hero Standalone Server

Minimum Tyravex Panel: **1.0.0-rc.38**. Requires agent **0.5.0-rc.27** and
`service.native-archive.clone-hero.v1`. Native Linux amd64 containers,
also on Windows Docker Desktop using Linux containers. No Wine or Proton.

## Server-only installation

The original Tyravex adapter downloads the official
`v1.1.0.6169-final/CloneHero-StandaloneServer.zip` release:
**71,728,916 bytes**, SHA-256
`8247ac9e0830acbb1f938893b56c907ba3febfacfc77a5d52d0d40a0fbae93b2`.
Only `build/linux-x64/Server` is executable. Other platform executables in
the vendor archive are never launched. No downloaded installer script runs.
Keep vendor notices. This catalog redistributes neither server binaries
nor any third-party Egg implementation.

No client, songs, audio or charts are downloaded, installed or supplied.
Players need the matching client and their own lawful local content.
The dedicated server does not host a library of music.

## Allocation and owner settings

Reserve **512 MiB RAM /512 MiB disk** plus data and backup headroom.
This empty-server minimum is not a production player-load guarantee.
Use one identity UDP allocation (default **14242**) and one lobby per
service. The panel reapplies address `0.0.0.0`, port, player slots (1–4)
and spectator slots (0–4). The reviewed launcher deliberately avoids
`--defaults`: the pinned application otherwise ignores explicit port/bind
parameters. Preserve other owner values in private `settings.ini`.
Redis and auxiliary UDP-event integration remain disabled.

The first player becomes host. This initial profile has no panel join
password; the host can configure a password through the game UI. Keep
the service private until your trusted host joins if this matters for
your deployment. Do not infer console input support: the native server
does not process operator stdin. Tyravex still displays logs.

## Lifecycle and limitations

Stop sends **SIGINT**, with the observed exit code **130** and no OOM or
forced SIGKILL. It ends the ephemeral lobby; this is not a game-world save
or an exit-zero shutdown command. Persistent configuration and other owner
files survive restarts. A private service-volume extraction directory
keeps the existing protected `/tmp` policy unchanged.

Acceptance verifies fresh installation through the real agent manager,
the actual assigned UDP socket, preservation of owner settings, private
file modes, disabled integrations and two start/stop cycles. A matching
game-client join, NAT/public routing and production gameplay load remain
deployment checks. No music or chart playback is part of these tests.

Sources: [official downloads](https://clonehero.net/) and
[official standalone-server guide](https://wiki.clonehero.net/books/guides-and-tutorials/page/online-multiplayer).
