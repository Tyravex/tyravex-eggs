# BATTALION: Legacy - native startup blocked

This original candidate is not in the installable registry, provisioning schema,
compiled recipes or agent capabilities. The supplied banner is retained here.
The technical name matches BATTALION: Legacy (formerly Battalion 1944), not a
different game. Anonymous Steam App ID 805140 installed the native Linux files.

Four disposable tests on 2026-12-29 stopped before accepted game readiness.
The bundled Sentry crashpad handler requires libssl.so.1.1, absent from the
maintained runtime. A plugin-disable argument, saved Engine.ini settings,
explicit Unreal INI overrides and the game's own PrivateServer defaults did
not resolve it. A query socket alone did not establish a working game server.
Hung resources were explicitly killed only for test cleanup. No forced cleanup
is reported as a successful normal shutdown, and no existing service was changed.

Do not add an obsolete SSL library to every game runtime or substitute Wine.
Before activation, obtain a maintained native build or verify a supported way
to disable its optional crash reporter, then repeat game/A2S readiness, managed
ports, disk limits, normal stop and a fresh restart. Client joins and in-game
administrator access also remain unverified. No remote installer was copied.
