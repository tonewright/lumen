# Reporting a security problem

**Status:** built, 2026-12-25. How to report a problem in Lumen that puts its users at risk, and what counts as one.

Use **Security → Report a vulnerability** on GitHub to report problems privately.
If the button is unavailable, follow
[Tonewright’s reporting instructions](https://github.com/tonewright/.github/blob/main/SECURITY.md) to request a private contact.

Say the version, what happens and the smallest page that shows it. Leave out anything of yours a
stranger should not read. Anything else is an [issue](https://github.com/tonewright/lumen/issues).

Lumen draws controls in a page, sends nothing and stores nothing. A problem here is one that lets what a user of Lumen
passes to a component run as code, or one in a package it ships with (React Aria, Lucide). For security issues in Timbre or
Overtone, [report privately to the release maintainers](https://github.com/tonewright/overtone-releases/security).

The newest version is the one that is fixed.
