# Cube 2: Sauerbraten

Minimum Tyravex Panel: **1.0.0-rc.28** and agent **0.5.0-rc.17** advertising
`service.native-archive.sauerbraten.v1`. Supports native Linux amd64 Docker and
Windows Docker Desktop using Linux containers. No Wine or Proton.

## Reviewed package and installation

This original Tyravex adapter pins the official Collect Edition Linux bundle
`sauerbraten_2020_12_29_linux.tar.bz2` (985,823,440 bytes), SHA-256
`cdba7c4a47cefd30d0afdd6a912199a1384319cf1619923cb7189e72e468be70`.
The upstream SourceForge project is the source of the package. Redirects require
HTTPS and a reviewed, single-label `*.dl.sourceforge.net` mirror. The digest
identifies audited bytes; it is not a vendor signature or a security guarantee.
The archive audit found 10,061 regular/directory entries, no links and
1,070,988,586 unpacked bytes. Downloaded installer scripts are never executed.
The vendor bundle and its notices remain unchanged; binaries are not committed
to this repository. Only the dedicated Linux server is launched.

Allocation minimum: **512 MiB RAM**, **3 GiB disk**. The disk budget includes
download plus atomic extraction. These are acceptance minima, not a guarantee
for a populated public server. Installation leaves the service stopped.

## Network and administration

The panel assigns game **UDP N** and query **UDP N+1**, conventionally
28785/28786. Both use identity mapping and are reapplied before every start.
The upstream fixed LAN discovery port 28784 is not published. `LAN_ONLY=true`
disables public master-list announcement, not network access. Firewall and
allocation determine accessibility.

`SERVER_NAME` is 1–64 UTF-8 bytes without control or CubeScript metacharacters;
`MAX_PLAYERS` is 1–16 (default 8). `ADMIN_PASSWORD` is optional, 16–64 ASCII
letters/digits or `. _ ~ + / -`. It is stored in the panel as a secret and written
only to mode-0600 `/app/.native-sauerbraten/managed.cfg`, outside project files
and process arguments. `publicserver 1` disables unauthenticated master claims.
Public discovery is an explicit owner choice, never enabled by the test.

## Owner settings

The exact shipped sample is replaced on first start with a small original map
rotation. Afterwards simple owner settings and comments in
`sauerbraten/server-init.cfg` persist. Supported commands include `servermotd`,
`serverpass`, `serverauth`, map rotation, bot limits, demo limits, team policy,
pause/game-speed restrictions and upload rate. Managed socket/name/admin/listing
fields are stripped and supplied by the private configuration at the end.

Blocks, aliases, expression substitution, caret escapes and foreign `exec`
require explicit conversion; they fail without replacing the owner file.
This prevents a parser context from swallowing the managed tail. The adapter
does not silently repair complex CubeScript. Linked, special or oversized
configuration files fail at a non-following descriptor boundary. Preserve
custom maps and owner files through normal service backups.

## Lifecycle and acceptance scope

Console output is available; stdin command input is not advertised. Upstream
has no reviewed save/quit command. Docker init forwards **SIGINT**, with a
30-second deadline. Normal signal termination retains actual exit **130**;
it must not be reported as exit 0 or a procedural-world save. OOM and SIGKILL
are not accepted as normal shutdown. Changes apply at the next start.

The release requires real installation, both allocated sockets, a parsed query
response with the configured name/slots, two normal signal stops, owner-file
persistence and correction of edited ports after restart. Public routing,
real player joins, Internet discovery and concurrent-player load are separate
deployment checks. The archived 0.1.0 draft documents earlier download limits;
it does not define this executable contract.

Sources: [official project](https://sauerbraten.org/),
[official Linux package](https://sourceforge.net/projects/sauerbraten/files/sauerbraten/2020_11_29/),
[server configuration](https://sauerbraten.org/docs/config.html).
