# Lumen

**Status:** built, 2026-12-29. The design system of the Overtone family of apps: one look, and the React controls drawn in it.

![A paint page in Lumen: a rail of tools, a bar and a panel of layers, all glass, over a picture of mountains at dusk](docs/images/lumen.webp)

**The artwork is the colour on screen.** What floats is glass, what is pressed leans, everything at rest is grey, and one
pale gold is left to say what has focus, what is chosen and what to do next.

Lumen is that look, once, for every app of the Overtone family. [Timbre](https://tonewright.github.io/), a mod manager,
and Folio, a browser of game files, are web views that wear its styles and React components. The overlay that Overtone,
Timbre's mod loader, draws inside a game wears its colours.

You are welcome to use it. It is built for that family, though: it has one dark theme, a control that none of its apps needs
is not added, and any version before 1.0 may change what it offers.

## See it

With Node 22.18 or later:

```bash
npm ci
npm run dev    # http://localhost:5273
```

The showcase opens on the controls standing together. Then the look: its colours, type, shape, glass and
motion. Then a page a component: each example live, its code to copy, and what each prop takes.

## Use it

A tag is pinned, and npm builds it as it installs. There is no registry.

```json
"@lumen/core": "git+https://github.com/tonewright/lumen.git#v0.13.0"
```

```tsx
import { Button, glyph } from "@lumen/core";
import "@lumen/core/styles.css";
import { Play } from "lucide-react";

const IconPlay = glyph(Play);

<Button variant="accent" leading={<IconPlay />}>Play</Button>;
```

| Import | Holds |
| :--- | :--- |
| `@lumen/core` | the components, and `glyph`, which draws an icon of Lucide's in the look's stroke |
| `@lumen/core/styles.css` | every style, in the cascade layer `lumen`, which your unlayered rules beat |
| `@lumen/core/colours.json` | every colour in the W3C's Design Tokens format |
| `@lumen/core/colours.h` | the same as `0xRRGGBBAA` macros, for C and C++ |

Someone who asked for less motion or less transparency gets it once your page puts `data-reduce-motion="on"` or
`data-reduce-transparency="on"` on its root. Lumen does not ask the system.

## Read on

| For | Read |
| :--- | :--- |
| What each colour, ground and line says | [The look](docs/LOOK.md) |
| Whether a change is Lumen's, Timbre's or the overlay's | [What is Lumen's](docs/BOUNDARIES.md) |
| The checks, trying a change in Timbre, releasing | [Contributing](CONTRIBUTING.md) |
| The rules, for people and agents alike | [Working in Lumen](CLAUDE.md) |
| Reporting a security problem | [Security](SECURITY.md) |

## Licence

[GPL-3.0-or-later](LICENSE).
