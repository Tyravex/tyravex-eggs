# Cube 2: Sauerbraten - batch download limit blocks acceptance

Original Tyravex development candidate, deliberately absent from the installable
registry, production schema, compiled panel/agent recipes and capabilities.
The supplied artwork is preserved here. This is not a supported installation.

The official Linux 2020-12-29 archive was downloaded once for structural review:
985,823,440 bytes, SHA-256
`cdba7c4a47cefd30d0afdd6a912199a1384319cf1619923cb7189e72e468be70`.
It contains 10,061 regular/directory entries, no links or special entries,
and the native `sauerbraten/bin_unix/linux_64_server` executable. The checksum
pins the reviewed content; it is not a claim of a vendor signature.

The candidate applies managed game/query UDP ports after the owner's config
through a private effective init file. It preserves project configuration,
uses proper CubeScript escaping and a Docker init process for signal forwarding.
Isolated configuration/path tests passed, including owner-file preservation,
managed allocation precedence and rejection of linked private files.
The experimental implementation is retained in the maintainer's ignored
batch workspace, not enabled in the production agent.

Actual uncached installation did not complete within the bounded acceptance
attempts. One attempt reached 1,312,829,175 measured network bytes, a second
was rejected when SourceForge selected an unreviewed mirror, and a pinned
mirror attempt reached 1,839,732,988 measured bytes before its attempt limit.
All failed transfers count toward the user's 100 GB total batch budget.
Further large downloads were paused to preserve the remaining safety margin.
The cause of traffic exceeding the archive length has not been established.
This does not mean that Sauerbraten itself needs 100 GB or lacks Linux support.

Before activation, complete real installation, managed game/query listeners,
normal stop and fresh restart in a separately authorized download budget.
Then test client joins and public discovery on the target network. Do not copy
third-party installers or silently enable a partial capability. The original
vendor files/licenses remain unchanged; game binaries are not redistributed.

References:
- https://sauerbraten.org/
- https://sourceforge.net/projects/sauerbraten/files/sauerbraten/2020_11_29/
