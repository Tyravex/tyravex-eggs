# ARK: Survival Evolved — normal shutdown acceptance pending

Original Tyravex native Linux candidate, anonymous Steam application 376030.
It is not in the installable registry, schema, compiled recipes or advertised
agent capabilities. The supplied banner and experimental source are preserved here.

Official depot installation and validation completed. The server loaded TheIsland,
answered A2S with the expected capacity, and accepted authenticated private RCON.
Real testing exposed and corrected INI property casing and repeated Unreal owner
entries. Control credentials stay outside editable project files; assigned UDP
ports remain managed and RCON is not published.

Normal shutdown still exited with SIGSEGV / 139 after SaveWorld/DoExit, including
with an explicit World Saved response and a stable-file guard. No vendor root
cause is asserted. A saved file, A2S response or stopped container is insufficient
to mark the complete lifecycle accepted. The candidate must not be activated until
clean shutdown and persistent-world restart pass on the target runtime.

The implementation directory preserves the exact experimental panel/agent source,
isolated tests and checksums for future review. WSL crash reports from the isolated
attempts were individually identified and removed; user data was not used.
This is a blocked draft, not an installable Egg release.
