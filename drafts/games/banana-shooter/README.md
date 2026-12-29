# Banana Shooter: blocked draft, not installable

This original Tyravex candidate is deliberately excluded from the registry,
the provisioning schema and the agent capability list. It must not be imported
as a working Egg. The banner is retained for a future supported implementation.

On 2026-12-29 a real isolated SteamCMD installation of App ID 2406780 using
anonymous login failed with `No subscription`. Incoming installer traffic was
72,626,691 bytes. No Steam account, password or game-server login token was used.
The upstream documentation describes anonymous installation, but the live
provider result takes precedence over that description.

Before enabling this recipe, establish an officially supported distribution and
authorization method and complete native Linux startup/lifecycle/network tests.
Do not bypass Steam entitlement checks. Public server listing additionally needs
the owner's GSLT in the game's own configuration. No third-party installer code
is included here.
