# Reporting a security problem

**Status:** built, 2026-12-25. How to report a problem in Lumen that puts its users at risk, and what counts as one.

Report it privately: on GitHub, **Security**, then **Report a vulnerability**. Say the version, what happens and the
smallest page that shows it. Leave out anything of yours a stranger should not read. Anything else is an
[issue](https://github.com/tonewright/lumen/issues).

Lumen draws controls in a page, sends nothing and stores nothing. A problem here is one that lets what a user of Lumen
passes to a component run as code, or one in a package it ships with (React Aria, Lucide). A problem in Timbre or
Overtone is reported [where they are released](https://github.com/tonewright/overtone-releases/issues).

The newest version is the one that is fixed.
