# Lumen

**Status:** built, 2026-12-25. Private: the look Timbre and Overtone share, and the controls Timbre draws in it.

Lumen is one dark look for two products: [Timbre](https://github.com/tonewright/overtone), a mod manager in a web view,
and Overtone's overlay, drawn with Dear ImGui inside a game. Timbre wears its styles and React components. The overlay
wears its colours, as numbers. It has one theme and one brand, and nothing in it is there for anyone else.

Its idea is that the artwork is the colour on screen. What floats is glass, what is pressed leans, everything at rest is
grey, and one pale gold is left to say what has focus, what is chosen and what to do next ([LOOK](docs/LOOK.md)).

## Use it

There is no registry. A user pins a tag, which npm builds as it installs:

```json
"@lumen/core": "git+https://github.com/tonewright/lumen.git#v<version>"
```

```tsx
import { Button, glyph } from "@lumen/core";
import "@lumen/core/styles.css";

<Button variant="accent">Play</Button>;
```

| Import | Holds |
| :--- | :--- |
| `@lumen/core` | the components, `buttonClass`, and `glyph`, which draws a Lucide icon in the look's stroke |
| `@lumen/core/styles.css` | every style, in the cascade layer `lumen`, which a user's unlayered rules beat |
| `@lumen/core/colours.json` | every colour in the W3C's Design Tokens format |
| `@lumen/core/colours.h` | the same as `0xRRGGBBAA` macros, for C and C++ |

The page says what a person asked for on its root: `data-reduce-motion="on"` and `data-reduce-transparency="on"`. Lumen
does not ask the system.

## Build and look at it

With Node 22.18 or later:

```bash
npm ci
npm test
npm run dev    # every component on one page, at http://localhost:5273
```

## Find your way

| Folder | Holds |
| :--- | :--- |
| `styles` | `tokens.css`, every value of the look; `glass.css` and `bed.css`, what things are made of; then a sheet a component |
| `src` | a file a component, and `index.ts`, all that is offered |
| `tools` | the colours worked out from `tokens.css` and written for what runs no CSS |
| `showcase` | the page of `npm run dev` |
| `test`, `checks` | what the look and the components promise; what the repository is held to |

- [CLAUDE.md](CLAUDE.md): the rules, for people and agents alike.
- [CONTRIBUTING.md](CONTRIBUTING.md): the checks, how a change is tried in Timbre, how it is released.
- [DECISIONS.md](DECISIONS.md): every doc, a line each.

## Licence

[GPL-3.0-or-later](LICENSE).
